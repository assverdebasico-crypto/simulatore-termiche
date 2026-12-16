# Simulatore termiche · Letojanni

Simulatore 3D di volo in parapendio (Three.js, PWA) sul sito di Gallodoro e Monte Veneretta, atterraggio sulla spiaggia di Letojanni.

- **Tappa 1**: terreno reale (Copernicus DEM GLO-30, 30 m), copertura del suolo da quota/pendenza/esposizione + OpenStreetMap, mare, sole reale per data e ora, ombre, vele EN-A ed EN-C con le loro polari, vario sonoro, mappa, linee elettriche.
- **Tappa 2**: termiche con ciclo di vita e deriva, cumuli con ombre vere, brezza di mare, dinamica e sottovento, finestra "Giornata" (curva di stato, inversione, vento a 3 quote, velature, evoluzione) con emagramma e andamento orario, cockpit.
- **Tappa 2½**: terreno da satellite (Esri World Imagery, caricato dal browser), edifici 3D da OpenStreetMap (scaricati dal browser e conservati in locale), scie e rotori sottovento che dipendono da vento e stabilità, mappa delle zone turbolente (U), barre dei freni da trascinare, gamepad, sguardo intorno, campo visivo, riavvolgi 10 s, tempo fino a ×32, mirini di prua e rotta.
- **Tappa 3** (questa): meccanica di volo a pendolo (vela sopra, pilota sotto) tarata sulle polari EN-A ed EN-C: arretramento entrando in termica, abbattuta in uscita, richiamata, stallo in due tempi con abbattuta, stallo paracadutale, vite negativa, spirale (bloccata sulla EN-C), chiusure asimmetriche e frontali da raffiche, rotori, bordi di termica e acceleratore, cravatta, pompaggio, spostamento del peso, orecchie, emergenza; istruttore a voce, fruscio del vento, allarmi; vela 3D che si deforma; resoconto degli inconvenienti.
- Tappa 4: interfaccia completa e analisi del volo con le termiche mancate. Tappa 5: giornata vera (previsione, emagramma, giornate casuali, quiz). Tappa 6: telefono e gioco.

Il sito pubblicato è nella cartella `docs/` (GitHub Pages). I sorgenti sono in `src/`, `./build.sh` crea `docs/js/app.js`.
`tools/prep_terrain.py` rigenera i dati del terreno dalle tile Copernicus e dall'estratto OSM.

Dati: Copernicus DEM GLO-30 © DLR e.V. 2010-2014 e © Airbus Defence and Space GmbH 2014-2018, forniti nell'ambito di COPERNICUS dall'Unione Europea e dall'ESA. Mappa ed edifici © OpenStreetMap contributors (ODbL). Immagini satellitari © Esri, Maxar, Earthstar Geographics e la comunità GIS (caricate direttamente dal servizio Esri, non copiate nel repository).
