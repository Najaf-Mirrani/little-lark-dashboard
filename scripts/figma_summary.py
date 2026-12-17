"""Summarise Figma REST file JSON into compact, token-aware specs.

Usage: python -I figma_summary.py file.json NODE_ID [NODE_ID ...]
"""
import json
import sys

data = json.load(open(sys.argv[1], encoding="utf-8"))
targets = [a for a in sys.argv[2:] if a != "--diff"]
DIFF = "--diff" in sys.argv

nodes = {}
parents = {}


def index(n, parent=None):
    nodes[n["id"]] = n
    parents[n["id"]] = parent
    for c in n.get("children", []):
        index(c, n)


index(data["document"])

# Map colour variable ids -> token names via Foundations swatches ("Token · bg/page" frames).
var_names = {}
for n in nodes.values():
    if n.get("name", "").startswith("Token · "):
        token = n["name"][len("Token · "):]
        for c in n.get("children", []):
            if c["type"] != "RECTANGLE":
                continue
            for f in c.get("boundVariables", {}).get("fills", []):
                var_names[f["id"]] = "color/" + token

styles = data.get("styles", {})
components = data.get("components", {})
component_sets = data.get("componentSets", {})


def hexc(c, opacity=1):
    a = c.get("a", 1) * opacity
    s = "#%02x%02x%02x" % tuple(round(c[k] * 255) for k in "rgb")
    return s + ("%02x" % round(a * 255) if a < 0.999 else "")


def var_label(alias, kind):
    vid = alias["id"]
    return var_names.get(vid, f"{kind}:{vid.split('/')[-1][-6:]}")


def paints(n, key):
    out = []
    bound = n.get("boundVariables", {}).get(key, [])
    for i, p in enumerate(n.get(key, [])):
        if p.get("visible") is False:
            continue
        if p["type"] == "SOLID":
            s = hexc(p["color"], p.get("opacity", 1))
            if i < len(bound):
                s += f" [{var_label(bound[i], 'var')}]"
            out.append(s)
        else:
            out.append(p["type"])
    return out


def floats(n):
    out = {}
    for k, v in n.get("boundVariables", {}).items():
        if isinstance(v, dict) and v.get("type") == "VARIABLE_ALIAS":
            out[k] = v["id"][-6:]
    return out


def describe(n):
    parts = [f'{n["type"].lower()} "{n["name"]}" ({n["id"]})']
    bb = n.get("absoluteBoundingBox")
    if bb:
        parts.append(f'{round(bb["width"], 1)}x{round(bb["height"], 1)}')
        par = parents.get(n["id"])
        if par and par.get("absoluteBoundingBox") and par.get("layoutMode", "NONE") == "NONE" and par["type"] not in ("CANVAS",):
            pb = par["absoluteBoundingBox"]
            parts.append(f'@({round(bb["x"] - pb["x"], 1)},{round(bb["y"] - pb["y"], 1)})')
        if n.get("layoutPositioning") == "ABSOLUTE":
            parts.append("ABS")
    if n.get("layoutMode") and n["layoutMode"] != "NONE":
        lm = "row" if n["layoutMode"] == "HORIZONTAL" else "col"
        pad = [n.get(k, 0) for k in ("paddingTop", "paddingRight", "paddingBottom", "paddingLeft")]
        parts.append(
            f'flex-{lm} gap={n.get("itemSpacing", 0)} pad={pad} '
            f'main={n.get("primaryAxisAlignItems", "MIN")} cross={n.get("counterAxisAlignItems", "MIN")}'
        )
    sizing = [n.get("layoutSizingHorizontal"), n.get("layoutSizingVertical")]
    if any(sizing):
        parts.append(f"size(h,v)={sizing}")
    if n.get("cornerRadius"):
        parts.append(f'radius={n["cornerRadius"]}')
    elif n.get("rectangleCornerRadii"):
        parts.append(f'radii={n["rectangleCornerRadii"]}')
    f = paints(n, "fills")
    if f and n["type"] != "TEXT":
        parts.append(f"bg={f}")
    s = paints(n, "strokes")
    if s:
        sides = n.get("individualStrokeWeights")
        w = sides if sides else n.get("strokeWeight")
        parts.append(f'stroke={s} w={w} {n.get("strokeAlign", "")}')
        if n.get("strokeDashes"):
            parts.append(f'dash={n["strokeDashes"]}')
    for e in n.get("effects", []):
        if e.get("visible", True):
            parts.append(
                f'{e["type"].lower()}({e.get("offset", {})},r={e.get("radius")},spread={e.get("spread", 0)})'
            )
    st = n.get("styles", {})
    for k, sid in st.items():
        if sid in styles:
            parts.append(f'{k}Style="{styles[sid]["name"]}"')
    if n.get("opacity", 1) < 1:
        parts.append(f'opacity={n["opacity"]}')
    if n["type"] == "TEXT":
        ts = n.get("style", {})
        parts.append(
            f'text="{n.get("characters", "")}" font={ts.get("fontFamily")}/{ts.get("fontWeight")}/'
            f'{ts.get("fontSize")}/{ts.get("lineHeightPx")} ls={ts.get("letterSpacing", 0)} '
            f'case={ts.get("textCase", "")} color={f}'
        )
    if n["type"] == "INSTANCE":
        cid = n.get("componentId")
        if cid in components:
            parts.append(f'-> {components[cid]["name"]}')
    fl = floats(n)
    if fl:
        parts.append(f"boundFloats={sorted(fl)}")
    if n.get("visible") is False:
        parts.append("HIDDEN")
    return " · ".join(parts)


import re


def lines(n, depth, max_depth, acc):
    acc.append(("  " * depth, describe(n)))
    if depth >= max_depth or n["type"] == "VECTOR" or n.get("name", "").startswith("Icon/"):
        return acc
    if n["type"] == "INSTANCE" and components.get(n.get("componentId"), {}).get("name", "").startswith("Icon/"):
        return acc
    for c in n.get("children", []):
        lines(c, depth + 1, max_depth, acc)
    return acc


def strip_ids(s):
    return re.sub(r"\(I?[0-9:;]+\)", "", s)


def walk(n, depth, max_depth):
    if DIFF and n["type"] == "COMPONENT_SET":
        print(describe(n))
        kids = n.get("children", [])
        base = lines(kids[0], 1, max_depth, [])
        for ind, d in base:
            print(ind + d)
        base_set = [strip_ids(d) for _, d in base]
        for k in kids[1:]:
            print(f"  --- variant {k['name']} ({k['id']}) differs:")
            for ind, d in lines(k, 1, max_depth, []):
                if strip_ids(d) not in base_set:
                    print(ind + d)
        return
    print("  " * depth + describe(n))
    if depth >= max_depth:
        return
    if n["type"] == "VECTOR" or n.get("name", "").startswith("Icon/") or (n["type"] == "INSTANCE" and n.get("name") == "Icon"):
        return
    for c in n.get("children", []):
        walk(c, depth + 1, max_depth)


for t in targets:
    n = nodes.get(t)
    if not n:
        print(f"!! {t} not found")
        continue
    desc = components.get(t, {}).get("description") or component_sets.get(t, {}).get("description")
    print(f"\n===== {n['name']} ({t}) =====")
    if desc:
        print("DESCRIPTION:", desc)
    walk(n, 0, 8)


# ---- compact variant diff mode (python figma_summary.py file.json --diff ID ...) ----
