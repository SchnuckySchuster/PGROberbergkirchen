import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { parseBookings, bookingsFor, renderRoomMarkdown } from '../kalender.mjs';

const csv = (...rows) => ['Datum;Von;Bis;Raum;Status', ...rows].join('\n');

test('Beispieldaten enthalten kombinierte Gewölberäume und getrennte Saalzeiten', async () => {
  const data = parseBookings(await readFile(new URL('../belegung.csv', import.meta.url), 'utf8'));
  assert.equal(bookingsFor(data, '2026-12-06').length, 2);
  assert.equal(bookingsFor(data, '2026-12-06', 'Gewölberaum 1').length, 1);
  assert.equal(bookingsFor(data, '2026-12-12', 'Großer Saal').length, 2);
  assert.equal(bookingsFor(data, '2026-12-03').length, 0);
});

test('CSV aus Tabellenprogramm: BOM, Windows-Zeilenenden und Anführungszeichen', () => {
  const data = parseBookings('\uFEFF"Datum";"Von";"Bis";"Raum";"Status"\r\n"2026-12-15";"00:00";"24:00";"Küche";"Gesperrt"\r\n');
  assert.equal(data[0].end, '24:00');
  assert.equal(data[0].room, 'Küche');
});

test('Ungültige Daten, Zeiten, Räume und Status werden zurückgewiesen', () => {
  for (const row of [
    '2026-02-30;10:00;12:00;Küche;Belegt',
    '2026-12-01;24:00;24:00;Küche;Belegt',
    '2026-12-01;15:00;12:00;Küche;Belegt',
    '2026-12-01;10:00;25:00;Küche;Belegt',
    '2026-12-01;10:00;12:00;Unbekannt;Belegt',
    '2026-12-01;10:00;12:00;Küche;Frei',
    '2026-12-01;10:00;12:00;Küche;constructor',
    '2026-12-01;10:00;12:00;Küche;Belegt;Zusatzspalte'
  ]) assert.throws(() => parseBookings(csv(row)));
  assert.throws(() => parseBookings('Datum,Von,Bis,Raum,Status'));
});

test('Überschneidungen im selben Raum werden erkannt; angrenzende Zeiten und andere Räume sind erlaubt', () => {
  const first = '2026-12-01;10:00;12:00;Küche;Belegt';
  assert.throws(() => parseBookings(csv(first, '2026-12-01;11:00;13:00;Küche;Vorgemerkt')), /Überschneidende/);
  assert.equal(parseBookings(csv(first, '2026-12-01;12:00;13:00;Küche;Belegt', '2026-12-01;10:00;12:00;Großer Saal;Belegt')).length, 3);
});

test('Leerer Kalender ist erlaubt, fehlende Kopfzeile ist ein Fehler', () => {
  assert.deepEqual(parseBookings(csv()), []);
  assert.throws(() => parseBookings(''));
});

test('Raum-Markdown löst Bilder relativ zur Markdown-Datei auf und maskiert HTML', () => {
  const html = renderRoomMarkdown('### Raum\n\n**Hinweis** <script>evil()</script>\n\n![Beispiel](../bilder/test.jpg)\n\n- Bühne', 'http://localhost:8000/pfarrheim/raeume/saal.md');
  assert.match(html, /<strong>Hinweis<\/strong>/);
  assert.match(html, /&lt;script&gt;/);
  assert.match(html, /http:\/\/localhost:8000\/pfarrheim\/bilder\/test.jpg/);
  assert.match(html, /<li>Bühne<\/li>/);
  for (const path of ['https://example.com/test.jpg', 'javascript:evil', '../../test.jpg']) {
    assert.throws(() => renderRoomMarkdown(`![x](${path})`, 'http://localhost:8000/pfarrheim/raeume/saal.md'));
  }
});
