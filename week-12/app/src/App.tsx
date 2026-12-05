import { Building2 } from 'lucide-react';
import { AvailabilityChecker } from './contract/AvailabilityChecker';

/** Week 12: the page renders the common-contract checker (README §3). */
function App() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      <header className="bg-gradient-to-r from-slate-800 to-slate-700 text-white">
        <div className="mx-auto flex max-w-5xl items-center gap-3 px-4 py-6 sm:px-6 sm:py-8">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-500/90 shadow-lg">
            <Building2 className="h-6 w-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight sm:text-2xl">Smart Campus Room Availability</h1>
            <p className="text-sm text-slate-300">Is Room A-101 free for your start time and duration?</p>
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-5xl px-4 py-6 sm:px-6 sm:py-10">
        <AvailabilityChecker />
      </main>
      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto max-w-5xl px-4 py-6 text-center text-xs text-slate-400 sm:px-6">
          Fictional sample data for demonstration purposes.
        </div>
      </footer>
    </div>
  );
}

export default App;
