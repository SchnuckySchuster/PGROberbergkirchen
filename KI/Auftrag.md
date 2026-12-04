# Aktueller Arbeitsauftrag: Pfarrheim-Demo

## Ziel und Freigabe

Eine vorzeigbare lokale Beispielseite als Gesprächsgrundlage für die Kirchenverwaltung erstellen. Vorhandene deaktivierte Unterseite `pfarrheim/` und bestehende Gestaltung weiterverwenden. Schritt 1 wurde am 29.11.2026 ausdrücklich zur Bearbeitung freigegeben.

## Umfang von Schritt 1

- Auftritt auf Raumvermietung für Seminare, Vereinsveranstaltungen und Familienfeiern ausrichten.
- Großen Saal mit Bühne, zwei einzeln nutzbare und durch Doppeltür verbindbare Gewölberäume sowie Küche vorstellen.
- Ausstattung: Industriespülmaschine, Herd, Kühlschränke, Tische und Bestuhlung, WLAN, Parkplatz und Garten.
- Eigene Winterfotos der Räume und Außenanlagen verwenden; sinnvolle Auswahl treffen und Originale erhalten. Die bisherigen Internet-Beispielbilder ersetzen.
- Ausführliche Raumtexte als Markdown mit eingebetteten Bildern vorbereiten.
- Übersichtlich bedienbaren Belegungskalender als Hauptfeature mit erfundenen Daten erstellen; einfache Pflege durch den Benutzer in einer CSV-Datei.
- Räume und Uhrzeiten unterscheidbar darstellen; Küche und Gewölberäume separat abbilden.
- Telefonische beziehungsweise E-Mail-Anfrage beim Pfarrsekretariat als späteren Buchungsweg darstellen; Demo versendet keine Anfragen.
- Unverbindliche Dokumententwürfe zur Nutzung, Vereinbarung und Übergabe zum Ansehen und Herunterladen anbieten.
- Keine Onlinebuchung und keine Speicherung personenbezogener Daten.
- Kooperation mit einem Wirt nur als noch nicht vereinbarte Zukunftsidee darstellen.
- Demo gemäß späterer Freigabe als direkte Unterseite mitveröffentlichen, ohne PGR-Verlinkung und ohne Sitemap-Eintrag; mitlaufenden Demo-Hinweis und noindex beibehalten.

## Spätere Schritte

2. Bessere Sommerfotos sowie ergänzende Raumdaten und endgültige Texte. Erste eigene Winterbilder und passende Raumtexte sind inzwischen Bestandteil der Demo.
3. Echte, abgestimmte Vertragstexte und Dokumente.
4. Kalender mit echten Belegungsdaten.

Diese Schritte wurden ausdrücklich zurückgestellt. Fragen zum späteren Verwaltungsbetrieb blockieren den ersten Demo-Schritt nicht.

## Aktueller Folgeauftrag: Eigene Raumfotos und Texte

Freigegeben am 04.12.2026: Die vorhandene Gestaltung beibehalten und eine sinnvolle Auswahl aus den neuen Fotos integrieren. Reihenfolge: Eingangsbereich, Saal, Küche mit Vorraum, Gewölbe 1, Gewölbe 2; Stuhllager und WC weniger prominent. Parkplatz und Außenanlagen bebildern.

Rauminformationen: großzügiger Eingang; großer Saal mit Bühne für Feste, Veranstaltungen und Feiern; moderne Küche mit Kühlschränken, Herd, Spülmaschine, Geschirr, Tassen, Gläsern und Besteck; Gewölbe 1 für kleinere Veranstaltungen, Gewölbe 2 für Kinderbetreuung; moderne Sanitäranlagen, reichlich Stühle und genügend Tische für eine große Feier.

Der Benutzer kann die Bildauswahl anschließend selbst ändern. Im Sommer werden bessere Bilder ergänzt. Kalender und Dokumente bleiben Beispiele.

## Stand

Raumdarstellung und Bildauswahl umgesetzt; eigene Fotos werden als verkleinerte WebP-Kopien verwendet, die Originale bleiben unverändert. Technische Prüfung abgeschlossen: sechs vorhandene Tests erfolgreich, JavaScript- und Shell-Syntax sowie 50 lokale HTML-Verweise und alle Markdown-Bildverweise geprüft. Die manuelle Sichtung im Browser steht aus. Keine Veröffentlichung, kein Commit und kein Push beauftragt. Ein neuer Serverstart benötigt eine gesonderte Freigabe.

## Nächster Schritt: Öffentliche Demo vorbereiten

Der Benutzer hat die Aufnahme der Pfarrheim-Demo samt Bildaufbereitung in den Veröffentlichungs-Build freigegeben. Keine Verlinkung oder Werbung auf der PGR-Startseite, direkter Zugriff auf die Unterseite und noindex beibehalten. Kein Commit oder Push durch die KI freigegeben.

Zuerst soll der beim Scrollen sichtbare Demo-Hinweis lokal zur Sichtung bereitstehen. Dieser Schritt ist umgesetzt: deutlich abgesetzter Hinweis oberhalb der Navigation, beide bleiben zusammen im Bild. Text: „Demoversion – Zur Vorstellung des Pfarrheims. Kalenderbelegungen sind erfunden, Dokumente sind Entwürfe. Keine Buchung möglich.“ Der Hinweis wurde vom Benutzer bestätigt. Die anschließende Build-Umstellung ist umgesetzt und geprüft: Demo samt automatisch erzeugten Bildkopien liegt unter dist/pfarrheim/, ohne Originalfotos, PGR-Verlinkung oder Sitemap-Eintrag. Commit, Merge und Push erfolgen durch den Benutzer.
