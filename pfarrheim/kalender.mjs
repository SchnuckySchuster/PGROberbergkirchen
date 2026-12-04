export const ROOMS = ['Großer Saal', 'Gewölberaum 1', 'Gewölberaum 2', 'Küche'];
export const STATUSES = { Belegt: 'booked', Vorgemerkt: 'tentative', Gesperrt: 'blocked' };

// Bewusst kleines, festes CSV-Schema: keine Veranstaltungsnamen oder Kontaktdaten.
export function parseBookings(source) {
  const lines = source.replace(/^\uFEFF/, '').replace(/\r/g, '').split('\n').filter(line => line.trim());
  const fields = line => line.split(';').map(value => {
    const trimmed = value.trim();
    if (trimmed.startsWith('"') && trimmed.endsWith('"')) return trimmed.slice(1, -1).replaceAll('""', '"');
    return trimmed;
  });
  if (fields(lines.shift() || '').join(';') !== 'Datum;Von;Bis;Raum;Status') {
    throw new Error('Die Kopfzeile muss Datum;Von;Bis;Raum;Status lauten.');
  }
  const bookings = lines.map((line, index) => {
    const values = fields(line);
    const [date, start, end, room, status] = values;
    const fail = message => { throw new Error(`CSV-Zeile ${index + 2}: ${message}`); };
    if (values.length !== 5) fail('Genau fünf mit Semikolon getrennte Spalten erforderlich.');
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || Number(date.slice(0, 4)) < 1900) fail('Datum im Format JJJJ-MM-TT erforderlich.');
    const parsed = new Date(`${date}T12:00:00Z`);
    if (!Number.isFinite(parsed.getTime()) || parsed.toISOString().slice(0, 10) !== date) fail('Ungültiges Kalenderdatum.');
    if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(start)) fail('Von muss eine Uhrzeit von 00:00 bis 23:59 sein.');
    if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(end) && end !== '24:00') fail('Bis muss eine Uhrzeit von 00:00 bis 24:00 sein.');
    if (end <= start) fail('Bis muss nach Von liegen; mehrtägige Belegungen auf einzelne Tage aufteilen.');
    if (!ROOMS.includes(room)) fail('Unbekannter Raum.');
    if (!Object.hasOwn(STATUSES, status)) fail('Status muss Belegt, Vorgemerkt oder Gesperrt sein.');
    return { date, start, end, room, status };
  }).sort((a, b) => a.date.localeCompare(b.date) || a.start.localeCompare(b.start) || a.room.localeCompare(b.room));
  for (let index = 0; index < bookings.length; index++) {
    const current = bookings[index];
    if (bookings.slice(0, index).some(other => other.date === current.date && other.room === current.room && other.start < current.end && current.start < other.end)) {
      throw new Error(`Überschneidende Belegungen: ${current.room} am ${current.date}.`);
    }
  }
  return bookings;
}

export function bookingsFor(bookings, date, room = 'all') {
  return bookings.filter(item => item.date === date && (room === 'all' || item.room === room));
}

export function escapeHtml(value) {
  return String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;').replaceAll("'", '&#39;');
}

// Unterstützte Markdown-Teilmenge: Überschriften, Absätze, Listen, Fett und lokale Bilder.
export function renderRoomMarkdown(source, sourceUrl) {
  const inline = text => escapeHtml(text).replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  const result = [];
  let paragraph = [];
  let items = [];
  const flush = () => {
    if (paragraph.length) result.push(`<p>${inline(paragraph.join(' '))}</p>`);
    if (items.length) result.push(`<ul>${items.map(item => `<li>${inline(item)}</li>`).join('')}</ul>`);
    paragraph = []; items = [];
  };
  for (const raw of source.replace(/\r/g, '').split('\n')) {
    const line = raw.trim();
    if (!line) { flush(); continue; }
    const heading = line.match(/^#{1,4}\s+(.+)$/);
    const image = line.match(/^!\[([^\]]*)\]\(([^)]+)\)$/);
    if (heading) { flush(); result.push(`<h4>${inline(heading[1])}</h4>`); }
    else if (image) {
      flush();
      const url = new URL(image[2], sourceUrl);
      const base = new URL('../', sourceUrl);
      if (url.origin !== base.origin || !url.pathname.startsWith(`${base.pathname}bilder/`)) throw new Error('Nur lokale Raumbilder aus bilder/ sind erlaubt.');
      result.push(`<figure><a class="photo-link" href="${escapeHtml(url.href)}" target="_blank" rel="noopener" aria-label="${escapeHtml(image[1])} – Bild vergrößern"><img src="${escapeHtml(url.href)}" alt="${escapeHtml(image[1])}" loading="lazy" decoding="async"></a><figcaption>${escapeHtml(image[1])}</figcaption></figure>`);
    } else if (/^- /.test(line)) {
      if (paragraph.length) flush();
      items.push(line.slice(2));
    } else {
      if (items.length) flush();
      paragraph.push(line);
    }
  }
  flush();
  return result.join('\n');
}
