# 🎬 MovieMingle
Zur [Webseite](https://MovieMingle.cowzy.dev)

**Gemeinsame Filmvorlieben in Gruppen finden – ohne Registrierung, ohne Backend.**

MovieMingle ist eine Single-Page-Webanwendung, mit der jede Person aus einer Gruppe ihre Filmvorlieben als kleines Profil festhält. Die Profile werden anschließend zusammengeführt, und die App zeigt die Filme, die **allen** gefallen.

Entstanden ist das Projekt als **Abschlussprojekt meiner Ausbildung zur Fachinformatikerin für Anwendungsentwicklung** (IHK, 2026) am SRH Berufsbildungswerk Neckargemünd. Es war ein Einzelprojekt mit einem Umfang von 70 Stunden.

## Ausgangssituation

Das Szenario: In einer fiktiven Firma wird alle zwei Wochen ein „Film-Bingo" als Teamevent veranstaltet. Die Filmauswahl lief bisher über eine Excel-Tabelle. Die HR-Abteilung musste sie mit bis zu zwei Stunden Aufwand erstellen und auswerten, und abgestimmt werden konnte nur nacheinander. MovieMingle ersetzt das durch eine Webanwendung, die parallel und ohne Wartezeiten genutzt werden kann.

## Funktionen

- **Genre-Auswahl:** Mindestens zwei Genres wählen (Action, Drama, Komödie, Science-Fiction, Thriller).
- **Filmdaten live von TMDB:** Poster, Bewertung und Beschreibung kommen per REST-API von The Movie Database.
- **Karten-Ansicht (Flip-Cards):** Vorderseite mit Poster, Titel und Bewertung, Rückseite mit Inhaltsangabe und Trailer-Link. Gefällt mir oder Gefällt mir nicht.
- **JSON-Profil-Export:** Die Favoriten werden lokal als JSON-Datei mit zufälliger ID gespeichert.
- **Multi-Profil-Matching:** Bis zu fünf Profile hochladen. Die App berechnet die Schnittmenge und zeigt die gemeinsamen Filme.
- **Fehlerbehandlung:** Einheitliche Fehlerbox mit Hinweisen, z. B. bei API-Ausfall oder wenn es keine Übereinstimmung gibt. Direktaufrufe ohne Genre-Auswahl werden umgeleitet.
- **Responsive:** Bedienbar auf Desktop und mobil (Touch).

## Datenschutz by Design

Es gibt **kein eigenes Backend und keine Nutzerdatenbank**. Profile liegen ausschließlich als lokale Dateien bei den Nutzenden, und die Verarbeitung findet komplett im Browser statt.

## Tech-Stack

| Bereich | Technologie |
| --- | --- |
| UI | React 19 |
| Routing | React Router (clientseitig) |
| Build & Dev-Server | Vite |
| Sprache | JavaScript (ES6+), HTML5, CSS |
| Datenquelle | TMDB REST API (`fetch`, async/await) |
| Lokaler Import/Export | FileReader API, Blob/JSON |
| Zustand | React-Hooks (`useState`, `useRef`), Routenübergabe per `useNavigate` |
| Code-Qualität | ESLint |
| Tools | Node.js/npm, Git, Visual Studio Code |

## Architektur

Die App ist in drei Schichten aufgebaut:

- **Präsentation:** React-Komponenten und Seiten wie `Header`, `Footer`, `SelectCategory`, `SelectorCard`, `Compare` und `ErrorText`.
- **Logik:** Validierungsregeln (z. B. Mindestauswahl von zwei Genres, maximal fünf Profile) und der Matching-Algorithmus.
- **Daten:** Kapselung der API-Anfragen (`apiService`) sowie Einlesen und Parsen der JSON-Profile.

### Kern-Algorithmus: `compareAll`

Die gemeinsamen Filme werden im Browser berechnet. Zuerst wird mit `.reduce()` das Profil mit den wenigsten Favoriten als Basis gewählt. Danach filtert `.filter()` diese Liste, und `.every()` / `.some()` prüfen, ob die Film-ID in allen anderen Profilen vorkommt. So muss nur die kleinste Liste durchlaufen werden.

## Installation und Start

Voraussetzungen: [Node.js](https://nodejs.org/) und npm sowie ein kostenloser [TMDB-API-Key](https://www.themoviedb.org/settings/api).

```bash
# Repository klonen
git clone https://github.com/Piartig/MovieMingel.git
cd MovieMingel

# Abhängigkeiten installieren
npm install

# Entwicklungsserver starten
npm run dev
```


Den API-Key trägst du in selectorcard.jsx ein, dafür besuchst du die Seite themoviedb und erstellst dir einen eigenen.

```
https://www.themoviedb.org/settings/api
```

Weitere Befehle:

```bash
npm run build     # Produktions-Build erstellen
npm run preview   # Build lokal ansehen
npm run lint      # Code mit ESLint prüfen
```

## So wird MovieMingle benutzt

1. **Genres wählen:** Mindestens zwei Genres auswählen.
2. **Filme bewerten:** Die Karten durchgehen (Haken = Gefällt mir, Kreuz = Gefällt mir nicht) und das Profil als JSON herunterladen.
3. **Profile vergleichen:** Im Reiter „Vergleichen" die Profile aller Teilnehmenden hochladen und die gemeinsamen Filme anzeigen lassen.

## Vorgehen im Projekt

- Phasenorientiert nach dem Wasserfallmodell: Analyse, Entwurf, Implementierung, Qualitätssicherung und Dokumentation.
- Anforderungen als Lastenheft mit funktionalen und nicht-funktionalen Anforderungen, dazu Mock-ups und Klassendiagramm.
- **Make-or-Buy-Analyse:** Der Wechsel von OMDb zu TMDB wurde wirtschaftlich begründet, weil OMDb Filmplakate nur kostenpflichtig anbietet.
- Funktionale Tests der Kernanforderungen sowie Cross-Browser-Tests (Firefox, Chrome, Edge) und mobile Layouts.
- Der Zeitrahmen von 70 Stunden wurde eingehalten.

## Was ich dabei gelernt habe

- Externe APIs vorab nach Kosten, Datenqualität und Abhängigkeit zu bewerten
- Zustand in einer SPA mit React-Hooks und Router-Parametern sauber zu kapseln
- Schnittmengen im Frontend mit Array-Methoden effizient zu berechnen
- Fehlerfälle von Anfang an einzuplanen, statt sie erst am Ende zu testen

## Geplante Erweiterungen

- Mehr Genres und erweiterte Filter
- Dritte Bewertungsoption „Egal" mit eigener Ausgabe der Überschneidungen
- Übersicht der eingelesenen Profile nach dem Ergebnis
- Eigene Filmlisten erstellen, bewerten und teilen

## Hinweis

Dieses Produkt nutzt die TMDB-API, wird aber nicht von TMDB unterstützt oder zertifiziert.

## Autorin

**Pia Dumonti**, Fachinformatikerin für Anwendungsentwicklung · [GitHub](https://github.com/Piartig)
