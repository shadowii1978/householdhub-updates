"""Copy the reviews you've ticked "Post?" in the Google Sheet into docs/reviews.json (run by GitHub every hour).

Only the published "Website" tab is read: stars, review and name of approved reviews. Emails never leave the sheet.
If the sheet can't be read, nothing changes on the website.
"""
import csv
import io
import json
import sys
import urllib.request
from pathlib import Path

SHEET_CSV = ("https://docs.google.com/spreadsheets/d/e/2PACX-1vRdAGykR5KKzoBtZ2p3zy9pTB_-6yzqGJrxn1kPaTlLXEiPUKmxk8zimTXyQhMWMHlwbFtMIwpP7QyK"
             "/pub?gid=1245791431&single=true&output=csv")
OUT = Path(__file__).resolve().parent.parent / "docs" / "reviews.json"


def how_label(how: str) -> str:
    """The FTC asks that reviews from family, friends or people who got it free say so."""
    h = how.lower()
    if "family" in h or "friend" in h:
        return "family or friend of the maker"
    if "beta" in h or "free" in h:
        return "beta tester; got a free copy"
    return ""


def parse(text: str) -> list:
    rows = list(csv.reader(io.StringIO(text)))
    if not rows or len(rows[0]) < 3 or rows[0][0].lstrip().startswith("<"):
        raise ValueError("the sheet didn't look right (no Stars heading), so nothing was changed")
    out = []
    for r in rows[1:]:
        r = (r + ["", "", "", ""])[:4]
        try:
            stars = max(1, min(5, int(float(r[0].strip()))))
        except ValueError:
            continue
        review = " ".join(r[1].split())[:1200]
        if not review:
            continue
        name = " ".join(r[2].split())[:60]
        label = how_label(r[3])
        if label and "(" not in name:  # a label typed into the name by hand wins
            name = f"{name} ({label})" if name else label[:1].upper() + label[1:]
        out.append({"stars": stars, "text": review, "name": name})
    return out[::-1]  # newest first


def main() -> int:
    req = urllib.request.Request(SHEET_CSV, headers={"User-Agent": "householdhub-reviews"})
    with urllib.request.urlopen(req, timeout=30) as r:
        text = r.read().decode("utf-8-sig")
    reviews = parse(text)
    new = json.dumps(reviews, indent=1, ensure_ascii=False) + "\n"
    if OUT.exists() and OUT.read_text("utf-8") == new:
        print(f"No change ({len(reviews)} approved reviews).")
        return 0
    OUT.write_text(new, "utf-8")
    print(f"Updated: {len(reviews)} approved reviews.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
