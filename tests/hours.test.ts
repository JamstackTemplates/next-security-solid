import assert from 'node:assert/strict';
import { test } from 'node:test';
import { DAYS, openingLabel, parseOpeningHours, validateHours, type OpeningHours } from '../lib/hours.ts';

const hours: OpeningHours[] = DAYS.map(day => (day === 'Monday' ? { day } : { day, opens: '09:00', closes: '17:00' }));
const at = (date: string, zone = 'America/New_York') => openingLabel(hours, zone, new Date(date));

test('opening inclusive, closing exclusive; business zone wins over visitor zone', () => {
  assert.equal(at('2026-11-17T13:59:00Z'), 'Closed · opens today at 09:00');
  assert.equal(at('2026-11-17T14:00:00Z'), 'Open now · until 17:00');
  assert.equal(at('2026-11-17T22:00:00Z'), 'Closed · opens Wednesday at 09:00');
  assert.equal(at('2026-11-17T14:00:00Z', 'Asia/Tokyo'), 'Closed · opens Wednesday at 09:00');
});

test('closed weekdays and week wrap find the next service', () => {
  assert.equal(at('2026-11-16T18:00:00Z'), 'Closed · opens Tuesday at 09:00');
  assert.equal(at('2026-11-15T23:00:00Z'), 'Closed · opens Tuesday at 09:00');
  assert.equal(openingLabel(DAYS.map(day => ({ day })), 'UTC'), 'Closed · see opening hours');
});

test('missing/invalid zones stay neutral and DST changes preserve local service times', () => {
  assert.equal(at('2026-11-17T14:00:00Z', ''), 'See opening hours');
  assert.equal(at('2026-11-17T14:00:00Z', 'Mars/Base'), 'See opening hours');
  assert.equal(at('2026-03-08T12:59:00Z'), 'Closed · opens today at 09:00');
  assert.equal(at('2026-03-08T13:00:00Z'), 'Open now · until 17:00');
  assert.equal(at('2026-11-01T13:59:00Z'), 'Closed · opens today at 09:00');
  assert.equal(at('2026-11-01T14:00:00Z'), 'Open now · until 17:00');
});

test('showroom schedule boundaries and US Eastern DST transitions', () => {
  const schedule = parseOpeningHours('Mo 08:00–18:00; Tu 08:00–18:00; Sa 09:00–14:00');
  const showroomAt = (iso: string) => openingLabel(schedule, 'America/New_York', new Date(iso));
  // Standard time (EST = UTC-5): Monday 07:59, 08:00, 17:59, 18:00
  assert.equal(showroomAt('2026-11-16T12:59:00Z'), 'Closed · opens today at 08:00');
  assert.equal(showroomAt('2026-11-16T13:00:00Z'), 'Open now · until 18:00');
  assert.equal(showroomAt('2026-11-16T22:59:00Z'), 'Open now · until 18:00');
  assert.equal(showroomAt('2026-11-16T23:00:00Z'), 'Closed · opens Tuesday at 08:00');
  // Saturday 09:00 open, 14:00 closed; Sunday closed
  assert.equal(showroomAt('2026-11-21T14:00:00Z'), 'Open now · until 14:00');
  assert.equal(showroomAt('2026-11-21T19:00:00Z'), 'Closed · opens Monday at 08:00');
  assert.equal(showroomAt('2026-11-22T15:00:00Z'), 'Closed · opens Monday at 08:00');
  // Spring-forward DST (2026-03-08 -> Monday 2026-03-09 in EDT = UTC-4)
  assert.equal(showroomAt('2026-03-09T11:59:00Z'), 'Closed · opens today at 08:00');
  assert.equal(showroomAt('2026-03-09T12:00:00Z'), 'Open now · until 18:00');
  // Fall-back DST (2026-11-01 -> Monday 2026-11-02 in EST = UTC-5)
  assert.equal(showroomAt('2026-11-02T12:59:00Z'), 'Closed · opens today at 08:00');
  assert.equal(showroomAt('2026-11-02T13:00:00Z'), 'Open now · until 18:00');
});

test('invalid/incomplete/overnight intervals name the weekday to fix', () => {
  assert.doesNotThrow(() => validateHours(hours));
  for (const opens of ['24:00', '9:00', '18:00']) {
    assert.throws(() => validateHours(hours.map(x => (x.day === 'Tuesday' ? { ...x, opens } : x))), /Tuesday/);
  }
  assert.throws(() => validateHours(hours.slice(1)), /Monday/);
  assert.throws(() => validateHours(hours.map(x => (x.day === 'Tuesday' ? { ...x, closes: undefined } : x))), /Tuesday/);
});

test('editable schedules can be blank or skip any day', () => {
  assert.deepEqual(parseOpeningHours(''), []);
  const schedule = parseOpeningHours('We 10:30–15:00; Su 11:00–13:30');
  assert.deepEqual(schedule[0], { day: 'Monday' });
  assert.deepEqual(schedule[2], { day: 'Wednesday', opens: '10:30', closes: '15:00' });
  assert.deepEqual(schedule[6], { day: 'Sunday', opens: '11:00', closes: '13:30' });
  assert.throws(() => parseOpeningHours('Su 11:00–13:30; Su 12:00–14:00'), /repeat Sunday/);
});
