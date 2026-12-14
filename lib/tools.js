/* Daten aller Werkzeuge der KMU-Toolbox.
   Quelle: Steckbriefe aus dem Figma-Board (Konzept Toolbox, Stand 14.12.2026).
   Leere Felder ("") erscheinen im Steckbrief als „folgt“.
   tags: Werte für die Filter auf der Startseite.
   vorlage: optionale Druckvorlage (PDF), erscheint im Pop-up als eigener Download. */
window.TOOLBOX = {
  filters: [
    { key: "phase",   label: "Phase",        options: ["Einstieg", "Hauptteil", "Zwischendurch", "Abschluss"] },
    { key: "groesse", label: "Gruppengröße", options: ["S (5–10)", "M (11–25)", "L (25–50)"] },
    { key: "dauer",   label: "Dauer",        options: ["unter 5 Min", "5–15 Min", "15–30 Min", "über 30 Min"] },
    { key: "nutzen",  label: "Nutzen wenn",  options: ["die Gruppe schweigt", "wenige viel reden", "Hierarchiegefälle spürbar", "Themen offen bleiben", "eine Entscheidung ansteht", "Energie fehlt", "das Meeting sich zieht", "niemand mitschreibt"] },
    { key: "ziel",    label: "Ziel",         options: ["Beteiligung", "Themen sammeln", "Perspektiven wechseln", "Stimmung erfassen", "Entscheiden", "Offenes sichern", "Zeit"] },
    { key: "setting", label: "Setting",      options: ["Präsenz", "Hybrid", "Remote"] }
  ],

  fields: [
    ["phase", "Phase"], ["groesse", "Gruppengröße"], ["dauer", "Dauer"], ["nutzen", "Nutzen wenn,"],
    ["ziel", "Ziel"], ["setting", "Setting"], ["vorbereitung", "Vorbereitung"], ["ressourcen", "benötigte Ressourcen"],
    ["anlass", "Anlass"], ["moderation", "Moderation"], ["sozialform", "Sozialform"],
    ["hemmschwelle", "Hemmschwelle"], ["ergebnis", "Ergebnis"]
  ],

  tools: [
    /* ---------- Digital ---------- */
    {
      id: "agendafindung", art: "digital", name: "Agendafindung", color: "lila", href: "agenda.html",
      kurz: "Agendapunkte als Fragen sammeln, vorher per Link oder direkt im Meeting, und gemeinsam priorisieren.",
      text: [
        "Zwei Wege zur Agenda: Vorher rumschicken oder direkt vor Ort festlegen.",
        "Vorher rumschicken: In der Woche vor dem Meeting tragen alle ihre Agendapunkte als Frage mit kurzem Kommentar ein. Alle sehen alle Punkte, eigene lassen sich ändern, die Moderation kann Punkte bearbeiten und zusammenführen. Im Meeting sortieren alle am Handy die Punkte nach Wichtigkeit, am Beamer entsteht daraus eine Wortwolke und am Ende die fertige Agenda.",
        "Direkt vor Ort: Alle schreiben im Meeting per QR-Code eine Frage, ohne die anderen zu sehen. Danach erscheinen alle Fragen am Beamer, die Moderation wählt die Themen aus, und alle priorisieren sie am Handy."
      ],
      steckbrief: {
        phase: "Beginn des Meetings", groesse: "", dauer: "", nutzen: "", ziel: "",
        setting: "Präsenz · Hybrid · Remote · Digital",
        vorbereitung: "", ressourcen: "", anlass: "", moderation: "", sozialform: "", hemmschwelle: "", ergebnis: ""
      },
      tags: { phase: ["Einstieg"], setting: ["Präsenz", "Hybrid", "Remote"] }
    },
    {
      id: "begriffssammlung", art: "digital", name: "Begriffssammlung", color: "blau", href: "begriffe.html",
      kurz: "Genannte Begriffe mitschreiben, als Wolke zeigen und zu Themen clustern.",
      text: [
        "Die Moderation tippt die Begriffe ein, die im Gespräch fallen, oder alle tragen sie selbst per QR-Code am Handy ein. Je öfter ein Begriff genannt wird, desto größer erscheint er am Beamer.",
        "Am Beamer lassen sich Begriffe zu Themen zusammenziehen. So wird sichtbar, was gesagt wurde, auch wenn niemand mitschreibt."
      ],
      steckbrief: {
        phase: "Im Meeting · Hauptteil", groesse: "S bis L (5–50)", dauer: "unter 5 Min pro Einsatz (läuft nebenbei)",
        nutzen: "ein Agendapunkt zusammengefasst werden soll · niemand mitschreibt · viele Meinungen in kurzer Zeit sichtbar werden sollen",
        ziel: "Beteiligung · Alle Stimmen hören · Gesagtes sichtbar machen · Themen sammeln",
        setting: "Präsenz · Hybrid · Remote · digital",
        vorbereitung: "Gering: Tool öffnen und Keywords mitschreiben",
        ressourcen: "Smartphone oder Laptop · WLAN · Beamer / Screen · Begriffssammlung-Tool",
        anlass: "Teammeeting · Gesamtteam / All-Hands · Workshop · Retrospektive · Konferenz",
        moderation: "kurze Einführung in das Thema reicht",
        sozialform: "Einzelarbeit dann Plenum",
        hemmschwelle: "niedrig bei anonymer, eigenständiger Eintragung der Begriffe · mittel, wenn im Plenum angesprochen und durch Moderation mitgeschrieben",
        ergebnis: "Stimmungsbild · Meinungsbild · Überblick über das Gesagte"
      },
      tags: { phase: ["Hauptteil"], groesse: ["S (5–10)", "M (11–25)", "L (25–50)"], dauer: ["unter 5 Min"], nutzen: ["niemand mitschreibt"], ziel: ["Beteiligung", "Themen sammeln"], setting: ["Präsenz", "Hybrid", "Remote"] }
    },
    {
      id: "stimmungsampel", art: "digital", name: "Stimmungsampel", color: "gruen", href: "ampel.html",
      kurz: "Alle zeigen anonym am Handy Grün, Gelb oder Rot. Dazu ein Timer für jeden Agendapunkt.",
      text: [
        "Während ein Agendapunkt läuft, zeigen alle am Handy anonym, wie es ihnen mit dem Thema geht: Grün, Gelb oder Rot. Am Beamer erscheint nur die gemeinsame Ampel mit Skala, keine einzelnen Stimmen.",
        "Ein kleiner Timer zeigt die Zeit für den Agendapunkt. Auf Wunsch lässt sich ein Joker zuschalten, mit dem jede Person einmal pro Meeting ein Veto einlegen kann."
      ],
      steckbrief: {
        phase: "Im Meeting · Hauptteil (bei jedem Agendapunkt einsetzbar)", groesse: "S–L (5–50) · skaliert", dauer: "läuft nebenbei",
        nutzen: "Meetings sonst zeitlich aus dem Ruder laufen", ziel: "Zeit",
        setting: "Präsenz und online · digital · Sitzordnung egal",
        vorbereitung: "auf Smartphone Hinweise, zum QR-Code scannen",
        ressourcen: "Smartphone und Beamer / Präsentationslaptop",
        anlass: "Teammeeting · Gesamtteam · Jour fixe · Abteilungsmeeting · Workshop",
        moderation: "Rolle nötig: auf Ampel und Wünsche achten",
        sozialform: "Gruppe", hemmschwelle: "niedrig, da anonym", ergebnis: "Zeitersparnis"
      },
      tags: { phase: ["Hauptteil"], groesse: ["S (5–10)", "M (11–25)", "L (25–50)"], dauer: ["unter 5 Min"], nutzen: ["das Meeting sich zieht"], ziel: ["Zeit", "Stimmung erfassen"], setting: ["Präsenz", "Hybrid", "Remote"] }
    },

    /* ---------- Analog ---------- */
    {
      id: "kartenkarussell", art: "analog", name: "Kartenkarussell", color: "orange",
      kurz: "Drei Impulse. Ein Gedanke. Deine Wahl. Alle schreiben anonym, eine andere Person liest vor.",
      text: [
        "Bis 10 Personen: Alle beantworten den Satzanfang anonym auf einer Karte. Die Karten werden eingesammelt, gemischt und neu verteilt. Danach liest jede Person reihum die Karte vor, die sie bekommen hat. So wird jede Stimme laut hörbar, ohne dass jemand sagen muss, von wem sie stammt. Erst wenn alle Karten vorgelesen sind, beginnt das Gespräch über das, was hängen geblieben ist.",
        "11–25 Personen: Bei mehr Teilnehmenden würde das Vorlesen zu lange dauern. Deshalb werden die Karten nach dem Einsammeln nicht neu verteilt, sondern gut sichtbar in der Mitte ausgelegt oder an eine Pinnwand gehängt. Alle lesen die Karten still für sich und verschaffen sich so gemeinsam einen Überblick. Ähnliche Gedanken werden zusammengelegt. Anschließend spricht die Gruppe gezielt über die Karten, die besonders wichtig oder spannend sind. So bleiben alle Meinungen sichtbar, auch wenn nicht jede einzeln besprochen wird."
      ],
      steckbrief: {
        phase: "Im Meeting · Hauptteil", groesse: "S (5–10) · bei M–L (11–25) statt Vorlesen gemeinsame Sammlung",
        dauer: "15–30 Min (abhängig von der Personenzahl)",
        nutzen: "die Gruppe schweigt · Stille Teilnehmende zu Wort kommen sollen · Hierarchiegefälle spürbar",
        ziel: "Beteiligung · Alle Stimmen hören", setting: "Präsenz · analog · Sitzkreis · digital möglich",
        vorbereitung: "Gering: Karten austeilen, einsammeln und mischen, austeilen · Mittel: zusätzlich Fläche einrichten",
        ressourcen: "Karten mit Satzanfang · Stifte · ggf. Timer · dicke Marker · Pinnwand oder große Fläche · Pins / Klebeband · ggf. Klebepunkte",
        anlass: "Teammeeting · Teamentwicklung · Kick-off · Gesamtteam · Abteilungsmeeting · Workshop",
        moderation: "Moderation nötig · Timekeeper",
        sozialform: "Einzelarbeit dann Plenum · bei mehr Personen: Einzelarbeit, stilles Lesen, dann Plenum",
        hemmschwelle: "niedrig (eigene Gedanken werden durch andere Person vorgelesen)",
        ergebnis: "Meinungsbild · Stimmungsbild"
      },
      tags: { phase: ["Hauptteil"], groesse: ["S (5–10)", "M (11–25)"], dauer: ["15–30 Min"], nutzen: ["die Gruppe schweigt", "Hierarchiegefälle spürbar"], ziel: ["Beteiligung"], setting: ["Präsenz"] }
    },
    {
      id: "parkplatz", art: "analog", name: "Parkplatz: Noch offen?", color: "orange",
      kurz: "Beim Rausgehen offene Fragen und Themen auf Post-its an die Wand.",
      text: [
        "Am Ausgang hängt ein Plakat mit der Frage „Noch offen?“ und drei Impulsen. Beim Rausgehen schreiben alle anonym auf Post-its, was offen geblieben ist, und kleben sie an die Wand.",
        "Die Moderation fotografiert das Plakat und wertet es für das nächste Meeting aus. So gehen stille Stimmen und offene Themen nicht verloren."
      ],
      steckbrief: {
        phase: "Im Meeting: Abschluss / Check-out (beim Rausgehen)", groesse: "M 11–25, bei L 25–50 mit mehr Wandfläche", dauer: "< 5 Min",
        nutzen: "wenige viel reden · Stille zu Wort kommen sollen · Themen offen geblieben sind · das Meeting sich zieht",
        ziel: "Rückblick: Offenes sichern · Beteiligung: Stille einbinden · Themen und Input fürs nächste Mal sammeln",
        setting: "Präsenz · Analog (anonymes Online-Formular möglich)",
        vorbereitung: "gering (unter 5 Min): Plakat mit Frage und 3 Impulsen aufhängen, Zettel und dicke Stifte bereitlegen",
        ressourcen: "Flipchart / Plakat · Post-its · Stifte · Wandfläche am Ausgang · Smartphone (Foto)",
        anlass: "Gesamtteam / Jour fixe",
        moderation: "Moderation nötig (ca. 1 Min Erklärung und Zeitansage), danach selbstlaufend",
        sozialform: "Allein (schreiben) · Plenum (gemeinsame Wand)",
        hemmschwelle: "Niedrig (anonym, schriftlich)",
        ergebnis: "Offene Fragen · Themenliste · Feedback, muss nachbereitet und ausgewertet werden"
      },
      tags: { phase: ["Abschluss"], groesse: ["M (11–25)", "L (25–50)"], dauer: ["unter 5 Min"], nutzen: ["die Gruppe schweigt", "wenige viel reden", "Themen offen bleiben", "das Meeting sich zieht"], ziel: ["Beteiligung", "Themen sammeln", "Offenes sichern"], setting: ["Präsenz"] }
    },
    {
      id: "winwin", art: "analog", name: "Win-Win-Methode", color: "orange", vorlage: "pdf/win-win-methode_a4_jourfixe.pdf",
      kurz: "Was läuft gut, wo hakt es, wer kann helfen? Ein Bogen pro Projekt.",
      text: [
        "Für jedes Projekt gibt es einen Bogen mit drei Teilen: Was läuft gut? („Ich finde gut, dass …“) Wo gibt es noch Probleme? („Probleme sehe ich bei …“) Und zum Ankreuzen: Ich kann hierbei nicht helfen. Ich kann helfen, wenn ja, wie? XY könnte helfen, kann ich an eine andere Person verweisen?"
      ],
      steckbrief: {
        phase: "Im Meeting: Zwischendurch", groesse: "M", dauer: "15–30 Min",
        nutzen: "Energie und Motivation bei den Anwesenden fehlt", ziel: "Beteiligung", setting: "Analog",
        vorbereitung: "", ressourcen: "", anlass: "", moderation: "", sozialform: "", hemmschwelle: "", ergebnis: ""
      },
      tags: { phase: ["Zwischendurch"], groesse: ["M (11–25)"], dauer: ["15–30 Min"], nutzen: ["Energie fehlt"], ziel: ["Beteiligung"], setting: ["Präsenz"] }
    },
    {
      id: "perspektiven-memory", art: "analog", name: "Perspektiven-Memory", color: "orange",
      kurz: "Ein Thema aus mehreren Perspektiven: Karten ziehen, Gruppe finden, Kernaussagen festhalten.",
      text: [
        "Ein Agendapunkt wird als Frage eröffnet. Alle ziehen verdeckt eine Perspektivkarte und suchen die drei anderen mit der gleichen Karte, wie beim Memory. Zuerst denkt jede:r allein über die Frage aus Sicht der eigenen Perspektive nach (1). Dann tauscht sich die Vierergruppe aus und hält 1–2 Kernaussagen und eine offene Frage fest (4). Zum Schluss stellt jede Gruppe ihre Ergebnisse in einer Minute im Plenum vor, und alle sprechen gemeinsam über die nächsten Schritte (Alle).",
        "Perspektiven (Auswahl je nach Thema): Ziel & Nutzen · Ressourcen · Organisatorisches · Betroffene & Kommunikation · Hürden & Risiken · Chancen & Ideen · Erfahrungen · Erster Schritt"
      ],
      steckbrief: {
        phase: "Im Meeting · Hauptteil", groesse: "M–L (10–50) · bei 10: zu zweit · über 40: Gruppen von 6 oder 8",
        dauer: "ca. 25–35 Min (wächst mit der Zahl der Gruppen)",
        nutzen: "ein Thema von mehreren Seiten beleuchtet werden soll · die Gruppe schweigt · eine Entscheidung ansteht · Stille/Viele Teilnehmende zu Wort kommen sollen",
        ziel: "Inhalt · Perspektiven wechseln · Vertiefen · Beteiligung · Alle Stimmen hören",
        setting: "Präsenz · analog · Tischgruppen · remote: Breakout-Räume",
        vorbereitung: "Mittel: Frage formulieren, Perspektiven auswählen, Karten zusammenstellen",
        ressourcen: "Perspektivkarten (4 je Perspektive) · Zettel · Stifte · Pinnwand · Timer",
        anlass: "Teammeeting · Gesamtteam · Workshop · Planungsmeeting · Kick-off · Strategie",
        moderation: "Moderation nötig · Rollen in den Gruppen über die Karten (Stern, Uhr)",
        sozialform: "Einzelarbeit → Kleingruppen → Plenum",
        hemmschwelle: "niedrig bis mittel: erst allein, dann kleine Runde · nicht anonym",
        ergebnis: "Kernaussagen pro Perspektive · offene Fragen · nächste Schritte"
      },
      tags: { phase: ["Hauptteil"], groesse: ["M (11–25)", "L (25–50)"], dauer: ["15–30 Min", "über 30 Min"], nutzen: ["die Gruppe schweigt", "eine Entscheidung ansteht"], ziel: ["Beteiligung", "Perspektiven wechseln"], setting: ["Präsenz", "Remote"] }
    },
    {
      id: "brainwriting", art: "analog", name: "Brainwriting", color: "orange",
      kurz: "Ideen schriftlich weiterentwickeln: Jede Person schreibt drei Ideen, das Blatt wandert weiter.",
      text: [
        "6 Personen erhalten eine Vorlage und schreiben dort ihre 3 Ideen zum Thema in die erste Zeile. Dann wird das Blatt im Uhrzeigersinn weitergereicht und die nächste Person baut auf den Ideen der vorherigen Person auf. Das Ganze wird 5 mal wiederholt. Wer keine Ideen hat, lässt die Zelle frei. Pro Runde hat man 3 Minuten Zeit. So entstehen in 15 Minuten 6 Ideenblätter mit jeweils 18 Ideen = 108 Ideen.",
        "Tipp: Die Methode funktioniert auch als 4-3-3 (4 Personen, 3 Wiederholungen, 3 Minuten) oder 3-3-2 (3 Personen, 3 Wiederholungen, 2 Minuten)."
      ],
      steckbrief: {
        phase: "", groesse: "3–6 Personen", dauer: "6–15 Minuten", nutzen: "", ziel: "",
        setting: "Präsenz · Hybrid · Remote · Digital",
        vorbereitung: "", ressourcen: "Brainwriting-Vorlage", anlass: "", moderation: "", sozialform: "", hemmschwelle: "", ergebnis: ""
      },
      tags: { groesse: ["S (5–10)"], dauer: ["5–15 Min"], setting: ["Präsenz", "Hybrid", "Remote"] }
    },
    {
      id: "murmelrunde", art: "analog", name: "Murmelrunde", color: "orange",
      kurz: "Drei Minuten mit den Nachbar:innen murmeln, dann zeigen alle gleichzeitig ihre Ampelkarte.",
      text: [
        "Der Agendapunkt wird kurz vorgestellt und als Frage oder Vorschlag formuliert. Alle sprechen drei Minuten mit ihren Sitznachbar:innen darüber. Dann halten alle auf ein Signal gleichzeitig eine Ampelkarte oder -kelle hoch: Grün = dafür, Gelb = Bedenken oder Fragen, Rot = dagegen. Nur Gelb und Rot erklären kurz in einem Satz. Zum Schluss fasst die Moderation das Ergebnis zusammen.",
        "Wichtig: Alle zeigen gleichzeitig („3, 2, 1, hoch!“), damit sich niemand nach anderen richtet."
      ],
      steckbrief: {
        phase: "Im Meeting · Hauptteil (bei jedem Agendapunkt einsetzbar)", groesse: "S–L (5–50) · skaliert",
        dauer: "5–15 Min (ca. 10–12 Min pro Agendapunkt)",
        nutzen: "viele kurz zu Wort kommen sollen · wenige reden viel · ein Vorschlag abgestimmt werden soll",
        ziel: "Beteiligung · Alle Stimmen hören · Ergebnis · Stimmung erfassen · Entscheiden",
        setting: "Präsenz · analog · Sitzordnung egal · remote: Breakouts zu zweit",
        vorbereitung: "Gering: Frage oder Vorschlag formulieren, Ampelkarten verteilen",
        ressourcen: "Ampelkarten oder -kelle (grün, gelb, rot) pro Person · Timer",
        anlass: "Teammeeting · Gesamtteam · Jour fixe · Abteilungsmeeting · Workshop",
        moderation: "Moderation nötig: Signal geben, Stimmen auswählen, zusammenfassen",
        sozialform: "Paare oder Trios → Plenum",
        hemmschwelle: "niedrig beim Murmeln, mittel bei der Ampel (offen sichtbar) · digital anonym möglich",
        ergebnis: "Meinungsbild · Stimmungsbild · Entscheidung oder nächster Schritt"
      },
      tags: { phase: ["Hauptteil"], groesse: ["S (5–10)", "M (11–25)", "L (25–50)"], dauer: ["5–15 Min"], nutzen: ["wenige viel reden", "eine Entscheidung ansteht"], ziel: ["Beteiligung", "Stimmung erfassen", "Entscheiden"], setting: ["Präsenz", "Remote"] }
    },
    {
      id: "perspektivwuerfel", art: "analog", name: "Perspektivwürfel", color: "orange",
      kurz: "Steckbrief folgt.",
      text: ["Die Beschreibung folgt."],
      steckbrief: {
        phase: "", groesse: "", dauer: "", nutzen: "", ziel: "", setting: "Präsenz · Hybrid · Remote · Digital",
        vorbereitung: "", ressourcen: "", anlass: "", moderation: "", sozialform: "", hemmschwelle: "", ergebnis: ""
      },
      tags: { setting: ["Präsenz", "Hybrid", "Remote"] }
    }
  ]
};
