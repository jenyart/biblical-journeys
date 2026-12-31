# Biblical Journeys Atlas — free starter

This is a small local-first prototype. It uses:
- HTML, CSS, and JavaScript (no build step)
- Leaflet for the interactive map
- Esri World Topographic Map tiles for the background map
- A local JavaScript dataset for journeys and search

## Run it on Windows

1. Extract `biblical-journeys-atlas.zip`.
2. Open the extracted folder.
3. Double-click `index.html` to open it in Chrome or Edge.
4. Keep an internet connection active so Leaflet and map tiles can load.

If your browser blocks local resources, use a simple local server:
- Install Python from python.org if it is not already installed.
- Open PowerShell in this folder.
- Run: `py -m http.server 8000`
- Open: `http://localhost:8000`

## Edit the journeys

Open `journeys.js` in Notepad or (recommended) the free Visual Studio Code editor.
Each journey has:
- `name`, `category`, `summary`, `description`
- `scripture`
- `stops`: name, latitude, longitude, Scripture reference, and notes

Coordinates and route lines in this prototype are approximate and are not a claim of exact ancient travel paths. In particular, the Ark and Tabernacle must be researched as related but distinct subjects.

## Publish free later

A simple option is GitHub Pages:
1. Create a free GitHub account.
2. Create a new public repository.
3. Upload the contents of this folder (not the ZIP itself).
4. In repository Settings → Pages, choose Deploy from a branch, then `main` and `/ (root)`.
5. Save. GitHub will provide a public URL.

GitHub Pages is suitable for this static prototype. It does not run a private server or protect secret data. Do not put passwords or API keys in these files.

## Cost and limitations

There is no paid software, API key, or subscription in this starter. The map depends on internet access and uses Esri's public World Topographic Map tile endpoint. It does not require an API key for this prototype, but public tile services have usage terms and limits; review Esri's current terms before wider or commercial deployment.


### Gilgal addition
Gilgal is included after Sinai as an important Israelite encampment during the Jordan crossing and conquest period (Joshua 4:19–20; 5:10–12; 9:6; 10:6–7). Scripture does not explicitly state that the Tabernacle was erected at Gilgal. The exact site of biblical Gilgal is debated, so its map marker is approximate and the stop is not classified as a confirmed Tabernacle station.


## Nation and territory overlays
The map includes optional, approximate shaded regions for Philistines, Israel's central hill country, Moab, Ammon, Edom, and Phoenicia. Toggle them in the "Nations & territories" panel. These are broad orientation regions only: political and cultural boundaries changed over time, and the polygons are illustrative rather than authoritative historical borders. They should be refined against a clearly selected biblical period and stronger historical/cartographic sources before publication.


## Two synchronized timelines
The journey timeline remains below the map: selecting a stop focuses the map and opens its Scripture context. The Nations & territories panel now has a separate historical-period slider (Patriarchal period, Exodus & Conquest, United Kingdom, Divided Kingdom, Exile & Return). Moving it updates the displayed schematic overlays. Important limitation: these are illustrative shapes with small visual adjustments, not historically reconstructed borders. The period labels are broad conventional frames, and exact dates/territorial extents are debated. Do not use the shading as a source for precise borders.


## Automatic historical-period synchronization
The territory-period slider now follows the selected journey and, where assigned, each selected timeline stop. Each journey/stop has a broad `eraIndex` in `journeys.js` that maps to the period list in `app.js`. The slider remains manually adjustable. These era assignments are broad teaching categories, not precise date claims; the territory polygons remain schematic illustrative placeholders and are not historically verified borders.


Timeline date labels: Journey stops now display an approximate historical date or period beneath each location. Labels intentionally use broad ranges or note uncertainty where Scripture does not provide an absolute date. They are chronological guides, not claims of exact dating.


## Timeline date labels
Timeline stops now show BC or AD calendar estimates where a broad historical estimate is commonly used. These are not dates supplied directly by Scripture unless explicitly identified as such. The patriarchal and Exodus/conquest chronologies are debated; the Exodus labels show two commonly discussed date frameworks (early-date and late-date). Dates for the monarchy and Paul's first missionary journey are also approximate. The biblical text often establishes the sequence of events and locations without giving a modern calendar year.


## Archaeological cross-references
Selected journey stops now include a sourced archaeology card. Hover or keyboard-focus the card to preview a site photograph; use its source link to read the underlying report or research page. On touch devices, tap/focus the card to reveal the preview.

Deployment refresh – December 31
The cards distinguish evidence for an ancient site's occupation, identity, or material culture from evidence for a specific biblical event. For example, excavations at Shiloh document ancient occupation and finds, but do not identify physical remains of the tent-like Tabernacle. Places without a card display a note that the atlas has not yet added a sourced entry; this is not a claim that no evidence exists.

Images and source pages are hosted externally and require an internet connection. Initial coverage: Shiloh, Ashdod, Gath, Ekron, and Jerusalem. Additional sites can be added as each is researched and sourced.
