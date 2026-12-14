# KMU-Toolbox Final

Finale Fassung der KMU-Toolbox (Projektmodul III, BHT Berlin × Netzwerk Großbeerenstraße).

- `index.html`: Startseite. Oben der Werkzeugkasten (öffnet die drei digitalen Werkzeuge), darunter „Alle Werkzeuge“ mit Filtern (Phase, Gruppengröße, Dauer, Nutzen wenn, Ziel, Setting) und Karten für digitale und analoge Werkzeuge. Klick auf eine Karte öffnet ein Pop-up mit Erklärung und Steckbrief.
- `agenda.html`, `begriffe.html`, `ampel.html`: digitale Werkzeuge (Version 2 aus dem Arbeitsstand, Timer heißt jetzt Stimmungsampel).
- `meeting.html`: Platzhalter für „Meeting planen“.
- `projekt.html`: Über das Projekt, bindet https://zweifuss950.github.io/bht-transformation/ ein.
- `lib/tools.js`: alle Werkzeug-Daten (Texte, Steckbriefe, Filterwerte). Hier neue Werkzeuge ergänzen.
- `pdf/`: Steckbrief-PDFs der analogen Werkzeuge. Neu erzeugen mit `node scripts/make-pdfs.js` (braucht Playwright).
- `img/`, `lib/`: Bilder und Bibliotheken.
