"""One-off (2026-11-30): ratings move from 0.5–5 in halves to whole numbers 1–10 (same meaning: 4.5 → 9).
Rewrites only the `rating:` lines of site/data/media/*.yaml and the rating column of scripts/import/*.txt, so
git shows nothing else changed. Refuses to run twice (any YAML rating already above 5 or not a half → stop).
    python3 scripts/ratings_to_10.py          # dry run: prints what would change
    python3 scripts/ratings_to_10.py --write
"""
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
WRITE = "--write" in sys.argv
YAML_RATING = re.compile(r"^(\s+rating:\s*)([0-9.]+)\s*$")


def ten(v):
    f = float(v)
    if not (0.5 <= f <= 5) or (f * 2) % 1:
        raise SystemExit(f"STOP: rating {v!r} isn't on the old 0.5–5 scale — already converted?")
    return str(int(f * 2))


total = 0
for p in sorted((ROOT / "site/data/media").glob("*.yaml")):
    lines, n = p.read_text(encoding="utf-8").split("\n"), 0
    for i, line in enumerate(lines):
        m = YAML_RATING.match(line)
        if m:
            lines[i], n = m.group(1) + ten(m.group(2)), n + 1
    if n:
        print(f"{p.relative_to(ROOT)}: {n} rating(s)")
        total += n
        if WRITE:
            p.write_text("\n".join(lines), encoding="utf-8")

# import lists: "Title | Year | status | rating" (novels: "Author | Title | Year | status | rating [| vn]",
# music: "Artist | Album | status | rating"). The rating is the field right after the status field.
STATUSES = {"completed", "current", "planning", "active", "inactive", "dropped", "listened"}
for p in [ROOT / "scripts/import" / f"{k}.txt" for k in ("movies", "tv", "games", "novels", "music")]:   # not the reports
    lines, n = p.read_text(encoding="utf-8").split("\n"), 0
    for i, line in enumerate(lines):
        if line.lstrip().startswith("#"):
            lines[i] = line.replace("rating: 1-5, halves allowed", "rating: 1-10, whole numbers")
            continue
        parts = [x.strip() for x in line.split("|")]
        idx = next((k for k, x in enumerate(parts) if x.lower() in STATUSES), None)
        if idx is not None and idx + 1 < len(parts) and re.fullmatch(r"[0-9.]+", parts[idx + 1]):
            parts[idx + 1] = ten(parts[idx + 1])
            lines[i], n = " | ".join(parts), n + 1
    if n or WRITE:
        print(f"{p.relative_to(ROOT)}: {n} rating(s)")
        total += n
        if WRITE:
            p.write_text("\n".join(lines), encoding="utf-8")
print(("WRITTEN" if WRITE else "DRY RUN") + f": {total} rating(s) → 1–10")
