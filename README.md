<div align="center">

# GTA 6 Garage Tracker

**Build the dream garage.** All 277 base model vehicles by class, your scan progress toward the 100% checklist, what you own, a wishlist, the 280 standout variants, and your own custom rides.

[![Live](https://img.shields.io/badge/Live_app-GitHub_Pages-ff4f9a?style=flat-square)](https://bigo47025.github.io/gta6-garage-tracker/)
[![JavaScript](https://img.shields.io/badge/JavaScript-no_build_step-f7df1e?style=flat-square)](app.js)
[![Data](https://img.shields.io/badge/Data-JSON-35d0c0?style=flat-square)](data/vehicles.json)
[![License](https://img.shields.io/badge/Code-MIT-lightgrey?style=flat-square)](LICENSE)

**[Open the live garage](https://bigo47025.github.io/gta6-garage-tracker/)** (works on a phone)

</div>

![Vehicle list with scanned, owned and wishlist toggles](docs/garage.png)

## What it does

| Tab | What you get |
| --- | --- |
| **Vehicles** | 277 cards grouped into 18 classes. Each has three toggles: **Scanned** (WAiNK scans count toward the 200-of-277 target), **Owned** and **Want**. You can search, filter by class, status, era (1930s to 2020s) and make, and sort by class, A to Z, oldest first or make. |
| **Stats** | Scan progress against the 200 target, scans by class, owned cars by era, top makes in your garage, and your hunt list. |
| **Standouts & custom** | Counters for all 25 standout groups (280 variants), plus custom entries with a type, a note and the same three toggles. |
| **Backup** | Export and import as JSON. It saves automatically in `localStorage`. |

<p>
<img src="docs/stats.png" alt="Stats by class, era and make" width="49%">
<img src="docs/standouts.png" alt="Standout group counters and custom vehicles" width="49%">
</p>
<p><img src="docs/mobile.png" alt="Phone layout" width="32%"></p>

## What's confirmed and what isn't

- **557 vehicles** in the Progress menu: 277 base models plus 280 standout variants (PowerPyx, and several other guides agree).
- **All 277 base model names, classes and eras** come from gta.guide, and its per-class counts match PowerPyx exactly (for example 9 supercars, 26 muscle cars and 28 watercraft).
- **Standout variants** are shown as group counts only. No full public list of names exists yet, so you log the ones you find as custom entries. gta.guide's group names differ slightly and give two examples per group, which are shown where they match.
- **Not included**, because no source gives them reliably yet: prices, top speeds and spawn locations.

## Data

[`data/vehicles.json`](data/vehicles.json):

```json
{ "id": "bravado-banshee", "name": "Bravado Banshee", "cls": "Sports cars", "group": "Cars", "tag": "", "era": "Modern", "decade": "2000s", "make": "Bravado" }
```

## Sources

- [gta.guide: GTA 6 vehicles by class](https://gta.guide/gta-6/guides/all-vehicles-by-class): names, classes, eras and standout examples
- [PowerPyx: GTA 6 Progress Database](https://www.powerpyx.com/gta-6-collectible-guide-progress-database/): totals, class counts and standout group counts
- [GTABase: GTA 6 100% Completion Guide](https://www.gtabase.com/articles/gta-6/gta-6-100-completion-guide-interactive-checklist): the 200-of-277 scan target
- [Rockstar Games: Grand Theft Auto VI out now](https://www.rockstargames.com/VI/out-now)

All of them were read on December 6, 2026.

## Run it locally

```bash
python3 -m http.server 8000
```

## Related

- [GTA 6 Completion Planner](https://github.com/Bigo47025/gta6-completion-planner): reads your scan count from this tracker
- [GTA 6 Collectibles Tracker](https://github.com/Bigo47025/gta6-collectibles-tracker)

---

**Unofficial fan project, not affiliated with Rockstar Games or Take-Two Interactive.** Grand Theft Auto and related names are trademarks of their owners. No official art or logos are used. Code is under the [MIT License](LICENSE).
