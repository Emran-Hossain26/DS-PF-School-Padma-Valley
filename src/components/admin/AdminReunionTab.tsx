import React, { useState, useMemo } from 'react';
import { Trash2, Search, Eye, X, Users } from 'lucide-react';
import { useSchoolStore } from '../../store/useSchoolStore';
import { ReunionRsvp, ReunionRsvpStatus } from '../../types/school';
import { formatDisplayDate } from '../../utils/formatDate';

const STATUS_OPTIONS: ReunionRsvpStatus[] = ['Confirmed', 'Pending', 'Cancelled'];

const STATUS_STYLES: Record<ReunionRsvpStatus, string> = {
  Confirmed: 'bg-emerald-100 dark:bg-emerald-950 text-[#065F46] dark:text-emerald-300',
  Pending: 'bg-amber-100 dark:bg-amber-950 text-[#92400E] dark:text-amber-300',
  Cancelled: 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400',
};

export const AdminReunionTab: React.FC = () => {
  const { data, updateRsvpStatus, deleteRsvp } = useSchoolStore();
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState<ReunionRsvp | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return data.reunionRsvps.filter(
      (r) =>
        !q ||
        r.fullName.toLowerCase().includes(q) ||
        r.batchYear.includes(q) ||
        r.ticketCode.toLowerCase().includes(q) ||
        r.city.toLowerCase().includes(q)
    );
  }, [data.reunionRsvps, query]);

  const totalAttendees = data.reunionRsvps.reduce(
    (sum, r) => (r.status !== 'Cancelled' ? sum + r.guests : sum),
    0
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-2xl font-bold text-[#0F2A4A] dark:text-white">
            Alumni Reunion RSVPs
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-0.5 tabular-nums">
            {data.reunionRsvps.length} registrations · {totalAttendees} total seats reserved
          </p>
        </div>

        <div className="relative">
          <Search
            className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search name, batch, ticket..."
            className="w-full sm:w-64 pl-9 pr-3 py-2 text-sm bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#10B981]"
          />
        </div>
      </div>

      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/70 text-xs font-semibold text-slate-600 dark:text-slate-300">
                <th className="py-3 px-4 whitespace-nowrap">Ticket</th>
                <th className="py-3 px-4 whitespace-nowrap">Alumnus</th>
                <th className="py-3 px-4 whitespace-nowrap">Batch</th>
                <th className="py-3 px-4 whitespace-nowrap">Guests / Size</th>
                <th className="py-3 px-4 whitespace-nowrap">City & Phone</th>
                <th className="py-3 px-4 whitespace-nowrap">Status</th>
                <th className="py-3 px-4 text-right whitespace-nowrap">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800 text-sm">
              {filtered.map((r) => (
                <tr key={r.id} className="hover:bg-slate-50/80 dark:hover:bg-slate-800/40 transition-colors">
                  <td className="py-3.5 px-4 font-mono text-xs text-slate-600 dark:text-slate-400 tabular-nums whitespace-nowrap">
                    {r.ticketCode}
                  </td>
                  <td className="py-3.5 px-4 whitespace-nowrap">
                    <p className="font-semibold text-[#0F2A4A] dark:text-white">{r.fullName}</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">{r.profession}</p>
                  </td>
                  <td className="py-3.5 px-4 font-semibold text-slate-700 dark:text-slate-300 tabular-nums whitespace-nowrap">
                    {r.batchYear}
                  </td>
                  <td className="py-3.5 px-4 text-slate-600 dark:text-slate-300 tabular-nums whitespace-nowrap">
                    {r.guests} · {r.tshirtSize}
                  </td>
                  <td className="py-3.5 px-4 whitespace-nowrap">
                    <p className="text-slate-700 dark:text-slate-300">{r.city}</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                      {r.phone}
                    </p>
                  </td>
                  <td className="py-3.5 px-4 whitespace-nowrap">
                    <select
                      value={r.status}
                      onChange={(e) =>
                        updateRsvpStatus(r.id, e.target.value as ReunionRsvpStatus)
                      }
                      aria-label={`Status for ${r.fullName}`}
                      className={`text-xs font-semibold px-2.5 py-1 rounded-md border-0 cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#10B981] ${
                        STATUS_STYLES[r.status]
                      }`}
                    >
                      {STATUS_OPTIONS.map((status) => (
                        <option
                          key={status}
                          value={status}
                          className="bg-white dark:bg-slate-900 text-slate-800 dark:text-white"
                        >
                          {status}
                        </option>
                      ))}
                    </select>
                  </td>
                  <td className="py-3.5 px-4 text-right whitespace-nowrap">
                    <div className="inline-flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => setSelected(r)}
                        className="p-2 text-slate-500 hover:text-[#0F2A4A] dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors"
                        aria-label={`View RSVP for ${r.fullName}`}
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteRsvp(r.id)}
                        className="p-2 text-slate-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/50 rounded-lg transition-colors"
                        aria-label={`Delete RSVP for ${r.fullName}`}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={7} className="py-12 text-center text-sm text-slate-500">
                    <Users className="w-7 h-7 mx-auto mb-2 text-slate-300 dark:text-slate-600" />
                    No matching reunion RSVPs found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {selected && (
        <div
          className="fixed inset-0 z-[70] bg-[#091A2E]/70 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in"
          onClick={() => setSelected(null)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="bg-white dark:bg-slate-900 rounded-2xl max-w-lg w-full shadow-2xl border border-slate-200 dark:border-slate-700 animate-modal-rise"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
              <div>
                <p className="font-mono text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                  {selected.ticketCode}
                </p>
                <h3 className="font-display text-xl font-bold text-[#0F2A4A] dark:text-white">
                  {selected.fullName}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="p-2 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
                aria-label="Close RSVP details"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <dl className="p-6 divide-y divide-slate-100 dark:divide-slate-800 text-sm">
              <div className="py-2.5 flex justify-between gap-4">
                <dt className="text-slate-500 dark:text-slate-400">Batch Year</dt>
                <dd className="font-semibold text-[#0F2A4A] dark:text-white tabular-nums">
                  {selected.batchYear}
                </dd>
              </div>
              <div className="py-2.5 flex justify-between gap-4">
                <dt className="text-slate-500 dark:text-slate-400">Profession</dt>
                <dd className="font-medium text-slate-800 dark:text-slate-200">
                  {selected.profession}
                </dd>
              </div>
              <div className="py-2.5 flex justify-between gap-4">
                <dt className="text-slate-500 dark:text-slate-400">Guests & T-Shirt</dt>
                <dd className="font-medium text-slate-800 dark:text-slate-200 tabular-nums">
                  {selected.guests} seat(s) · Size {selected.tshirtSize}
                </dd>
              </div>
              <div className="py-2.5 flex justify-between gap-4">
                <dt className="text-slate-500 dark:text-slate-400">Registered</dt>
                <dd className="font-medium text-slate-800 dark:text-slate-200 tabular-nums">
                  {formatDisplayDate(selected.registeredAt)}
                </dd>
              </div>
              <div className="py-2.5 flex justify-between gap-4">
                <dt className="text-slate-500 dark:text-slate-400">Phone</dt>
                <dd className="font-medium text-slate-800 dark:text-slate-200 tabular-nums">
                  {selected.phone}
                </dd>
              </div>
              <div className="py-2.5">
                <dt className="text-slate-500 dark:text-slate-400 mb-1">Memory / Note</dt>
                <dd className="text-slate-700 dark:text-slate-300 leading-relaxed">
                  {selected.message || 'No note added.'}
                </dd>
              </div>
            </dl>
          </div>
        </div>
      )}
    </div>
  );
};
