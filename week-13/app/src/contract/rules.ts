/**
 * Availability calculation (README §3.3, rules 2-6). Deterministic and pure: it never changes
 * `bookings`. Validation (rule 1) happens before, in validation.ts.
 */
import { BOOKINGS, MAX_DURATION_MINUTES, ROOM_LABEL, type Booking, type ReasonCode } from './data';
import { validateRequest, type RawRequest, type ValidRequest } from './validation';

export type CheckResult = {
  isAvailable: boolean;
  reasonCode: ReasonCode;
  message: string;
};

export function formatTime(minutes: number): string {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
}

function unavailable(reasonCode: ReasonCode, message: string): CheckResult {
  return { isAvailable: false, reasonCode, message };
}

/** Rules 2-6, in this order, for a request that already passed validation. */
export function checkAvailability(
  request: ValidRequest,
  bookings: readonly Booking[] = BOOKINGS
): CheckResult {
  const { start, end, now, durationMinutes, roomBlocked } = request;

  if (start <= now) return unavailable('past_time', 'Choose a start time later than now.');
  if (durationMinutes > MAX_DURATION_MINUTES) {
    return unavailable(
      'too_long',
      `${durationMinutes} minutes is too long: a booking can last at most ${MAX_DURATION_MINUTES} minutes. ` +
        `Choose ${MAX_DURATION_MINUTES} minutes or less, or split the booking.`
    );
  }
  if (roomBlocked) return unavailable('room_blocked', `${ROOM_LABEL} is blocked.`);

  const clash = bookings.find((b) => start < b.end && end > b.start);
  if (clash) {
    return unavailable(
      'overlap',
      `Overlaps the booking ${formatTime(clash.start)}-${formatTime(clash.end)}.`
    );
  }

  return {
    isAvailable: true,
    reasonCode: 'available',
    message: `${ROOM_LABEL} is available ${formatTime(start)}-${formatTime(end)}.`,
  };
}

/** The whole contract: rule 1 (validation), then rules 2-6. */
export function checkRequest(raw: RawRequest, bookings: readonly Booking[] = BOOKINGS): CheckResult {
  const validation = validateRequest(raw);
  if (!validation.ok) return unavailable('invalid_time', validation.message);
  return checkAvailability(validation.request, bookings);
}
