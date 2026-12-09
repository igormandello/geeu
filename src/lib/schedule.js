/** RFC 4180 CSV: quoted fields, "" escapes, newlines inside quotes, CRLF or LF. */
export function parseCsv(text) {
  const rows = [];
  let row = [];
  let field = '';
  let quoted = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) {
      if (c !== '"') field += c;
      else if (text[i + 1] === '"') field += text[i++];
      else quoted = false;
    } else if (c === '"') quoted = true;
    else if (c === ',') {
      row.push(field);
      field = '';
    } else if (c === '\n' || c === '\r') {
      if (c === '\r' && text[i + 1] === '\n') i++;
      row.push(field);
      rows.push(row);
      row = [];
      field = '';
    } else field += c;
  }
  if (field || row.length) rows.push([...row, field]);
  return rows;
}

/** Google Sheets share link -> public CSV export URL (CORS-enabled). */
export function csvUrl(shareUrl) {
  const id = /\/d\/([\w-]+)/.exec(shareUrl)?.[1];
  if (!id) throw new Error(`Not a Google Sheets link: ${shareUrl}`);
  const gid = /[#&?]gid=(\d+)/.exec(shareUrl)?.[1];
  return `https://docs.google.com/spreadsheets/d/${id}/export?format=csv${gid ? `&gid=${gid}` : ''}`;
}

const SLOT = /^\d{1,2}(h|:\d{2})/;
const WEEKDAYS = ['DOM', 'SEG', 'TER', 'QUA', 'QUI', 'SEX', 'SAB'];
const clean = (s = '') => s.replace(/\s+/g, ' ').trim();

function weekdayOf(label) {
  const i = WEEKDAYS.indexOf(label.normalize('NFD').replace(/\p{M}/gu, '').toUpperCase().slice(0, 3));
  return i < 0 ? null : i;
}

/**
 * Sheet layout: a header row of time slots, the day label in the column just left of the
 * first slot, and names in the slot columns on the label row and the rows below it.
 */
export function parseSchedule(text) {
  const rows = parseCsv(text);
  const h = rows.findIndex((r) => r.filter((c) => SLOT.test(c.trim())).length >= 2);
  if (h < 0) throw new Error('Schedule header row (time slots) not found');
  const header = rows[h];
  const first = header.findIndex((c) => SLOT.test(c.trim()));
  const cols = header.map((c, i) => i).filter((i) => i >= first && header[i].trim());
  const slots = cols.map((i) => clean(header[i]));

  const days = [];
  let day;
  // Blank rows need no special case: they have no label and no names.
  for (const row of rows.slice(h + 1)) {
    const label = clean(row[first - 1]);
    if (label) days.push((day = { label, weekday: weekdayOf(label), names: slots.map(() => []) }));
    if (!day) continue;
    cols.forEach((col, k) => {
      // shortcut: a cell is one name, split on "/" or "," if the sheet starts packing several names per cell
      const name = clean(row[col]);
      if (name) day.names[k].push(name);
    });
  }

  return {
    slots,
    days: days.map(({ names, ...d }) => ({
      ...d,
      entries: names.flatMap((n, k) => (n.length ? [{ slot: slots[k], names: n }] : [])),
    })),
  };
}
