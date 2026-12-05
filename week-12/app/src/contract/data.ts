/**
 * Week 12 common contract (README §3.1): fixed, fictional data.
 * The bookings are frozen so that no check can change them (SC5, T8).
 */
export const ROOM_LABEL = 'Room A-101';

export type Booking = Readonly<{ id: string; start: number; end: number }>;

/** Minutes from midnight. B1 10:00-11:00, B2 14:00-15:00, the same day as the request. */
export const BOOKINGS: readonly Booking[] = Object.freeze([
  Object.freeze({ id: 'B1', start: 600, end: 660 }),
  Object.freeze({ id: 'B2', start: 840, end: 900 }),
]);

/** The six reason codes, spelled exactly as in README §3.3. */
export const REASON_CODES = [
  'invalid_time',
  'past_time',
  'too_long',
  'room_blocked',
  'overlap',
  'available',
] as const;

export type ReasonCode = (typeof REASON_CODES)[number];

export const MAX_DURATION_MINUTES = 120;
export const END_OF_DAY = 1440;
export const DEFAULT_NOW = '09:00';
