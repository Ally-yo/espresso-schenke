# Espresso Schenke – Website

Statische One-Page-Website für **Espresso Schenke**, ein Kaffee-Bike für Events in Aachen und Umgebung
(Inhaber: Philipp Denz). Die Website ist komplett auf Deutsch, Ansprache mit „du“.
Gehostet auf **GitHub Pages** unter **www.espresso-schenke.de** (Domain bei netcup, E-Mail über iCloud+).

## Veröffentlichen

- Alles, was auf den Branch `main` gepusht wird, ist nach ca. 1 Minute live.
- **Vor jedem `git push` den Inhaber fragen und kurz zusammenfassen, was sich ändert.**
- Zum Ansehen vor dem Push lokal starten: `python3 -m http.server 8000` und http://localhost:8000 öffnen
  (Desktop-Ansicht und Handy-Ansicht ≤ 760 px prüfen, z. B. mit den Browser-Entwicklertools).
- Die Datei `CNAME` (www.espresso-schenke.de) und `.nojekyll` nicht löschen.

## Aufbau

```
index.html        Startseite – enthält ZWEI Layouts:
                    <div class="site-desktop"> … </div>   ab 761 px Breite (Klassen es-…)
                    <div class="site-mobile">  … </div>   bis 760 px Breite (Klassen m-…, IDs mit Präfix m-)
impressum.html    Impressum (§ 5 DDG)
datenschutz.html  Datenschutzerklärung (DSGVO)
css/style.css     Design-Tokens + Komponenten (Desktop) + Handy-Layout + Umschaltung am Ende
css/legal.css     Styles für Impressum/Datenschutz
css/fonts.css     @font-face für die selbst gehosteten Schriften
js/main.js        Desktop-Menü (Burger) und Pfeile der Wisch-Karten auf dem Handy
images/           Fotos und Logos (WebP/PNG)
fonts/            Schriftdateien (.woff2) – siehe „Erste Aufgabe“
sitemap.xml       Seitenliste für Google/Bing – bei neuen Seiten ergänzen und <lastmod> aktualisieren
robots.txt        erlaubt allen Suchmaschinen den Zugriff, verweist auf die Sitemap
llms.txt          Kurzprofil in Markdown für KI-Suchen (ChatGPT, Perplexity, Gemini …)
favicon.svg / favicon.ico / favicon-48.png  Browser-Tab- und Google-Suchergebnis-Icon (Cargo-Bike)
apple-touch-icon.png  Icon für iPhone-Homescreen und Safari-Favoriten
icon-192.png / icon-512.png / site.webmanifest  Icons für Android und Chrome
images/og-image.jpg   Vorschaubild für WhatsApp/Facebook/LinkedIn (1200 × 630)
```

**Wichtig:** Inhaltliche Änderungen (Texte, Preise, Telefonnummer …) immer in **beiden** Layouts in
`index.html` vornehmen – im Desktop-Block und im Handy-Block. Danach beide Ansichten prüfen.

## Erste Aufgabe: Schriften herunterladen (noch offen!)

Die Schriften müssen selbst gehostet werden (die Datenschutzerklärung sagt: keine Verbindung zu Google).
Die Dateien fehlen noch in `fonts/`. So beschaffen:

```
npm install @fontsource/newsreader @fontsource/hanken-grotesk @fontsource/barlow-condensed
```

Dann aus `node_modules/@fontsource/*/files/` genau diese Dateien nach `fonts/` kopieren
(Namen müssen zu `css/fonts.css` passen):

- newsreader-latin-400-normal.woff2, newsreader-latin-400-italic.woff2, newsreader-latin-500-normal.woff2
- hanken-grotesk-latin-400-normal.woff2, hanken-grotesk-latin-500-normal.woff2, hanken-grotesk-latin-600-normal.woff2
- barlow-condensed-latin-700-italic.woff2

