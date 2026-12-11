/**
 * Validation (README §3.3, rule 1): turns the raw form values into numbers, or rejects them
 * with `invalid_time`. No availability rule lives here.
 */
import { END_OF_DAY } from './data';

/** The raw values as the page (or a test) gives them. */
export type RawRequest = {
  start: string; // "HH:MM"
  durationMinutes: string | number;
  now: string; // "HH:MM"
  roomBlocked: boolean;
};

/** A request that passed validation: all times in minutes from midnight. */
export type ValidRequest = {
  start: number;
  end: number;
  durationMinutes: number;
  now: number;
  roomBlocked: boolean;
};

export type Validation =
  | { ok: true; request: ValidRequest }
  | { ok: false; message: string };

const TIME = /^([01]\d|2[0-3]):([0-5]\d)$/;
const WHOLE_NUMBER = /^-?\d+$/;

/** "HH:MM" (00:00-23:59) to minutes from midnight, or null. */
export function parseTime(value: string): number | null {
  const m = TIME.exec(value.trim());
  return m ? Number(m[1]) * 60 + Number(m[2]) : null;
}

/** A whole number of minutes, or null for anything else ("", "abc", "1.5", "<img …>"). */
export function parseDuration(value: string | number): number | null {
  if (typeof value === 'number') return Number.isInteger(value) ? value : null;
  const text = value.trim();
  return WHOLE_NUMBER.test(text) ? Number(text) : null;
}

export function validateRequest(raw: RawRequest): Validation {
  const start = parseTime(raw.start);
  if (start === null) return { ok: false, message: 'Enter a start time as HH:MM.' };

  const now = parseTime(raw.now);
  if (now === null) return { ok: false, message: 'Enter the current time as HH:MM.' };

  const duration = parseDuration(raw.durationMinutes);
  if (duration === null || duration <= 0) {
    return { ok: false, message: 'Enter a duration from 1 to 120 minutes.' };
  }

  const end = start + duration;
  if (end > END_OF_DAY) return { ok: false, message: 'The booking must end by 24:00.' };

  return {
    ok: true,
    request: { start, end, durationMinutes: duration, now, roomBlocked: raw.roomBlocked },
  };
}
