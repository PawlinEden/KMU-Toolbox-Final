# KMU-Toolbox Final

Finale Fassung der KMU-Toolbox (Projektmodul III, BHT Berlin × Netzwerk Großbeerenstraße).

- `index.html`: Startseite. Werkzeugkasten: beim Öffnen springen alle Werkzeuge heraus (digitale mit Bild, analoge und „Meeting planen“ als Etiketten). Oben rechts „Filter“ (klappt das Filterfeld aus, nicht passende Werkzeuge werden blass) und „Über das Projekt“. Klick auf ein Werkzeug öffnet ein Pop-up mit Erklärung und Steckbrief.
- `agenda.html`, `begriffe.html`, `ampel.html`: digitale Werkzeuge (Version 2 aus dem Arbeitsstand, Timer heißt jetzt Stimmungsampel).
- `meeting.html`: Platzhalter für „Meeting planen“.
- `projekt.html`: Über das Projekt, bindet https://zweifuss950.github.io/bht-transformation/ ein.
- `lib/tools.js`: alle Werkzeug-Daten (Texte, Steckbriefe, Filterwerte). Hier neue Werkzeuge ergänzen.
- `pdf/`: Steckbrief-PDFs der analogen Werkzeuge. Neu erzeugen mit `node scripts/make-pdfs.js` (braucht Playwright).
- `img/`, `lib/`: Bilder und Bibliotheken.
