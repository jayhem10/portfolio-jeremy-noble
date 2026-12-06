"""Regenerate the self-hosted WOFF2 subsets in src/assets/fonts.

Requires: pip install fonttools brotli
Run from the repository root after `pnpm install`:
    python scripts/fonts/subset-fonts.py
"""

from pathlib import Path

from fontTools import subset
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer

ROOT = Path(__file__).resolve().parents[2]
OUT = ROOT / "src" / "assets" / "fonts"

# Basic Latin, Latin-1, French ligatures, typographic punctuation, euro and arrows.
UNICODES = (
    "U+0020-007E,U+00A0-00FF,U+0152-0153,U+0178,U+02C6,U+02DC,U+2009,U+2010-2027,"
    "U+202F,U+2030,U+2039-203A,U+20AC,U+2122,U+2190-2193,U+2197"
)

FONTS = [
    {
        "src": ROOT / "node_modules/geist/dist/fonts/geist-sans/Geist-Variable.woff2",
        "out": OUT / "Geist-Subset.woff2",
        "axes": {"wght": (400, 600)},
    },
    {
        "src": ROOT / "node_modules/@fontsource/instrument-serif/files/instrument-serif-latin-400-italic.woff2",
        "out": OUT / "InstrumentSerif-Italic-Subset.woff2",
        "axes": None,
    },
]


def build(src: Path, out: Path, axes: dict | None) -> None:
    font = TTFont(src, lazy=False)
    options = subset.Options()
    options.flavor = "woff2"
    options.layout_features = ["kern", "liga", "calt", "ccmp", "locl", "mark", "mkmk", "case", "tnum", "ss01"]
    options.name_IDs = ["*"]
    options.notdef_outline = True
    subsetter = subset.Subsetter(options)
    subsetter.populate(unicodes=subset.parse_unicodes(UNICODES))
    subsetter.subset(font)
    if axes:
        font = instancer.instantiateVariableFont(font, axes)
    font.flavor = "woff2"
    font.save(out)
    print(f"{out.name}: {out.stat().st_size / 1024:.1f} KiB")


if __name__ == "__main__":
    OUT.mkdir(parents=True, exist_ok=True)
    for spec in FONTS:
        build(spec["src"], spec["out"], spec["axes"])
