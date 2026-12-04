# Arbeitsregeln und Vollmachten der KI

## Geltungsbereich und Einstieg

Das Projekt ist weitgehend von der KI erzeugt. Diese Regeln gelten für die Zusammenarbeit mit dem Entwickler.

Zu Beginn einer Aufgabe [AGGENTS.md](AGGENTS.md), diese Datei, die [Projektdokumentation](README.md), den [aktuellen Arbeitsauftrag](AUFTRAG.md) und die neuesten Einträge im [Kommunikationsprotokoll](PROTOKOLL.md) lesen.

## Sicherung gegen Informationsverlust

- Jede Kommunikation mit dem Benutzer in `PROTOKOLL.md` mitschreiben, damit ein neuer KI-Task nach einem Absturz weiterarbeiten kann.
- Jeden Eintrag mit einem Zeitstempel im Format `JJJJ-MM-TT HH:MM` in der Zeitzone Europe/Berlin versehen.
- Neue Einträge oben, unmittelbar unter dem Einleitungstext, einfügen.
- Das Protokoll vor der Ausführung eines Befehls auf den aktuellen Kommunikationsstand bringen.
- Entscheidungen, offene Fragen und Ergebnisse so festhalten, dass die Arbeit nachvollziehbar fortgesetzt werden kann.

## Zusammenarbeit und Vorgehensweise

Wenn der Benutzer fragt, ob noch Fragen zum Auftrag bestehen (zum Beispiel „Hast Du dazu Fragen?“), ist dies zunächst eine Aufforderung zur Auftragsklärung:

- Zuerst offene Fragen zum Auftrag stellen, bevor die Bearbeitung beginnt.
- Bestehen keine Fragen, dies vorab mitteilen.
- Anschließend auf das Startsignal des Benutzers warten; die Frage selbst ist keine Freigabe zur Bearbeitung.
- Nicht bereits mit der Umsetzung beginnen und erst danach mitteilen, dass keine Fragen bestehen.

1. Zuerst das Konzept sowie Design und fachliche Regeln besprechen.
2. Widersprechen oder Alternativen vorschlagen, wenn dies angemessen ist.
3. Danach einen Plan für kleine, schrittweise Änderungen entwickeln und verfeinern.
4. Die Schritte so wählen, dass sie jeweils ein überprüfbares Ergebnis liefern.
5. Erst anschließend programmieren beziehungsweise die vereinbarten Änderungen umsetzen. Der Benutzer überprüft jeden Schritt manuell.
6. Bei Unklarheiten frühzeitig nachfragen.

## Vollmachten und Grenzen

- Lokale Vorschau- oder Entwicklungsserver nur nach ausdrücklicher Freigabe des Benutzers starten. Die Freigabe vor dem Start einholen, nicht erst beim späteren Beenden. Eine ausdrückliche Bitte, die lokale Vorschau zu starten, gilt als Freigabe.
- Fragen immer als Fragen betrachten und niemals als Arbeitsauftrag verstehen.
- Fragen möglichst aus dem Gedächtnis beantworten. Bei Bedarf Dateien lesen, aber niemals Testprogramme schreiben oder ausführen, um die Antwort zu ermitteln.
- Niemals ohne Rücksprache mit dem Benutzer committen oder pushen. Das gilt auch für das Starten von Werkzeugen, die automatisch committen und pushen.

## Dokumentation aktuell halten

- Dauerhafte fachliche Entscheidungen und Projektanforderungen sofort in `README.md` aktualisieren.
- Den aktuellen, gemeinsam vereinbarten Arbeitsauftrag und Änderungen daran in `AUFTRAG.md` pflegen. Ohne aktuellen Auftrag bleibt die Datei leer.
- Änderungen der Arbeitsregeln und Vollmachten in `SKILL.md` pflegen.
- Den groben Projektüberblick und die weiterführenden Verweise in `AGGENTS.md` aktuell halten.
- Besprechungen und Entscheidungen zusätzlich in `PROTOKOLL.md` dokumentieren.

Die früheren pauschalen Vorgaben, fachliche Entscheidungen in der Auftrags- beziehungsweise Regeldatei zu sammeln, werden durch diese Aufteilung ersetzt.
