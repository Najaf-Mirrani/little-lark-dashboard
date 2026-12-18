// Repairs the toy biplane .glb from the assignment, in place. Run once on the original file:
//   node scripts/repair-model.mjs
//
// The delivered file has three problems, so it looks hollow and washed out in a 3D viewer:
// 1. In 12 of the 16 meshes the triangles face inward, so you see the inside of the far wall.
// 2. There are no vertex normals, so every triangle is shaded flat.
// 3. The colours are sRGB values, but glTF reads baseColorFactor as linear.
// The shapes themselves (vertex positions) are not changed.
import { readFileSync, writeFileSync } from 'node:fs'

const FILE = 'src/assets/models/toy-biplane.glb'
/** Faces meeting at a smaller angle are shaded as one smooth surface; larger is a sharp edge. */
const CREASE_ANGLE = 45

// glTF constants
const FLOAT = 5126
const UNSIGNED_INT = 5125
const ARRAY_BUFFER = 34962
const ELEMENT_ARRAY_BUFFER = 34963
const JSON_CHUNK = 0x4e4f534a
const BIN_CHUNK = 0x004e4942

const subtract = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]]
const add = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]]
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
const cross = (a, b) => [
  a[1] * b[2] - a[2] * b[1],
  a[2] * b[0] - a[0] * b[2],
  a[0] * b[1] - a[1] * b[0],
]
const normalize = (a) => {
  const length = Math.hypot(...a)
  return a.map((value) => value / length)
}

const { gltf, bin } = readGlb(readFileSync(FILE))
const primitives = gltf.meshes.flatMap((mesh) => mesh.primitives)
if (primitives.some((primitive) => primitive.attributes.NORMAL !== undefined)) {
  throw new Error(`${FILE} already has normals, so it has been repaired before.`)
}

const geometries = primitives.map((primitive) => {
  const positions = chunk(readAccessor(primitive.attributes.POSITION), 3)
  const triangles = chunk(readAccessor(primitive.indices), 3)
  return addNormals(faceOutward(removeDegenerate(triangles, positions), positions), positions)
})
for (const material of gltf.materials) {
  const { baseColorFactor } = material.pbrMetallicRoughness
  const [r, g, b, alpha] = baseColorFactor
  material.pbrMetallicRoughness.baseColorFactor = [...[r, g, b].map(toLinear), alpha]
}
writeFileSync(FILE, writeGlb(gltf, geometries))

// ── Repairs ──────────────────────────────────────────────────────────────

/** Drops zero-area triangles (the poles of the rounded shapes): they have no normal. */
function removeDegenerate(triangles, positions) {
  return triangles.filter((triangle) => Math.hypot(...faceNormal(triangle, positions)) > 0)
}

/**
 * Flips every connected part whose triangles face inward. The signed volume of a closed
 * part is negative when it is inside out. Parts are checked one by one, as a mesh can hold
 * several (the four wing struts, for example).
 */
function faceOutward(triangles, positions) {
  return connectedParts(triangles, positions).flatMap((part) => {
    const volume = part.reduce((sum, [a, b, c]) => {
      return sum + dot(positions[a], cross(positions[b], positions[c]))
    }, 0)
    return volume < 0 ? part.map(([a, b, c]) => [a, c, b]) : part
  })
}

/** Groups triangles that share a vertex position (union-find). */
function connectedParts(triangles, positions) {
  const parent = new Map()
  const find = (key) => {
    let root = key
    while (parent.get(root) !== root) root = parent.get(root)
    parent.set(key, root)
    return root
  }
  for (const triangle of triangles) {
    const keys = triangle.map((vertex) => String(positions[vertex]))
    for (const key of keys) if (!parent.has(key)) parent.set(key, key)
    for (const key of keys) parent.set(find(key), find(keys[0]))
  }
  const parts = Map.groupBy(triangles, ([vertex]) => find(String(positions[vertex])))
  return [...parts.values()]
}

/**
 * One normal per triangle corner: the area-weighted average of the faces around that point
 * that meet below the crease angle. Corners with the same position and normal share a vertex.
 */
