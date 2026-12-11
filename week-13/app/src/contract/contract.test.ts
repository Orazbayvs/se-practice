import { describe, expect, test } from 'vitest';
import { BOOKINGS, REASON_CODES } from './data';
import { checkRequest } from './rules';
import { parseDuration, validateRequest } from './validation';

// README §3.1: now 09:00, B1 10:00-11:00, B2 14:00-15:00, not blocked unless the case says so.
const req = (start: string, durationMinutes: string | number, roomBlocked = false) => ({
  start,
  durationMinutes,
  now: '09:00',
  roomBlocked,
});

describe('README §3.5: the eight cases', () => {
  test('T1 valid free interval: 11:30, 60 min -> available', () => {
    expect(checkRequest(req('11:30', 60))).toMatchObject({ isAvailable: true, reasonCode: 'available' });
  });
  test('T2 overlap: 10:30, 60 min -> overlap', () => {
    expect(checkRequest(req('10:30', 60))).toMatchObject({ isAvailable: false, reasonCode: 'overlap' });
  });
  test('T3 blocked room: 11:30, 60 min, blocked -> room_blocked', () => {
    expect(checkRequest(req('11:30', 60, true))).toMatchObject({ isAvailable: false, reasonCode: 'room_blocked' });
  });
  test('T4 duration 0 -> invalid_time', () => {
    expect(checkRequest(req('11:30', 0))).toMatchObject({ isAvailable: false, reasonCode: 'invalid_time' });
  });
  test('T5 duration 121 -> too_long', () => {
    expect(checkRequest(req('11:30', 121))).toMatchObject({ isAvailable: false, reasonCode: 'too_long' });
  });
  test('T6 past start: 08:00, 30 min -> past_time', () => {
    expect(checkRequest(req('08:00', 30))).toMatchObject({ isAvailable: false, reasonCode: 'past_time' });
  });
  test('T7 adjacent: 13:00, 60 min ends when B2 starts -> available', () => {
    expect(checkRequest(req('13:00', 60))).toMatchObject({ isAvailable: true, reasonCode: 'available' });
  });
  test('T8 bookings unchanged after T1-T7', () => {
    const before = JSON.stringify(BOOKINGS);
    for (const r of [req('11:30', 60), req('10:30', 60), req('11:30', 60, true), req('11:30', 0),
      req('11:30', 121), req('08:00', 30), req('13:00', 60)]) checkRequest(r);
    expect(JSON.stringify(BOOKINGS)).toBe(before);
    expect(BOOKINGS.map((b) => b.id)).toEqual(['B1', 'B2']);
    expect(Object.isFrozen(BOOKINGS) && BOOKINGS.every(Object.isFrozen)).toBe(true);
  });
});

describe('rule order and boundaries (README §3.3)', () => {
  test('a past start in a blocked room is past_time (rule 2 before rule 4)', () => {
    expect(checkRequest(req('08:00', 30, true)).reasonCode).toBe('past_time');
  });
  test('121 minutes that would also overlap is too_long (rule 3 before rule 5)', () => {
    expect(checkRequest(req('09:30', 121)).reasonCode).toBe('too_long');
  });
  test('exactly 120 minutes in a free slot is available', () => {
    expect(checkRequest(req('11:00', 120)).reasonCode).toBe('available');
  });
  test('starting when B1 ends (11:00) does not overlap', () => {
    expect(checkRequest(req('11:00', 60)).reasonCode).toBe('available');
  });
  test('a start equal to now is past_time', () => {
    expect(checkRequest(req('09:00', 30)).reasonCode).toBe('past_time');
  });
  test('ending after 24:00 is invalid_time (rule 1)', () => {
    expect(checkRequest(req('23:30', 60)).reasonCode).toBe('invalid_time');
  });
  test('the overlap message names the booking', () => {
    expect(checkRequest(req('14:30', 30)).message).toBe('Overlaps the booking 14:00-15:00.');
  });
});

describe('validation and hostile input (SC6)', () => {
  test.each(['', 'abc', '-5', '1.5', '<img src=x onerror=alert(1)>'])('duration %j -> invalid_time', (d) => {
    const r = checkRequest(req('11:30', d));
    expect(r.reasonCode).toBe('invalid_time');
    expect(r.message).toBe('Enter a duration from 1 to 120 minutes.');
  });
  test('an empty or malformed start -> invalid_time', () => {
    expect(checkRequest(req('', 60)).reasonCode).toBe('invalid_time');
    expect(checkRequest(req('25:00', 60)).reasonCode).toBe('invalid_time');
  });
  test('parseDuration accepts only whole numbers', () => {
    expect(parseDuration('60')).toBe(60);
    expect(parseDuration(60.5)).toBeNull();
    expect(validateRequest(req('11:30', '60')).ok).toBe(true);
  });
  test('every result uses one of the six reason codes', () => {
    for (const r of [req('11:30', 60), req('', 'x'), req('08:00', 30), req('11:30', 121), req('11:30', 60, true), req('10:30', 60)]) {
      expect(REASON_CODES).toContain(checkRequest(r).reasonCode);
    }
  });
});

describe('Week 13 regression: the 121-minute message', () => {
  test('C3: 121 minutes is too_long and says the limit', () => {
    const result = checkRequest(req('11:30', 121));
    expect(result).toMatchObject({ isAvailable: false, reasonCode: 'too_long' });
    expect(result.message).toContain('120');
    expect(result.message).toContain('121 minutes');
    expect(result.message).toMatch(/120 minutes or less/);
  });
  test('C2: 120 minutes is still available (the limit itself)', () => {
    expect(checkRequest(req('11:30', 120))).toMatchObject({ isAvailable: true, reasonCode: 'available' });
  });
});
