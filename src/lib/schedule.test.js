import { test } from 'node:test';
import assert from 'node:assert/strict';
import { csvUrl, parseCsv, parseSchedule } from './schedule.js';

// Real export of the board's sheet (blank rows trimmed a bit).
const fixture = `,,,,,,,,,,,,,,
,"MONITORIA
GEEU",7h - 12h,12h - 17h,17:00,17:30,18:00,18:30,19:00,19:30,20:00,20:30,21:00,21:30,22:00
,,,,,,,,,,,,,,
,SEG,,,EXTENSÃO - FEF,,,,,,,,,,
,,,,,,,,,,,,,,
,,,,,,,,,,,,,,
,,,,,,Matheus,,,,,,,,
,,,,,,,,,,,,,,
,TER,,,,,Dandara,,,,,,,,
,,,,,,,,,Kino,,,,,
,,,,,,,,,,,,,,
,QUA,,,,,,,,,Eliabe,,,,
,,,,,,,,,Paloma,,,,,
,,,,,,,,,,,,,,
,,,,,,Matheus,,,,,,,,
,,,,,,,,,,Rafael,,,,
,,,,,,,,,,,,,,
,QUI,,,,,,,,,,,,,
,,,,,,Remy,,,,,,,,
,,,,,,,,,,,,,,
,SEX,,,,Edgar,,,,,,,,,
,,,,,,,,,,Andréia,,,,`;

const day = (label, weekday, ...entries) => ({
  label,
  weekday,
  entries: entries.map(([slot, ...names]) => ({ slot, names })),
});

const expected = [
  day('SEG', 1, ['17:00', 'EXTENSÃO - FEF'], ['18:00', 'Matheus']),
  day('TER', 2, ['18:00', 'Dandara'], ['19:30', 'Kino']),
  day('QUA', 3, ['18:00', 'Matheus'], ['19:30', 'Paloma'], ['20:00', 'Eliabe', 'Rafael']),
  day('QUI', 4, ['18:00', 'Remy']),
  day('SEX', 5, ['17:30', 'Edgar'], ['20:00', 'Andréia']),
];

test('parseSchedule reads the real sheet (LF and CRLF)', () => {
  for (const text of [fixture, fixture.replace(/\n/g, '\r\n')]) {
    const { slots, days } = parseSchedule(text);
    assert.equal(slots[0], '7h - 12h');
    assert.equal(slots.length, 13);
    assert.deepEqual(days, expected);
  }
});

test('parseSchedule throws without a header row', () => {
  assert.throws(() => parseSchedule('a,b\nSEG,Matheus\n'));
});

test('parseCsv handles escaped quotes and quoted newlines', () => {
  assert.deepEqual(parseCsv('"a ""b"" c","x\ny",z\r\n1,,3\n'), [
    ['a "b" c', 'x\ny', 'z'],
    ['1', '', '3'],
  ]);
});

test('csvUrl', () => {
  const base = 'https://docs.google.com/spreadsheets/d/abc-_1/';
  assert.equal(csvUrl(base + 'edit#gid=123'), base + 'export?format=csv&gid=123');
  assert.equal(csvUrl(base + 'edit?usp=sharing'), base + 'export?format=csv');
  assert.throws(() => csvUrl('https://example.com/sheet'));
});
