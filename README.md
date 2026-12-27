# Brezno

Slovenska igra redkih odgovorov. Vsak dan sedem kategorij, 25 sekund za vsako. Bolj redek pravilen odgovor pomeni globlji spust človeške ribice v kraško brezno.

**Igraj:** https://about42hotninjas.github.io/Brezno/

Na telefonu odpri povezavo v Chromu in izberi *Dodaj na začetni zaslon* (ali *Namesti aplikacijo*). Igra se odpre kot aplikacija in deluje tudi brez povezave.

## Datoteke
- `index.html` – igra
- `data.js` – kategorije in odgovori (`|` loči odgovore, `/` sinonime, 5 stopenj redkosti od najpogostejših do najredkejših)
- `manifest.webmanifest`, `sw.js`, `ribica-*.png` – namestitev kot aplikacija

## Viri

Model, ki prepozna odgovore zunaj seznamov, se je učil iz teh virov:
slovenska Wikipedija in Wikislovar (CC BY-SA 4.0; iz Wikipedije so tudi kratke razlage v model/razlage.txt), Wikipodatki (CC0) in ConceptNet Numberbatch (CC BY-SA 4.0).
Neznane odgovore igra preverja tudi na Wikipodatkih.

Besedna vprašanja: besede preverja slovenski slovar za črkovanje sl_SI (Amebis, T. Erjavec, A. Košir, P. Peterlin; GNU LGPL/GPL), pogostost besed pa je iz seznama FrequencyWords (Hermit Dave, CC BY-SA 4.0) na podlagi OpenSubtitles. Za razlago besede igra ponudi povezavo na Fran (fran.si), iz katerega ne kopira vsebine.

Izbirna AI presoja (vklop v statistiki, prenos 62 MB): skrčen jezikovni model cjvt/t5-sl-small (CC BY-SA 4.0), doučen za Brezno, teče z onnxruntime-web (MIT).

Skupna lestvica na GitHubu teče brez računa prek javnih relejev Nostr (relay.damus.io, nos.lol, relay.primal.net). Vsak telefon ima svoj ključ, rezultati so podpisani, zato tujih nihče ne more spremeniti. Podpisovanje: nostr-tools (javna domena). Imena so javna.
