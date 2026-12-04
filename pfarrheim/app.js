import { ROOMS, STATUSES, parseBookings, bookingsFor, escapeHtml, renderRoomMarkdown } from './kalender.mjs';

const $ = selector => document.querySelector(selector);
const demoHeader = $('.demo-header');
if (demoHeader) {
  // Sprungziele bleiben auch bei mehrzeiligem Demo-Hinweis sichtbar.
  const updateHeaderHeight = () => document.documentElement.style.setProperty(
    '--sticky-header-height', `${demoHeader.getBoundingClientRect().height}px`
  );
  updateHeaderHeight();
  if ('ResizeObserver' in window) new ResizeObserver(updateHeaderHeight).observe(demoHeader);
  else window.addEventListener('resize', updateHeaderHeight);
}
const menu = $('#mainNav');
const menuButton = $('.menu-toggle');
function closeMenu() {
  menu.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.querySelector('.sr-only').textContent = 'Menü öffnen';
}
menuButton.addEventListener('click', () => {
  const open = menu.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.querySelector('.sr-only').textContent = open ? 'Menü schließen' : 'Menü öffnen';
});
menu.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.classList.contains('open')) { closeMenu(); menuButton.focus(); }
});

const EXAMPLE_MONTH = '2026-12';
const dateFormat = new Intl.DateTimeFormat('de-DE', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
const monthFormat = new Intl.DateTimeFormat('de-DE', { month: 'long', year: 'numeric', timeZone: 'UTC' });
const dateValue = value => new Date(`${value}T12:00:00Z`);
let month = EXAMPLE_MONTH;
let selectedDate = '2026-12-02';
let bookings = [];
let loaded = false;
const roomFilter = $('#roomFilter');

function updateInquiry() {
  const room = roomFilter.value === 'all' ? '[gewünschte Räume]' : roomFilter.value;
  const day = loaded ? dateFormat.format(dateValue(selectedDate)) : '[Wunschdatum]';
  $('#inquiryText').value = `Guten Tag,\n\nich möchte das Pfarrheim am ${day} nutzen.\nGewünschte Räume: ${room}\nZeitraum einschließlich Auf- und Abbau: [von / bis]\nAnlass und ungefähre Personenzahl: [bitte ergänzen]\nBenötigte Küche oder weitere Ausstattung: [bitte ergänzen]\n\nIst die Nutzung möglich? Vielen Dank für Ihre Rückmeldung.`;
  $('#copyStatus').textContent = '';
}

function renderDay() {
  $('#selectedDayTitle').textContent = dateFormat.format(dateValue(selectedDate));
  const rooms = roomFilter.value === 'all' ? ROOMS : [roomFilter.value];
  $('#dayDetails').innerHTML = rooms.map(room => {
    const entries = bookingsFor(bookings, selectedDate, room);
    return `<section class="day-room"><h4>${escapeHtml(room)}</h4>${entries.length ? entries.map(entry => `<p class="booking"><span class="status-tag ${STATUSES[entry.status]}">${entry.status}</span><span>${entry.start}–${entry.end} Uhr</span></p>`).join('') : '<p class="unbooked"><i class="dot dot-free"></i>Keine Belegung eingetragen</p>'}</section>`;
  }).join('');
  updateInquiry();
}

function renderCalendar() {
  const first = dateValue(`${month}-01`);
  const year = first.getUTCFullYear();
  const monthIndex = first.getUTCMonth();
  const dayCount = new Date(Date.UTC(year, monthIndex + 1, 0)).getUTCDate();
  const offset = (first.getUTCDay() + 6) % 7;
  $('#monthTitle').textContent = monthFormat.format(first);
  $('#previousMonth').disabled = month <= '1900-01';
  $('#nextMonth').disabled = month >= '2100-12';
  let markup = '';
  for (let cell = 0; cell < Math.ceil((dayCount + offset) / 7) * 7; cell++) {
    if (cell % 7 === 0) markup += '<tr>';
    const day = cell - offset + 1;
    if (day < 1 || day > dayCount) markup += '<td class="empty-day"></td>';
    else {
      const date = `${month}-${String(day).padStart(2, '0')}`;
      const entries = bookingsFor(bookings, date, roomFilter.value);
      const statuses = [...new Set(entries.map(item => item.status))];
      const label = entries.length ? `${entries.length} ${entries.length === 1 ? 'Eintrag' : 'Einträge'}: ${statuses.join(', ')}` : 'Keine Belegung eingetragen';
      const markers = statuses.length ? statuses.map(status => `<i class="dot dot-${STATUSES[status]}"></i>`).join('') : '<i class="dot dot-free"></i>';
      markup += `<td><button type="button" class="calendar-day${date === selectedDate ? ' selected' : ''}${entries.length ? ' has-bookings' : ''}" data-date="${date}" aria-pressed="${date === selectedDate}" aria-label="${dateFormat.format(dateValue(date))}: ${label}"><span class="day-number">${day}</span><span class="day-markers" aria-hidden="true">${markers}</span><span class="day-count" aria-hidden="true">${entries.length ? `${entries.length} ${entries.length === 1 ? 'Eintrag' : 'Einträge'}` : '–'}</span></button></td>`;
    }
    if (cell % 7 === 6) markup += '</tr>';
  }
  $('#calendarDays').innerHTML = markup;
  renderDay();
}

$('#calendarDays').addEventListener('click', event => {
  const button = event.target.closest('[data-date]');
  if (!button) return;
  selectedDate = button.dataset.date;
  renderCalendar();
  $(`[data-date="${selectedDate}"]`).focus({ preventScroll: true });
});
$('#calendarDays').addEventListener('keydown', event => {
  const button = event.target.closest('[data-date]');
  const offset = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 }[event.key];
  if (!button || !offset) return;
  event.preventDefault();
  const next = dateValue(button.dataset.date);
  next.setUTCDate(next.getUTCDate() + offset);
  const value = next.toISOString().slice(0, 10);
  if (value < '1900-01-01' || value > '2100-12-31') return;
  selectedDate = value;
  month = value.slice(0, 7);
  renderCalendar();
  $(`[data-date="${value}"]`).focus({ preventScroll: true });
});
function moveMonth(offset) {
  const next = dateValue(`${month}-01`);
  next.setUTCMonth(next.getUTCMonth() + offset);
  month = next.toISOString().slice(0, 7);
  selectedDate = `${month}-01`;
  renderCalendar();
}
$('#previousMonth').addEventListener('click', () => moveMonth(-1));
$('#nextMonth').addEventListener('click', () => moveMonth(1));
$('#exampleMonth').addEventListener('click', () => {
  month = EXAMPLE_MONTH;
  selectedDate = '2026-12-02';
  renderCalendar();
});
roomFilter.addEventListener('change', renderCalendar);
document.querySelectorAll('[data-room]').forEach(link => link.addEventListener('click', () => {
  roomFilter.value = link.dataset.room;
  if (loaded) renderCalendar();
}));
$('#prepareInquiry').addEventListener('click', updateInquiry);
$('#copyInquiry').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText($('#inquiryText').value);
    $('#copyStatus').textContent = 'Kopiert. Sie können den Text in Ihre E-Mail einfügen und ergänzen.';
  } catch {
    $('#inquiryText').focus();
    $('#inquiryText').select();
    $('#copyStatus').textContent = 'Bitte den markierten Text mit Strg+C beziehungsweise ⌘C kopieren.';
  }
});
updateInquiry();

