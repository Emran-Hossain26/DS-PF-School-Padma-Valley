import React, { useState, useMemo } from 'react';
import { Trash2, Search, Eye, X } from 'lucide-react';
import { useSchoolStore } from '../../store/useSchoolStore';
import { AdmissionInquiry, InquiryStatus } from '../../types/school';
import { formatDisplayDate } from '../../utils/formatDate';

const STATUS_OPTIONS: InquiryStatus[] = ['New', 'Reviewed', 'Contacted', 'Enrolled'];

const STATUS_STYLES: Record<InquiryStatus, string> = {
  New: 'bg-amber-100 text-[#92400E]',
  Reviewed: 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300',
  Contacted: 'bg-sky-100 text-sky-800',
  Enrolled: 'bg-emerald-100 text-[#065F46]',
};

export const AdminInquiriesTab: React.FC = () => {
  const { data, updateInquiryStatus, deleteInquiry } = useSchoolStore();
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState<AdmissionInquiry | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return data.inquiries.filter(
      (inq) =>
        !q ||
        inq.studentName.toLowerCase().includes(q) ||
        inq.guardianName.toLowerCase().includes(q) ||
        inq.desiredClass.toLowerCase().includes(q) ||
        inq.referenceCode.toLowerCase().includes(q)
    );
  }, [data.inquiries, query]);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-2xl font-bold text-[#0F2A4A] dark:text-white">Admission Inquiries</h2>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-0.5">
            Live submissions from the public Online Admission Inquiry Form.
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
            placeholder="Search student or ref..."
            className="w-full sm:w-64 pl-9 pr-3 py-2 text-sm bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#10B981]"
          />
        </div>
      </div>

      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-semibold text-slate-600 dark:text-slate-400">
                <th className="py-3 px-4 whitespace-nowrap">Ref Code</th>
                <th className="py-3 px-4 whitespace-nowrap">Student</th>
                <th className="py-3 px-4 whitespace-nowrap">Class</th>
                <th className="py-3 px-4 whitespace-nowrap">Guardian & Phone</th>
                <th className="py-3 px-4 whitespace-nowrap">Submitted</th>
                <th className="py-3 px-4 whitespace-nowrap">Status</th>
                <th className="py-3 px-4 text-right whitespace-nowrap">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800 text-sm">
              {filtered.map((inq) => (
                <tr key={inq.id} className="hover:bg-slate-50/80 dark:hover:bg-slate-800/50 transition-colors">
                  <td className="py-3.5 px-4 font-mono text-xs text-slate-600 dark:text-slate-400 tabular-nums whitespace-nowrap">
                    {inq.referenceCode}
                  </td>
                  <td className="py-3.5 px-4 font-semibold text-[#0F2A4A] dark:text-white whitespace-nowrap">
                    {inq.studentName}
                  </td>
                  <td className="py-3.5 px-4 text-slate-600 dark:text-slate-400 whitespace-nowrap">
                    {inq.desiredClass}
                    {inq.stream ? ` (${inq.stream})` : ''}
                  </td>
                  <td className="py-3.5 px-4 whitespace-nowrap">
                    <p className="text-slate-800 dark:text-slate-100">{inq.guardianName}</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">{inq.phone}</p>
                  </td>
                  <td className="py-3.5 px-4 text-xs text-slate-500 dark:text-slate-400 tabular-nums whitespace-nowrap">
                    {formatDisplayDate(inq.submittedAt)}
                  </td>
                  <td className="py-3.5 px-4 whitespace-nowrap">
                    <select
                      value={inq.status}
                      onChange={(e) =>
                        updateInquiryStatus(inq.id, e.target.value as InquiryStatus)
                      }
                      aria-label={`Status for ${inq.studentName}`}
                      className={`text-xs font-semibold px-2.5 py-1 rounded-md border-0 cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#10B981] ${
                        STATUS_STYLES[inq.status]
                      }`}
                    >
                      {STATUS_OPTIONS.map((status) => (
                        <option key={status} value={status} className="bg-white text-slate-800 dark:text-slate-100">
                          {status}
                        </option>
                      ))}
                    </select>
                  </td>
                  <td className="py-3.5 px-4 text-right whitespace-nowrap">
                    <div className="inline-flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => setSelected(inq)}
                        className="p-2 text-slate-500 dark:text-slate-400 hover:text-[#0F2A4A] dark:text-white hover:bg-slate-100 dark:bg-slate-800 dark:hover:bg-slate-800 rounded-lg transition-colors"
                        aria-label={`View inquiry for ${inq.studentName}`}
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteInquiry(inq.id)}
                        className="p-2 text-slate-500 dark:text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                        aria-label={`Delete inquiry for ${inq.studentName}`}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={7} className="py-12 text-center text-sm text-slate-500 dark:text-slate-400">
                    No matching admission inquiries found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Inquiry Detail Modal */}
      {selected && (
        <div
          className="fixed inset-0 z-[70] bg-[#091A2E]/60 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in"
          onClick={() => setSelected(null)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="bg-white dark:bg-slate-900 rounded-2xl max-w-lg w-full shadow-2xl animate-modal-rise"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-700 flex items-center justify-between">
              <div>
                <p className="font-mono text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                  {selected.referenceCode}
                </p>
                <h3 className="font-display text-xl font-bold text-[#0F2A4A] dark:text-white">
                  {selected.studentName}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="p-2 rounded-lg text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:bg-slate-800 dark:hover:bg-slate-800"
                aria-label="Close inquiry details"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <dl className="p-6 divide-y divide-slate-100 dark:divide-slate-800 text-sm">
              <div className="py-2.5 flex justify-between gap-4">
                <dt className="text-slate-500 dark:text-slate-400">Desired Class</dt>
                <dd className="font-medium text-[#0F2A4A] dark:text-white">
                  {selected.desiredClass}
                  {selected.stream ? ` · ${selected.stream}` : ''}
                </dd>
              </div>
              <div className="py-2.5 flex justify-between gap-4">
                <dt className="text-slate-500 dark:text-slate-400">Date of Birth</dt>
                <dd className="font-medium text-slate-800 dark:text-slate-100 tabular-nums">
                  {selected.dateOfBirth ? formatDisplayDate(selected.dateOfBirth) : 'Not provided'}
                </dd>
              </div>
              <div className="py-2.5 flex justify-between gap-4">
                <dt className="text-slate-500 dark:text-slate-400">Guardian</dt>
                <dd className="font-medium text-slate-800 dark:text-slate-100">{selected.guardianName}</dd>
              </div>
              <div className="py-2.5 flex justify-between gap-4">
                <dt className="text-slate-500 dark:text-slate-400">Phone</dt>
                <dd className="font-medium text-slate-800 dark:text-slate-100 tabular-nums">{selected.phone}</dd>
              </div>
              <div className="py-2.5 flex justify-between gap-4">
                <dt className="text-slate-500 dark:text-slate-400">Email</dt>
                <dd className="font-medium text-slate-800 dark:text-slate-100">{selected.email || 'Not provided'}</dd>
              </div>
              <div className="py-2.5 flex justify-between gap-4">
                <dt className="text-slate-500 dark:text-slate-400">Previous School</dt>
                <dd className="font-medium text-slate-800 dark:text-slate-100">{selected.previousSchool}</dd>
              </div>
              <div className="py-2.5">
                <dt className="text-slate-500 dark:text-slate-400 mb-1">Parent Notes</dt>
                <dd className="text-slate-700 dark:text-slate-300 leading-relaxed">
                  {selected.message || 'No additional notes.'}
                </dd>
              </div>
            </dl>
          </div>
        </div>
      )}
    </div>
  );
};
