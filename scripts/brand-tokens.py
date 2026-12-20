#!/usr/bin/env python3
"""Write brand/tokens.json (calliope-vox brand contract 1) from the live stylesheet
colors_and_type.css. The stylesheet wins: run this again after it changes, then
`python3 <calliope-vox>/plugins/calliope-vox/tools/tokens.py fix brand/tokens.json`.

    python3 scripts/brand-tokens.py > brand/tokens.json
"""
import json, re
from pathlib import Path

css = Path(__file__).resolve().parent.parent.joinpath("colors_and_type.css").read_text(encoding="utf-8")
root = css[css.index(":root"):css.index("SEMANTIC ELEMENT STYLES")]
V = {m.group(1): m.group(2).strip() for m in re.finditer(r"--([\w-]+):\s*([^;]+);", root)}


def col(h, alpha=None):
    v = {"colorSpace": "srgb", "components": [0, 0, 0], "hex": h.upper()}
    if alpha is not None:
        v["alpha"] = alpha
    return {"$type": "color", "$value": v}


def alias(p): return {"$type": "color", "$value": "{" + p + "}"}
def dim(px):
    px = float(str(px).replace("px", ""))
    return {"value": int(px) if px == int(px) else px, "unit": "px"}


def split_top(s):
    out, d, cur = [], 0, ""
    for ch in s:
        d += ch == "("; d -= ch == ")"
        if ch == "," and d == 0: out.append(cur.strip()); cur = ""
        else: cur += ch
    out.append(cur.strip()); return out


def rgba(s):
    r, g, b, a = re.match(r"rgba\((\d+),\s*(\d+),\s*(\d+),\s*([\d.]+)\)", s).groups()
    return col("#%02X%02X%02X" % (int(r), int(g), int(b)), float(a))["$value"]


out = {"$description": "The Coherence Company brand tokens, contract 1 (DTCG 2025.10). Generated from colors_and_type.css by scripts/brand-tokens.py; the stylesheet is the source of truth. Fonts (Instrument Serif, Lexend, Noto Serif) load from Google Fonts in the page head; the brand ships no font files."}

pal = {"teal": {}, "ink": {}, "surface": {}}
for k, v in V.items():
    m = re.match(r"(teal|ink)-(\d+)$", k)
    if m and v.startswith("#"): pal[m.group(1)][m.group(2)] = col(v)
for k in ("white", "off"):
    pal["surface"][k] = col(V["surface-" + k])
out["palette"] = pal

A = {"ground": "surface.white", "ground-alt": "surface.off", "surface": "surface.white",
     "ground-deep": "ink.900", "ink": "ink.900", "ink-body": "ink.700", "ink-muted": "ink.500",
     "rule": "ink.200", "brand": "teal.800", "brand-on-deep": "teal.300", "cta": "teal.800",
     "cta-ink": "surface.white", "highlight": "teal.500", "link": "teal.800", "ink-on-deep": "surface.white"}
role = {k: alias("palette." + v) for k, v in A.items()}
for k in ("success", "warning", "danger"): role[k] = col(V[k])
role["info"] = alias("palette.teal.500")
out["role"] = role

def fam(s): return [x.strip().strip('"') for x in split_top(s)]
out["font"] = {
    "family": {"display": {"$type": "fontFamily", "$value": fam(V["font-display"])},
               "body": {"$type": "fontFamily", "$value": fam(V["font-sans"])},
               "mono": {"$type": "fontFamily", "$value": fam(V["font-mono"])}},
    "weight": {n: {"$type": "fontWeight", "$value": int(V["w-" + n])} for n in ("thin", "light", "regular", "medium", "semibold", "bold")},
}

def style(family, size, weight, em, lh):
    s = float(V[size][:-2])
    return {"$type": "typography", "$value": {"fontFamily": "{font.family.%s}" % family, "fontSize": dim(s),
            "fontWeight": "{font.weight.%s}" % weight, "letterSpacing": dim(round(em * s, 3)), "lineHeight": lh}}

