# Pfarrheim Oberbergkirchen – lokale Demo

Schritt 1 dient als Beispielseite für das Gespräch mit der Kirchenverwaltung. Alle Kalenderbelegungen sind erfunden, die Fotos zeigen andere Orte und die Dokumente sind unverbindliche Gesprächsentwürfe. Echte Fotos und Texte, freigegebene Dokumente und echte Belegungen folgen in späteren Schritten.

## Demo öffnen

Im Ordner `werkzeuge` auf `start_pfarrheim_demo.command` doppelklicken. Das Skript startet einen ausschließlich lokal erreichbaren Server, sucht ab Port 8000 einen freien Port und öffnet `/pfarrheim/` im Browser. Zum Beenden das Terminalfenster schließen oder `Ctrl+C` drücken.

Alternativ im Projektverzeichnis:

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Anschließend `http://127.0.0.1:8000/pfarrheim/` öffnen. Die HTML-Datei nicht direkt per Doppelklick öffnen: Kalender und Markdown benötigen HTTP.

Der bestehende PGR-Vorschau-Start zeigt `dist/`; dort liegt das Pfarrheim absichtlich nicht. Der neue Demo-Start verwendet deshalb das Projektverzeichnis. Er führt keine Commits, Übertragungen oder Veröffentlichungen aus.

## Kalender mit CSV pflegen

Die einzige Belegungsquelle ist `belegung.csv`, gespeichert als UTF-8 mit Semikolon als Trennzeichen. Sie kann im Texteditor oder Tabellenprogramm bearbeitet werden. Die Kopfzeile muss unverändert bleiben:

```csv
Datum;Von;Bis;Raum;Status
2026-12-04;16:00;23:00;Großer Saal;Belegt
2026-12-04;16:00;23:00;Küche;Belegt
```

- Eine Zeile pro Raum, Tag und zusammenhängendem Zeitraum.
- Datum: `JJJJ-MM-TT`, Uhrzeit: `HH:MM`. Für das Tagesende ist bei `Bis` auch `24:00` erlaubt.
- Räume exakt: `Großer Saal`, `Gewölberaum 1`, `Gewölberaum 2`, `Küche`.
- Status exakt: `Belegt`, `Vorgemerkt`, `Gesperrt`.
- Für die kombinierte Nutzung beider Gewölberäume jeweils eine Zeile mit demselben Zeitraum anlegen.
- Küche separat eintragen, wenn sie benötigt wird. Eine Saalbelegung blockiert sie nicht automatisch.
- Auf- und Abbau sowie Reinigung in den Zeitraum einrechnen. Mehrtägige Belegungen auf einzelne Tage aufteilen.
- Überschneidungen für denselben Raum sind nicht zulässig. Direkt aneinander anschließende Zeiträume sind erlaubt.
- Zum Freigeben eines Zeitraums die entsprechende Zeile löschen oder verkürzen. Es gibt keinen Status `Frei`.
- Keine Namen, Kontaktdaten oder privaten Veranstaltungstitel ergänzen. Der öffentliche Kalender verwendet nur diese fünf Spalten.
- Datei speichern und die lokale Seite neu laden. Bei einem späteren öffentlichen Betrieb muss zusätzlich die aktualisierte Datei veröffentlicht werden; dieser Schritt ist noch nicht Teil der Demo.

Bei ungültigen oder nicht erreichbaren Daten zeigt die Website eine Fehlermeldung und keine vermeintlich freien Termine. Leere Zeiträume bedeuten lediglich „keine Belegung eingetragen“. Der Kalender prüft keine weitergehenden organisatorischen Abhängigkeiten zwischen Räumen.

Die Demo startet bewusst im Dezember 2026 und enthält außerdem Einträge im Januar 2027. „Zum Beispielmonat“ setzt die Ansicht zurück. Raumfilter, Tagesauswahl und Pfeiltasten im Kalender verändern ausschließlich die Anzeige. Es werden keine Reservierungen vorgenommen oder persönlichen Angaben gespeichert.

## Räume und Bilder

Kurze Raumvorstellungen stehen in `index.html`. Die aufklappbaren ausführlichen Texte stehen unter `raeume/` als Markdown:

- `grosser-saal.md`
- `gewoelberaeume.md`
- `kueche.md`

Unterstützt werden Überschriften, Absätze, Aufzählungen, **Fettdruck** und lokale eingebettete Bilder. Beispiel aus einer Raumdatei:

```md
![Beschreibung des Bildes](../bilder/beispiel-saal.jpg)
```

Die Fotos liegen lokal unter `bilder/`, Quellen und Lizenzverweise in `bilder/QUELLEN.md`. Es werden beim Aufruf keine externen Bilder, Schriften oder Kalender geladen. Für die Gewölberäume wird vorläufig ein ausdrücklich gekennzeichnetes Stimmungsbild mit Rundbogen verwendet.

## Dokumententwürfe und Anfrage

Unter `dokumente/` liegen eigenständige, druckbare HTML-Entwürfe für Nutzungsordnung, Nutzungsvereinbarung und Übergabecheckliste. Sie lassen sich über die Seite ansehen und herunterladen. Die Druckfunktion des Browsers erlaubt das Speichern als PDF. Sie enthalten keine freigegebenen Preise, Vertragsfristen oder Haftungsklauseln und sind nicht zur Unterzeichnung bestimmt.

Im Kontaktbereich kann ein Anfragetext passend zur Tages- und Raumauswahl kopiert werden. Es wird keine E-Mail versendet. Echte Telefonnummer, E-Mail-Adresse und Bürozeiten werden erst nach Abstimmung ergänzt.

## Prüfung und Veröffentlichung

```sh
node --test pfarrheim/tests/kalender.test.mjs
node --check pfarrheim/app.js
```

Der bestehende Veröffentlichungs-Build bleibt unverändert: `pfarrheim/` wird nicht nach `dist/` kopiert, nicht in die Sitemap aufgenommen und nicht auf der PGR-Startseite verlinkt. Die Demo verwendet außerdem `noindex, nofollow`.