async function loadCalendar() {
  try {
    const response = await fetch('belegung.csv', { cache: 'no-store' });
    if (!response.ok) throw new Error('CSV konnte nicht geladen werden.');
    bookings = parseBookings(await response.text());
    loaded = true;
    renderCalendar();
    $('#calendarStatus').hidden = true;
    $('#calendarContent').hidden = false;
  } catch (error) {
    $('#calendarStatus').classList.add('calendar-error');
    $('#calendarStatus').textContent = 'Die Belegung ist derzeit nicht verfügbar. Daraus lässt sich keine Verfügbarkeit ableiten. Bitte die CSV-Datei prüfen und die Seite neu laden.';
    console.error('Belegungskalender:', error);
  }
}
loadCalendar();

document.querySelectorAll('[data-markdown]').forEach(details => {
  let loading = false;
  let done = false;
  details.addEventListener('toggle', async () => {
    if (!details.open || done || loading) return;
    loading = true;
    const content = details.querySelector('.markdown-content');
    try {
      const url = new URL(details.dataset.markdown, window.location.href);
      const response = await fetch(url);
      if (!response.ok) throw new Error('Raumbeschreibung nicht verfügbar.');
      content.innerHTML = renderRoomMarkdown(await response.text(), url);
      done = true;
    } catch {
      content.replaceChildren();
      const notice = document.createElement('p');
      notice.textContent = 'Die ausführliche Beschreibung konnte nicht geladen werden. Bitte schließen und erneut öffnen.';
      content.append(notice);
    } finally { loading = false; }
  });
});
