/**
 * UI display (README §3.2): collects start, durationMinutes, roomBlocked and now, calls
 * checkRequest, and shows isAvailable, reasonCode and message as plain text. No booking rule here.
 */
import { useState } from 'react';
import { CheckCircle2, XCircle } from 'lucide-react';
import { BOOKINGS, DEFAULT_NOW, ROOM_LABEL } from './data';
import { checkRequest, formatTime, type CheckResult } from './rules';

const input =
  'mt-1.5 block w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-800 shadow-sm focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20';

export function AvailabilityChecker() {
  const [start, setStart] = useState('11:30');
  const [durationMinutes, setDurationMinutes] = useState('60');
  const [roomBlocked, setRoomBlocked] = useState(false);
  const [now, setNow] = useState(DEFAULT_NOW);
  const [result, setResult] = useState<CheckResult | null>(null);

  const clear = () => setResult(null);

  return (
    <div className="grid gap-6 lg:grid-cols-5">
      <section className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200 sm:p-8 lg:col-span-3">
        <h2 className="text-lg font-semibold text-slate-900">Check {ROOM_LABEL}</h2>
        <p className="mt-1 text-sm text-slate-500">Enter a start time and a duration in minutes.</p>

        <form
          className="mt-6 space-y-5"
          onSubmit={(e) => {
            e.preventDefault();
            setResult(checkRequest({ start, durationMinutes, now, roomBlocked }));
          }}
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="block text-sm font-medium text-slate-700">
              Start time (<code>start</code>)
              <input id="start" type="time" className={input} value={start}
                onChange={(e) => { setStart(e.target.value); clear(); }} />
            </label>
            <label className="block text-sm font-medium text-slate-700">
              Duration in minutes (<code>durationMinutes</code>)
              <input id="durationMinutes" type="number" step="1" inputMode="numeric" className={input}
                value={durationMinutes}
                onChange={(e) => { setDurationMinutes(e.target.value); clear(); }} />
            </label>
            <label className="block text-sm font-medium text-slate-700">
              Current time (<code>now</code>)
              <input id="now" type="time" className={input} value={now}
                onChange={(e) => { setNow(e.target.value); clear(); }} />
            </label>
            <label className="flex items-center gap-2 self-end pb-2.5 text-sm font-medium text-slate-700">
              <input id="roomBlocked" type="checkbox" className="h-4 w-4" checked={roomBlocked}
                onChange={(e) => { setRoomBlocked(e.target.checked); clear(); }} />
              Room blocked (<code>roomBlocked</code>)
            </label>
          </div>
          <button type="submit"
            className="w-full rounded-lg bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700 sm:w-auto">
            Check availability
          </button>
        </form>

        {result && (
          <div data-testid="result" role="status"
            className={`mt-6 rounded-xl p-4 ring-1 ${result.isAvailable ? 'bg-emerald-50 ring-emerald-200' : 'bg-rose-50 ring-rose-200'}`}>
            <div className="flex items-start gap-3">
              {result.isAvailable
                ? <CheckCircle2 className="h-6 w-6 flex-shrink-0 text-emerald-600" />
                : <XCircle className="h-6 w-6 flex-shrink-0 text-rose-600" />}
              <div className="min-w-0">
                <p className={`text-sm font-bold ${result.isAvailable ? 'text-emerald-800' : 'text-rose-800'}`}>
                  {result.isAvailable ? 'Available' : 'Unavailable'}
                </p>
                <p className="mt-0.5 text-xs text-slate-600">
                  reasonCode: <code data-testid="reason-code">{result.reasonCode}</code>
                </p>
                <p className="mt-1 break-words text-sm text-slate-700" data-testid="message">{result.message}</p>
              </div>
            </div>
          </div>
        )}
      </section>

      <aside className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200 sm:p-6 lg:col-span-2">
        <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-400">Existing bookings</h3>
        <ul className="mt-3 space-y-2" data-testid="bookings">
          {BOOKINGS.map((b) => (
            <li key={b.id} className="flex justify-between rounded-lg bg-slate-50 px-3 py-2 text-sm">
              <span className="font-medium text-slate-700">{b.id}</span>
              <span className="tabular-nums text-slate-500">{formatTime(b.start)}-{formatTime(b.end)}</span>
            </li>
          ))}
        </ul>
        <p className="mt-3 text-xs text-slate-400">Fictional data. A check never changes these bookings.</p>
      </aside>
    </div>
  );
}