out["type"] = {"style": {
    "display": style("display", "t-display", "regular", -0.02, 1.1),
    "h1": style("display", "t-h1", "regular", -0.02, 1.1),
    "h2": style("display", "t-h2", "regular", -0.02, 1.1),
    "h3": style("body", "t-h3", "light", -0.02, 1.25),
    "h4": style("body", "t-h4", "regular", -0.02, 1.25),
    "h5": style("body", "t-h5", "medium", 0, 1.25),
    "body-lg": style("body", "t-body-lg", "light", -0.005, 1.65),
    "body": style("body", "t-body", "light", -0.005, 1.65),
    "small": style("body", "t-body-sm", "light", -0.005, 1.65),
    "caption": style("body", "t-caption", "light", -0.005, 1.5),
    "overline": style("body", "t-overline", "medium", 0.22, 1.5),
}}

out["space"] = {V[k].replace("px", ""): {"$type": "dimension", "$value": dim(V[k])} for k in V if re.match(r"space-\d+$", k)}
out["radius"] = {("pill" if V[k] == "999px" else V[k].replace("px", "")): {"$type": "dimension", "$value": dim(V[k])} for k in V if re.match(r"radius-(\d+|pill)$", k)}

def layers(s):
    res = []
    for part in split_top(s):
        inset = part.startswith("inset ")
        m = re.match(r"(?:inset\s+)?(-?\d+)(?:px)?\s+(-?\d+)(?:px)?\s+(-?\d+)(?:px)?\s*(?:(-?\d+)(?:px)?\s+)?(rgba\(.*\))$", part)
        x, y, b, sp, c = m.groups()
        o = {"color": rgba(c), "offsetX": dim(x), "offsetY": dim(y), "blur": dim(b), "spread": dim(sp or 0)}
        if inset: o["inset"] = True
        res.append(o)
    return res
out["shadow"] = {n: {"$type": "shadow", "$value": layers(V[o])} for n, o in
                 (("xs", "shadow-1"), ("sm", "shadow-2"), ("md", "shadow-3"), ("lg", "shadow-4"), ("accent", "shadow-teal"), ("inset", "shadow-inset"))}
out["motion"] = {
    "duration": {k.split("-")[1]: {"$type": "duration", "$value": {"value": int(V[k][:-2]), "unit": "ms"}} for k in V if k.startswith("dur-")},
    "ease": {k[5:]: {"$type": "cubicBezier", "$value": [float(x) for x in re.findall(r"[\d.]+", V[k])]} for k in V if k.startswith("ease-")},
}
out["layout"] = {"container": {k.split("-")[1]: {"$type": "dimension", "$value": dim(V[k])} for k in V if k.startswith("container-")},
                 "gutter": {"$type": "dimension", "$value": dim(V["gutter"])}}

grad = {}
for k in ("grad-hero", "grad-soft", "grad-edge"):
    c = V[k]; parts = split_top(c[c.index("(") + 1:c.rindex(")")]); stops = []
    for p in parts[1:]:
        m = re.match(r"(var\(--[\w-]+\)|#[0-9A-Fa-f]{6})\s+(\d+)%", p)
        g = m.group(1)
        cc = ("{palette.%s.%s}" % tuple(re.match(r"var\(--(\w+)-(\d+)\)", g).groups())) if g.startswith("var") else col(g)["$value"]
        stops.append({"color": cc, "position": int(m.group(2)) / 100})
    grad[k.replace("grad-", "")] = {"$type": "gradient", "$value": stops, "$extensions": {"calliope-vox": {"css": c}}}
out["gradient"] = grad

out["brand"] = {"$description": "Identity and asset manifest. Holds no tokens.", "$extensions": {"calliope-vox": {
    "contract": "1", "name": "The Coherence Company", "wordmark": "THE COHERENCE COMPANY", "domain": "coherence.tv", "lang": "en",
    "generatedBy": "scripts/brand-tokens.py (from colors_and_type.css)",
    "logos": {"primary": {"onLight": "../assets/Logo.png", "onDark": "../assets/coherence-logo-white.svg"},
              "minSize": {"screen": "32px", "print": "10mm"}},
}}}
print(json.dumps(out, indent=2, ensure_ascii=False))