`node_modules/`, `package.json` und `package-lock.json` danach wieder löschen bzw. nicht committen.
Prüfen, dass die Seite keine externen Anfragen mehr macht (Netzwerk-Tab: nur eigene Dateien).

## Design-Sprache

- Farben: Milch `#f6f2ec` (Hintergrund), Schaum `#ece3d8` / `#ddd0c1`, Espresso `#2b221d` (Text, dunkle Flächen),
  Röstung `#3d312a`, Text gedämpft `#6b5f56`, Karamell `#94552f` (Akzent, Labels), Salbei `#7a7f64` (Swoosh-Linie).
- Schriften: Newsreader (Überschriften, normal 400), Hanken Grotesk (Fließtext), Barlow Condensed kursiv 700
  (kleine Labels in Großbuchstaben).
- Ruhig, hell, cremig; wenige Fotos; Fotos in Farbe. Nicht alles fett.

## Häufige Aufgaben

- **Bike-Foto im Hero austauschen:** neue freigestellte Datei (transparenter Hintergrund, ca. 1200–1600 px breit,
  möglichst < 300 KB) als `images/bike.webp` speichern – wird in beiden Layouts verwendet.
  Mögliche Extras (noch nicht entschieden): weiterer brauner Streifen, weicher Schatten unter dem Bike,
  Bike fährt beim Laden von rechts herein (dann `prefers-reduced-motion` beachten).
- **Neuer Drittanbieter** (Kontaktformular, Google Maps, eingebettete Instagram-Posts, Analytics …):
  Datenschutzerklärung anpassen, bevor es live geht.
- **KI-generierte Bilder:** fotorealistische KI-Bilder, die echt wirken, brauchen direkt am Bild einen Hinweis
  „KI-generiert“ (EU AI Act, Art. 50). Bildnachweise stehen im Impressum.

## Offene Platzhalter (in eckigen Klammern auf der Seite)

Startseite: Platzbedarf `[2 × 3 m]`, Strom `[1 × 230-V-Steckdose]` / `[230 V / 16 A]`, Aufbauzeit `[30]` Minuten,
Dauer `[3]` / `[6]` Stunden, `[Volle Karte inkl. Iced Latte]`, `[Bäcker]`, Hygiene `[Belehrung nach IfSG …]`,
Antwortzeit `[24 Stunden]`, Pop-up-Uhrzeit `[9:30]`.
Impressum: USt-IdNr. bzw. Wirtschafts-IdNr. (nur angeben, wenn vorhanden – sonst Zeile entfernen).

## SEO & GEO (Suchmaschinen und KI-Suchen)

Bereits umgesetzt (unsichtbar, ohne Design-Änderung):
- Title und Meta-Description mit Suchbegriffen („Kaffee-Bike mieten in Aachen …“), Canonical auf www.
- Strukturierte Daten (JSON-LD im `<head>` von index.html): LocalBusiness mit Telefon, E-Mail, Einzugsgebiet,
  Leistungen (OfferCatalog), Instagram (`sameAs`). **Bei Änderungen an Paketen, Telefonnummer, Leistungen oder
  Einsatzgebiet das JSON-LD und `llms.txt` mit anpassen**, damit alles übereinstimmt.
- Open-Graph/Twitter-Tags mit eigenem Vorschaubild, Geo-Meta (DE-NW, Aachen), aussagekräftige Alt-Texte,
  feste Bildmaße und Lazy Loading, Preload für Hero-Bild und Hauptschriften.
- sitemap.xml (bei Änderungen `<lastmod>` aktualisieren), robots.txt, llms.txt.

Nach dem Livegang prüfen: https://search.google.com/test/rich-results und https://validator.schema.org
mit https://www.espresso-schenke.de/ testen.

Größere Verbesserung für später: Desktop- und Handy-Layout zu **einem** responsiven HTML zusammenführen
(aktuell steht jeder Text zweimal im Code, nur einer ist sichtbar). Für Google kein Problem, aber sauberer.
Optisch muss dabei alles genau so bleiben wie jetzt.