function addNormals(triangles, positions) {
  const faceNormals = triangles.map((triangle) => faceNormal(triangle, positions))
  const unitNormals = faceNormals.map(normalize)
  const facesAt = new Map()
  triangles.forEach((triangle, face) => {
    for (const vertex of triangle) {
      const key = String(positions[vertex])
      facesAt.set(key, [...(facesAt.get(key) ?? []), face])
    }
  })

  const minCosine = Math.cos((CREASE_ANGLE * Math.PI) / 180)
  const vertexIndex = new Map()
  const geometry = { positions: [], normals: [], indices: [] }
  triangles.forEach((triangle, face) => {
    for (const vertex of triangle) {
      const position = positions[vertex]
      const normal = normalize(
        facesAt
          .get(String(position))
          .filter((other) => dot(unitNormals[face], unitNormals[other]) >= minCosine)
          .map((other) => faceNormals[other])
          .reduce(add),
      )
      const key = `${position}|${normal.map((value) => value.toFixed(4))}`
      if (!vertexIndex.has(key)) {
        vertexIndex.set(key, vertexIndex.size)
        geometry.positions.push(position)
        geometry.normals.push(normal)
      }
      geometry.indices.push(vertexIndex.get(key))
    }
  })
  return geometry
}

/** Perpendicular to the triangle; its length is twice the triangle's area. */
function faceNormal([a, b, c], positions) {
  return cross(subtract(positions[b], positions[a]), subtract(positions[c], positions[a]))
}

function toLinear(c) {
  return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
}

// ── Reading and writing .glb ─────────────────────────────────────────────

/** A .glb is a 12-byte header, then a JSON chunk and a binary chunk (8-byte header each). */
function readGlb(file) {
  const jsonLength = file.readUInt32LE(12)
  const jsonEnd = 20 + jsonLength
  return {
    gltf: JSON.parse(file.toString('utf8', 20, jsonEnd)),
    bin: file.subarray(jsonEnd + 8),
  }
}

function readAccessor(index) {
  const accessor = gltf.accessors[index]
  const view = gltf.bufferViews[accessor.bufferView]
  const components = { SCALAR: 1, VEC3: 3 }[accessor.type]
  const ArrayType = { [FLOAT]: Float32Array, [UNSIGNED_INT]: Uint32Array }[accessor.componentType]
  const start = bin.byteOffset + (view.byteOffset ?? 0) + (accessor.byteOffset ?? 0)
  const length = accessor.count * components * ArrayType.BYTES_PER_ELEMENT
  return Array.from(new ArrayType(bin.buffer.slice(start, start + length)))
}

function chunk(values, size) {
  return Array.from({ length: values.length / size }, (_, i) =>
    values.slice(i * size, (i + 1) * size),
  )
}

/** Rebuilds the binary data with one buffer view per accessor. Every value is 4 bytes wide. */
function writeGlb(source, newGeometries) {
  const accessors = []
  const bufferViews = []
  const buffers = []
  let byteOffset = 0

  function push(array, target, accessor) {
    const data = Buffer.from(array.buffer)
    bufferViews.push({ buffer: 0, byteOffset, byteLength: data.length, target })
    accessors.push({ bufferView: bufferViews.length - 1, ...accessor })
    buffers.push(data)
    byteOffset += data.length
    return accessors.length - 1
  }

  primitives.forEach((primitive, i) => {
    const { positions, normals, indices } = newGeometries[i]
    const vectors = { componentType: FLOAT, type: 'VEC3', count: positions.length }
    const axis = (k) => positions.map((position) => position[k])
    const bounds = {
      min: [0, 1, 2].map((k) => Math.min(...axis(k))),
      max: [0, 1, 2].map((k) => Math.max(...axis(k))),
    }
    primitive.attributes = {
      POSITION: push(new Float32Array(positions.flat()), ARRAY_BUFFER, { ...vectors, ...bounds }),
      NORMAL: push(new Float32Array(normals.flat()), ARRAY_BUFFER, vectors),
    }
    primitive.indices = push(new Uint32Array(indices), ELEMENT_ARRAY_BUFFER, {
      componentType: UNSIGNED_INT,
      type: 'SCALAR',
      count: indices.length,
    })
  })

  const json = JSON.stringify({
    ...source,
    accessors,
    bufferViews,
    buffers: [{ byteLength: byteOffset }],
  })
  // Chunks are aligned to 4 bytes; JSON is padded with spaces.
  const jsonData = Buffer.from(json + ' '.repeat((4 - (Buffer.byteLength(json) % 4)) % 4))
  const header = Buffer.alloc(12)
  header.write('glTF', 0, 'latin1')
  header.writeUInt32LE(2, 4)
  header.writeUInt32LE(12 + 8 + jsonData.length + 8 + byteOffset, 8)
  const chunkHeader = (length, type) => {
    const data = Buffer.alloc(8)
    data.writeUInt32LE(length, 0)
    data.writeUInt32LE(type, 4)
    return data
  }
  return Buffer.concat([
    header,
    chunkHeader(jsonData.length, JSON_CHUNK),
    jsonData,
    chunkHeader(byteOffset, BIN_CHUNK),
    ...buffers,
  ])
}
