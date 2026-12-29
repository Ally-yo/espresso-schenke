# Espresso Schenke – Website

Statische Website für **Espresso Schenke**, ein Kaffee-Bike für Events in Aachen und Umgebung
(Inhaber: Philipp Denz). Komplett auf Deutsch, Ansprache mit „Sie“. Im Text heißt es „Kaffee-Bike“.
Gehostet auf **GitHub Pages** unter **www.espresso-schenke.de** (Domain bei netcup, E-Mail über iCloud+).

## Veröffentlichen

- Alles, was auf den Branch `main` gepusht wird, ist nach ca. 1 Minute live.
- **Vor jedem `git push` den Inhaber fragen und kurz zusammenfassen, was sich ändert.**
- Zum Ansehen vor dem Push lokal starten: `python3 -m http.server 8000` und http://localhost:8000 öffnen
  (Handy, iPad und Laptop prüfen, z. B. mit den Browser-Entwicklertools).
- Die Datei `CNAME` (www.espresso-schenke.de) und `.nojekyll` nicht löschen.

## Aufbau

```
index.html          Home
firmenevents.html   messecatering.html   hochzeiten.html   familienfeiern.html
preise.html         Preise mit Beispielrechnung
impressum.html      Impressum (§ 5 DDG) und Bildnachweise
datenschutz.html    Datenschutzerklärung (DSGVO)
404.html            Fehlerseite (Pfade beginnen mit /)
css/site.css        alle Styles; css/fonts.css die selbst gehosteten Schriften
js/main.js          Handy-Menü, Kontaktfenster, Einblenden, Stundenauswahl (nur Laptop/iPad)
images/  fonts/     Bilder (WebP/SVG/PNG) und Schriften (.woff2)
sitemap.xml  robots.txt  llms.txt  site.webmanifest  Favicons
```

- Ein HTML für alle Geräte. In `css/site.css`: Laptop ist die Basis, iPad 740–1100 px, Handy bis 739 px (am Ende).
- Kopf, Fuß und Kontaktfenster stehen in jeder HTML-Datei einzeln: Änderungen überall machen.
- CSS und JS sind mit `?v=2` eingebunden. Nach jeder Änderung an `css/` oder `js/` die Zahl in allen HTML-Dateien
  erhöhen, sonst nutzen Browser bis zu 10 Minuten die alte Datei (GitHub Pages) und Knöpfe funktionieren nicht.
- Auf `preise.html` hat das Handy eine eigene Preisliste (`.handy`): Preise dort mit ändern.

## Design

- Farben: Papier `#fffdf9`, Creme `#faf5ec`, Sand `#f4f1e9`, Linie `#e8e0d7`, Tinte `#292723`, Braun `#684c33`.
- Schriften: Manrope (Überschriften), DM Sans (Text). Ruhig, keine Kästen mit Umrandung.
- Nur am Handy: Ein Bild mit Text darauf geht über die volle Breite. Ein Bild mit Rand trägt keinen Text.

## Preise und Angebot

Preise stehen auf `preise.html`, auf den Unterseiten, im JSON-LD (`<head>`) und in `llms.txt`.
**Bei Änderungen an Preisen, Leistungen, Telefonnummer oder Einsatzgebiet alle Stellen anpassen**
und in `sitemap.xml` `<lastmod>` aktualisieren. Neue Seiten in die Sitemap aufnehmen.

## Recht

- **Neuer Drittanbieter** (Kontaktformular, Google Maps, eingebettete Instagram-Posts, Analytics …):
  Datenschutzerklärung anpassen, bevor es live geht. Die Seite lädt sonst nichts von fremden Servern.
- **KI-generierte Bilder:** fotorealistische KI-Bilder, die echt wirken, brauchen direkt am Bild einen Hinweis
  (EU AI Act, Art. 50). Bildnachweise stehen im Impressum.
- Offen im Impressum: USt-IdNr. bzw. Wirtschafts-IdNr. („wird nachgereicht“). Eintragen, sobald sie da ist;
  gibt es keine, die Zeile entfernen.

## Nach dem Livegang

https://search.google.com/test/rich-results und https://validator.schema.org mit https://www.espresso-schenke.de/
testen, Sitemap in der Google Search Console einreichen.
