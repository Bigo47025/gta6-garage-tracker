<div align="center">

<a href="https://bigo47025.github.io/gta6-garage-tracker/"><img src="docs/hero.png" alt="GTA 6 Garage Tracker screenshot" width="100%"></a>

# GTA 6 Garage Tracker

**Log, scan and wishlist the vehicles you collect, with stats and standouts.**

<a href="https://bigo47025.github.io/gta6-garage-tracker/"><img alt="Live demo" src="https://img.shields.io/badge/Live_demo-open-a855f7?style=for-the-badge&logo=githubpages&logoColor=white"></a>
<img alt="JavaScript" src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black">
<a href="LICENSE"><img alt="MIT License" src="https://img.shields.io/badge/License-MIT-3fb950?style=for-the-badge"></a>

### [Open the live app →](https://bigo47025.github.io/gta6-garage-tracker/)

</div>

**Build the dream garage.** All 277 base model vehicles by class, your scan progress toward the 100% checklist, what you own, a wishlist, the 280 standout variants, and your own custom rides.

**[Open the live garage](https://bigo47025.github.io/gta6-garage-tracker/)** (works on a phone)

## What it does

| Tab | What you get |
| --- | --- |
| **Vehicles** | 277 cards grouped into 18 classes. Each has three toggles: **Scanned** (WAiNK scans count toward the 200-of-277 target), **Owned** and **Want**. You can search, filter by class, status, era (1930s to 2020s) and make, and sort by class, A to Z, oldest first or make. |
| **Stats** | Scan progress against the 200 target, scans by class, owned cars by era, top makes in your garage, and your hunt list. |
| **Standouts & custom** | Counters for all 25 standout groups (280 variants), plus custom entries with a type, a note and the same three toggles. |
| **Backup** | Export and import as JSON. It saves automatically in `localStorage`. |

<p>
<img src="docs/screenshots/stats.png" alt="Stats by class, era and make" width="49%">
<img src="docs/screenshots/standouts.png" alt="Standout group counters and custom vehicles" width="49%">
</p>
<p><img src="docs/screenshots/mobile.png" alt="Phone layout" width="32%"></p>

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

## Run it locally

```bash
python3 -m http.server 8000
```

## Related

- [GTA 6 Completion Planner](https://github.com/Bigo47025/gta6-completion-planner): reads your scan count from this tracker
- [GTA 6 Collectibles Tracker](https://github.com/Bigo47025/gta6-collectibles-tracker)

---

**Unofficial fan project, not affiliated with Rockstar Games or Take-Two Interactive.** Grand Theft Auto and related names are trademarks of their owners. No official art or logos are used. Code is under the [MIT License](LICENSE).

## Tech

- JavaScript
- JSON data
- No build step, no framework, no server: static files on GitHub Pages

## Run locally

```sh
git clone https://github.com/Bigo47025/gta6-garage-tracker.git
cd gta6-garage-tracker
python3 -m http.server 8000   # then open http://localhost:8000
```

## Project structure

```text
gta6-garage-tracker/
├── assets/
│   ├── css/  # styles
│   │   ├── styles.css
│   │   └── theme.css
│   └── js/  # app code
│       └── app.js
├── data/  # data files the app reads
│   └── vehicles.json
├── docs/
│   ├── screenshots/  # screenshots used in this README
│   │   ├── garage.png
│   │   ├── mobile.png
│   │   ├── standouts.png
│   │   └── stats.png
│   ├── hero.png  # README hero image
│   └── social-preview.png  # 1280×640 link preview image
├── index.html  # the page (GitHub Pages serves it from the repo root)
├── LICENSE  # MIT
└── README.md
```

## Credits and sources

### Sources

- [gta.guide: GTA 6 vehicles by class](https://gta.guide/gta-6/guides/all-vehicles-by-class): names, classes, eras and standout examples
- [PowerPyx: GTA 6 Progress Database](https://www.powerpyx.com/gta-6-collectible-guide-progress-database/): totals, class counts and standout group counts
- [GTABase: GTA 6 100% Completion Guide](https://www.gtabase.com/articles/gta-6/gta-6-100-completion-guide-interactive-checklist): the 200-of-277 scan target
- [Rockstar Games: Grand Theft Auto VI out now](https://www.rockstargames.com/VI/out-now)

All of them were read on December 6, 2026.

## License

Released under the [MIT License](LICENSE).
