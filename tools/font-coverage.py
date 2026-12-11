"""Print each full font's supported Unicode range for its CSS fallback face."""
from pathlib import Path
from fontTools.ttLib import TTFont

font_dir = Path(__file__).resolve().parents[1] / 'public' / 'fonts'
for weight in ('Regular', 'Medium', 'SemiBold', 'Bold'):
    points = sorted(TTFont(font_dir / f'Inter-{weight}.woff2').getBestCmap())
    ranges = []
    first = last = points[0]
    for point in points[1:]:
        if point == last + 1:
            last = point
        else:
            ranges.append((first, last))
            first = last = point
    ranges.append((first, last))
    value = ', '.join(f'U+{first:04X}' + (f'-{last:04X}' if last != first else '') for first, last in ranges)
    print(f'{weight}:\n  unicode-range: {value};')
