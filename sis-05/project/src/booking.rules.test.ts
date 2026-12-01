import { expect, test } from 'vitest';
import * as booking from './booking';
import type { BookingRequest } from './booking';

// SIS 05, risk R1: the booking rules were written twice (texts and reason code).
// These tests require one rule list that yields both, so the two can no longer drift apart.

const getFindings = (request: BookingRequest) =>
  (booking as Record<string, unknown>).getBookingFindings
    ? (booking as unknown as {
        getBookingFindings: (r: BookingRequest) => { code: string; message: string }[];
      }).getBookingFindings(request)
    : undefined;

test('R1 a past request in a blocked room reports each reason with the code of its rule', () => {
  const request = { start: 600, end: 660, now: 700, blocked: true, bookings: [] };
  expect(getFindings(request)).toEqual([
    { code: 'past_time', message: 'Start time must be after the current time.' },
    { code: 'room_blocked', message: 'This room is currently blocked and cannot be booked.' },
  ]);
});

test('R1 the decision, its reason code and the reason texts come from the same findings', () => {
  const times = [-10, 0, 540, 600, 630, 660, 720, 800, 1380, 1440, 1441, Number.NaN];
  const nows = [0, 540, 660, Number.NaN];
  const bookingSets = [[], [{ start: 600, end: 660, title: 'Lecture' }]];
  let checked = 0;
  for (const start of times)
    for (const end of times)
      for (const now of nows)
        for (const blocked of [false, true])
          for (const bookings of bookingSets) {
            const request = { start, end, now, blocked, bookings };
            const findings = getFindings(request);
            expect(findings).toBeDefined();
            if (!findings) return;
            expect(findings[0]?.code ?? 'available').toBe(booking.availabilityReason(request));
            expect(findings.map((f) => f.message)).toEqual(booking.getBookingReasons(request));
            expect(booking.canBook(request)).toBe(findings.length === 0);
            checked += 1;
          }
  expect(checked).toBe(12 * 12 * 4 * 2 * 2);
});
