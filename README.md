# Simulatore termiche · Letojanni

Simulatore 3D di volo in parapendio (Three.js, PWA) sul sito di Gallodoro e Monte Veneretta, atterraggio sulla spiaggia di Letojanni.

- **Tappa 1** (questa): terreno reale (Copernicus DEM GLO-30, 30 m), copertura del suolo da quota/pendenza/esposizione + OpenStreetMap, mare, sole reale per data e ora, ombre, vele EN-A ed EN-C con le loro polari, vario sonoro, mappa, linee elettriche.
- Tappa 2: termiche, cumuli, brezza di mare.
- Tappa 3: giornata continua, emagramma, comandi completi, gioco.

Il sito pubblicato è nella cartella `docs/` (GitHub Pages). I sorgenti sono in `src/`, `./build.sh` crea `docs/js/app.js`.
`tools/prep_terrain.py` rigenera i dati del terreno dalle tile Copernicus e dall'estratto OSM.

Dati: Copernicus DEM GLO-30 © DLR e.V. 2010-2014 e © Airbus Defence and Space GmbH 2014-2018, forniti nell'ambito di COPERNICUS dall'Unione Europea e dall'ESA. Mappa © OpenStreetMap contributors (ODbL).
