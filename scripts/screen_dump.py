"""Dump a screen: layout of plain frames, plus every text (incl. inside instances)."""
import json, sys, importlib.util
spec = importlib.util.spec_from_file_location("fs", "figma_summary.py")
sys.argv = [sys.argv[0], sys.argv[1]] + []  # reuse loader without targets
fs = importlib.util.module_from_spec(spec); spec.loader.exec_module(fs)

def walk(n, d, in_inst):
    t = n["type"]
    if t in ("VECTOR",) or n.get("name") in ("Glyph",):
        return
    if t == "INSTANCE" and fs.components.get(n.get("componentId"), {}).get("name", "").startswith("Icon/"):
        if not in_inst:
            print("  " * d + f'icon {fs.components[n["componentId"]]["name"]} ({n["id"]}) {round(n["absoluteBoundingBox"]["width"])}px')
        return
    if t == "TEXT" or not in_inst or n.get("visible") is False:
        print("  " * d + fs.describe(n))
    for c in n.get("children", []):
        walk(c, d + (0 if in_inst and t != "INSTANCE" else 1), in_inst or t == "INSTANCE")

TARGETS = __import__("os").environ["IDS"].split(",")
for t in TARGETS:
    print(f"\n===== {fs.nodes[t]['name']} ({t}) =====")
    walk(fs.nodes[t], 0, False)
