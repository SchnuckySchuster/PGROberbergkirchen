#!/bin/zsh

set -u
unsetopt BG_NICE 2>/dev/null || true
projekt_ordner="${0:A:h:h}"
cd "$projekt_ordner" || exit 1

for programm in node python3 curl open lsof; do
  if ! command -v "$programm" >/dev/null 2>&1; then
    echo "Fehler: $programm wurde nicht gefunden."
    read "?Zum Schließen die Eingabetaste drücken …"
    exit 1
  fi
done

echo "Pfarrheim-Bilder werden für die Vorschau vorbereitet …"
if ! node scripts/optimize-pfarrheim-images.mjs; then
  echo "Die Bilder konnten nicht vorbereitet werden. Bei fehlenden Abhängigkeiten bitte im Projektordner npm install ausführen."
  read "?Zum Schließen die Eingabetaste drücken …"
  exit 1
fi

port=8000
while lsof -nP -iTCP:"$port" -sTCP:LISTEN >/dev/null 2>&1; do
  (( port++ ))
done
adresse="http://127.0.0.1:$port/pfarrheim/"
python3 -m http.server "$port" --bind 127.0.0.1 --directory "$projekt_ordner" &
server_pid=$!
server_beenden() { kill "$server_pid" >/dev/null 2>&1 || true; }
trap server_beenden EXIT INT TERM

for versuch in {1..30}; do
  if curl --silent --fail --head "$adresse" >/dev/null 2>&1; then
    break
  fi
  sleep 0.1
done
if ! curl --silent --fail --head "$adresse" >/dev/null 2>&1; then
  echo "Die Pfarrheim-Demo konnte nicht gestartet werden."
  read "?Zum Schließen die Eingabetaste drücken …"
  exit 1
fi
open "$adresse"
echo "Die lokale Pfarrheim-Demo läuft unter $adresse"
echo "Die Belegung ist erfunden. Die Seite wird nicht veröffentlicht."
echo "Zum Beenden dieses Fenster schließen oder Ctrl+C drücken."
wait "$server_pid"
