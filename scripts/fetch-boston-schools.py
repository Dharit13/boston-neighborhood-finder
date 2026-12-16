"""Run with Python 3 and geopandas to refresh the K–12 directory.

Source: https://www.mass.gov/info-details/massgis-data-massachusetts-schools-pre-k-through-high-school
The November 2026 release reflects DESE profiles on October 23, 2026.
"""
import json
from itertools import groupby
from pathlib import Path
from tempfile import TemporaryDirectory
from urllib.request import urlretrieve

import geopandas as gpd

SOURCE = "https://s3.us-east-1.amazonaws.com/download.massgis.digital.mass.gov/shapefiles/state/schools.zip"
OUTPUT = Path(__file__).resolve().parents[1] / "public/data/boston-schools.json"

# Only refresh the schools the guide already features. Some sites share a DESE code.
def key(url, name):
    return (url.split("orgcode=")[-1], name)


# MassGIS calls UNK "Public Unknown" and identifies both special education types as private.
SECTORS = {
    **dict.fromkeys(["ELE", "MID", "SEC", "OTH", "VOC", "UNK"], "Public"),
    **dict.fromkeys(["PRI", "SPE", "SPU"], "Private"),
    "CHA": "Charter",
}

# Brooke's DESE profile combines multiple locations. East Boston serves K–8.
# https://www.ebrooke.org/community/visit-us/
CAMPUS_GRADES = {"Brooke Charter School East Boston": "K–8"}


def grade_ranges(grades):
    """Keep non-contiguous groups separate, e.g. PK,09,10,11,12 → Pre-K, 9–12."""
    labels = ["Pre-K", "K", *map(str, range(1, 13))]
    levels = ["PK", "K", *(f"{i:02d}" for i in range(1, 13))]
    positions = sorted(levels.index(grade) for grade in grades.split(","))
    ranges = []
    for _, group in groupby(enumerate(positions), lambda pair: pair[1] - pair[0]):
        items = [labels[pos] for _, pos in group]
        ranges.append(items[0] if len(items) == 1 else f"{items[0]}–{items[-1]}")
    return ", ".join(ranges)


def main():
    with TemporaryDirectory() as folder:
        archive = Path(folder) / "schools.zip"
        urlretrieve(SOURCE, archive)
        schools = gpd.read_file(f"zip://{archive}!Schools/SCHOOLS_PT.shp").to_crs(4326)

    selected = {key(s["url"], s["name"]): s["city"] for s in json.loads(OUTPUT.read_text())}
    records = []
    for row in schools.itertuples():
        city = selected.get((row.SCHID, row.NAME))
        if not city or city.upper() != row.TOWN or not row.GRADES or row.GRADES == "PK":
            continue
        address = row.ADDRESS
        if row.TOWN_MAIL.upper() != row.TOWN:
            address += f", {row.TOWN_MAIL}"
        records.append({
            "name": row.NAME,
            "city": city,
            "address": address,
            "sector": SECTORS[row.TYPE],
            "grades": CAMPUS_GRADES.get(row.NAME) or grade_ranges(row.GRADES),
            "url": f"https://profiles.doe.mass.edu/profiles/general.aspx?orgcode={row.SCHID}",
            "lat": round(row.geometry.y, 6),
            "lng": round(row.geometry.x, 6),
        })

    if len(records) != len(selected) or {key(r["url"], r["name"]) for r in records} != set(selected):
        raise ValueError("A selected school changed. Review the source before refreshing.")
    records.sort(key=lambda record: (record["name"].casefold(), record["city"]))
    OUTPUT.write_text(json.dumps(records, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"Wrote {len(records)} school locations to {OUTPUT}")


if __name__ == "__main__":
    main()
