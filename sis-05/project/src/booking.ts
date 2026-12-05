import { minutesToTime } from './lib/availability';

export type BookingInterval = {
  start: number;
  end: number;
  title?: string;
};

export type BookingRequest = {
  start: number;
  end: number;
  now: number;
  blocked: boolean;
  bookings: BookingInterval[];
};

/**
 * The six deterministic reason codes (Week 11, README §3.1).
 * The order of the codes is the order of the rules in getBookingFindings:
 * AC1 (time) -> AC1 (past) -> AC2 (duration) -> AC3 (blocked) -> AC4 (overlap).
 */
export const REASON_CODES = [
  'invalid_time',
  'past_time',
  'too_long',
  'room_blocked',
  'overlap',
  'available',
] as const;

export type ReasonCode = (typeof REASON_CODES)[number];

/** One broken rule: the reason code it maps to and the text shown to the user. */
export type BookingFinding = {
  code: Exclude<ReasonCode, 'available'>;
  message: string;
};

/**
 * R1 (SIS 05): the single list of booking rules.
 * The order of the findings is the priority of the reason codes:
 * invalid_time -> past_time -> too_long -> room_blocked -> overlap.
 * An empty list means the request is available.
 */
export function getBookingFindings({
  start,
  end,
  now,
  blocked,
  bookings,
}: BookingRequest): BookingFinding[] {
  const findings: BookingFinding[] = [];

  if (![start, end, now].every(Number.isFinite)) {
    findings.push({ code: 'invalid_time', message: 'Time values must be finite.' });
  }
  if (start < 0 || end > 1440) {
    findings.push({ code: 'invalid_time', message: 'Times must be within 00:00–24:00.' });
  }
  if (start >= end) {
    findings.push({ code: 'invalid_time', message: 'Start time must be earlier than end time.' });
  }
  if (start <= now) {
    findings.push({ code: 'past_time', message: 'Start time must be after the current time.' });
  }

  const validInterval =
    Number.isFinite(start) && Number.isFinite(end) && start >= 0 && end <= 1440 && start < end;

  if (validInterval && end - start > 120) {
    findings.push({
      code: 'too_long',
      message: `Booking duration is ${end - start} min — maximum allowed is 120 min.`,
    });
  }

  if (blocked) {
    findings.push({
      code: 'room_blocked',
      message: 'This room is currently blocked and cannot be booked.',
    });
  }

  if (validInterval && end - start <= 120) {
    for (const booking of bookings.filter((b) => b.start < end && start < b.end)) {
      const title = booking.title ? `"${booking.title}"` : 'an existing booking';
      findings.push({
        code: 'overlap',
        message: `Overlaps with ${title} (${minutesToTime(booking.start)}–${minutesToTime(booking.end)}).`,
      });
    }
  }

  return findings;
}

/** The reason code of the first broken rule, or 'available'. */
export function availabilityReason(request: BookingRequest): ReasonCode {
  return getBookingFindings(request)[0]?.code ?? 'available';
}

/** The authoritative decision. The rules live in getBookingFindings. */
export function canBook(request: BookingRequest): boolean {
  return availabilityReason(request) === 'available';
}

export function getBookingReasons(request: BookingRequest): string[] {
  return getBookingFindings(request).map((finding) => finding.message);
}
