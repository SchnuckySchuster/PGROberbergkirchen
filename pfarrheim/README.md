# Pfarrheim Oberbergkirchen – lokale Demo

Schritt 1 dient als Beispielseite für das Gespräch mit der Kirchenverwaltung. Die Fotos zeigen inzwischen die tatsächlichen Räume, den Parkplatz und die Außenanlagen des Pfarrheims im Winter. Die Raumtexte wurden dazu ergänzt. Kalenderbelegungen bleiben erfunden und Dokumente unverbindliche Gesprächsentwürfe. Bessere Sommerfotos, ergänzende Raumdaten, freigegebene Dokumente und echte Belegungen folgen später.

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

Das bestehende Layout bleibt erhalten. Die Reihenfolge der Raumkarten ist: Eingangsbereich, großer Saal mit Bühne, Küche mit Vorraum, Gewölbe 1, Gewölbe 2. Stuhllager und moderne Sanitäranlagen erscheinen in einem kleineren Informationsbereich; Parkplatz und Außenanlagen bekommen eigene Bilder. Im Seitenkopf ist eine Außenaufnahme des Hauses zu sehen.

Die Originalfotos unter `bilder/` bleiben unverändert. Mit folgendem Befehl entstehen verkleinerte WebP-Kopien unter `bilder/optimiert/`:

```sh
npm run update:pfarrheim
```

Der Demo-Starter führt diesen Schritt vor dem Serverstart automatisch aus. Benötigt werden Node.js und die vorhandene Projektabhängigkeit `sharp` (bei Bedarf einmal `npm install` im Projektordner). Bereits aktuelle Bilder werden übersprungen. Die erzeugten Kopien werden nicht in Git gespeichert; das Bildverzeichnis lässt sich jederzeit aus den Originalen neu erzeugen. Das Skript verarbeitet nur die Pfarrheim-Bilder, getrennt von den PGR-Katalogen und deren Veröffentlichungs-Build.

### Auswahl von Hand ändern

- Hauptbilder und kurze Raumtexte direkt in `pfarrheim/index.html` ändern.
- Weitere Fotos und ausführliche Texte in der jeweiligen Markdown-Datei unter `pfarrheim/raeume/` ändern.
- Alle 35 vorhandenen Originalbilder werden aufbereitet. Für einen Austausch kann ein anderer Pfad aus `bilder/optimiert/katalog.json` übernommen werden. Bildbeschreibung und Bildunterschrift bitte passend ändern.
- Die optimierten Ordner- und Dateinamen ersetzen Umlaute durch `ae`, `oe` und `ue`; die Originalnamen bleiben erhalten.
- Nach einem Austausch beziehungsweise neuen Originalen `npm run update:pfarrheim` ausführen und die Browserseite neu laden.
- Ein Klick auf ein Foto öffnet die vollständige Bildansicht in einem neuen Tab.

Die aktuelle Auswahl der Hauptbilder:

| Bereich | Datei unter `bilder/optimiert/` |
| --- | --- |
| Einstieg / Außenansicht | `hof/hof_3.webp` |
| Eingangsbereich | `eingangsbereich/eingang_2.webp` |
| Saal | `saal/saal_3.webp` |
| Küche | `kueche/kueche_5.webp` |
| Gewölbe 1 | `gewoelbe1/gewoelbe1_3.webp` |
| Gewölbe 2 | `gewoelbe2/gewoelbe2_1.webp` |
| Bestuhlung und Tische | `stuhllager/stuhllager.webp` |
| Sanitäranlagen | `wc/wc_2.webp` |
| Parkplatz | `hof/parkplatz.webp` |
| Außenanlagen | `hof/hof_4.webp` |

Die Bilder „Vorraum der Küche“ und „Küche im Überblick“ stehen zusammen mit Herd und Spülmaschine in der aufklappbaren Küchenbeschreibung (`raeume/kueche.md`).

Ausführliche Raumtexte liegen in `eingangsbereich.md`, `grosser-saal.md`, `kueche.md`, `gewoelbe1.md` und `gewoelbe2.md`. Die bisherige Datei `gewoelberaeume.md` bleibt als gemeinsamer Überblick erhalten; die beiden Karten verwenden jetzt die einzelnen Raumdateien.

Unterstützt werden Überschriften, Absätze, Aufzählungen, **Fettdruck** und lokale Bilder. Beispiel aus einer Raumdatei:

```md
![Die Bühne im großen Saal](../bilder/optimiert/saal/saal_1.webp)
```

Es werden keine externen Bilder, Schriften oder Kalender geladen. Die früheren Internet-Beispielbilder werden nicht mehr verwendet.

## Dokumententwürfe und Anfrage

Unter `dokumente/` liegen eigenständige, druckbare HTML-Entwürfe für Nutzungsordnung, Nutzungsvereinbarung und Übergabecheckliste. Sie lassen sich über die Seite ansehen und herunterladen. Die Druckfunktion des Browsers erlaubt das Speichern als PDF. Sie enthalten keine freigegebenen Preise, Vertragsfristen oder Haftungsklauseln und sind nicht zur Unterzeichnung bestimmt.

Im Kontaktbereich kann ein Anfragetext passend zur Tages- und Raumauswahl kopiert werden. Es wird keine E-Mail versendet. Echte Telefonnummer, E-Mail-Adresse und Bürozeiten werden erst nach Abstimmung ergänzt.

## Prüfung und Veröffentlichung

Der deutlich hervorgehobene Demo-Hinweis und die Navigation bleiben beim Scrollen gemeinsam am oberen Fensterrand. Er weist auf erfundene Kalenderbelegungen, Dokumententwürfe und die fehlende Buchungsmöglichkeit hin. Sprungziele berücksichtigen die tatsächliche Höhe dieses Kopfbereichs auch bei mehrzeiligem Text auf dem Handy.

Die Aufnahme in die öffentliche Veröffentlichung ist freigegeben. Der mitlaufende Demo-Hinweis wurde zuerst lokal bereitgestellt und vom Benutzer bestätigt. Der Build ist jetzt für die direkt erreichbare Unterseite vorbereitet; auf der PGR-Startseite bleibt sie unverlinkt und verwendet weiterhin `noindex`.

```sh
node --test pfarrheim/tests/kalender.test.mjs
node --check pfarrheim/app.js
```

Bei `npm run build` werden die Pfarrheim-Fotos automatisch aufbereitet. Nach `dist/pfarrheim/` gelangen nur HTML, CSS, JavaScript, Belegung, Raumtexte, Dokumententwürfe und optimierte Bilder. Originalfotos, Tests und Pflegedokumentation werden nicht ausgeliefert. Die Demo wird weder in die Sitemap aufgenommen noch auf der PGR-Startseite verlinkt und verwendet `noindex, nofollow`. Nach Commit, Merge und Push auf `main` veröffentlicht der bestehende GitHub-Workflow auch diese Unterseite. Der direkte Link lautet dann `https://schnuckyschuster.github.io/PGROberbergkirchen/pfarrheim/`.
