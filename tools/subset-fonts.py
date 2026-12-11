"""Regenerate Latin Inter subsets with fonttools[woff]; original fonts remain fallbacks."""

from pathlib import Path

from fontTools import subset


FONT_DIR = Path(__file__).resolve().parents[1] / "public" / "fonts"
UNICODES = (
    "U+0000-024F,U+1E00-1EFF,U+2000-206F,U+20A0-20CF,"
    "U+2122,U+2190-2199,U+2212,U+FEFF,U+FFFD"
)

for weight in ("Regular", "Medium", "SemiBold", "Bold"):
    source = FONT_DIR / f"Inter-{weight}.woff2"
    destination = FONT_DIR / f"Inter-{weight}-latin.woff2"
    options = subset.Options()
    options.flavor = "woff2"
    options.recalc_timestamp = False
    font = subset.load_font(str(source), options)
    subsetter = subset.Subsetter(options=options)
    subsetter.populate(unicodes=subset.parse_unicodes(UNICODES))
    subsetter.subset(font)
    subset.save_font(font, str(destination), options)
    print(f"{source.name}: {source.stat().st_size} → {destination.stat().st_size} bytes")
