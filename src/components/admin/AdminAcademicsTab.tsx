import React, { useState } from 'react';
import { Plus, Trash2, CalendarClock, Award, Wallet } from 'lucide-react';
import { useSchoolStore } from '../../store/useSchoolStore';
import { RoutineType, ResultStatus } from '../../types/school';

export const AdminAcademicsTab: React.FC = () => {
  const {
    data,
    addRoutine,
    deleteRoutine,
    addFeeRow,
    deleteFeeRow,
    addResult,
    deleteResult,
  } = useSchoolStore();

  const [subTab, setSubTab] = useState<'routines' | 'fees' | 'results'>('routines');

  const [rtnForm, setRtnForm] = useState({
    type: 'Class Routine' as RoutineType,
    title: '',
    titleBn: '',
    className: 'Class 6–10',
    dayOrDate: '',
    timeSlot: '',
    subjectOrEvent: '',
    roomOrNote: '',
  });

  const [feeForm, setFeeForm] = useState({
    className: '',
    wing: 'Primary' as 'Primary' | 'Secondary',
    admissionFee: 10000,
    monthlyTuition: 2000,
    annualSessionFee: 4000,
    examFee: 700,
    notes: '',
  });

  const [resForm, setResForm] = useState({
    roll: '',
    studentName: '',
    className: 'Class 10',
    stream: 'Science',
    examName: 'Annual Examination',
    year: '2026',
    gpa: 5.0,
    grade: 'A+',
    meritPosition: '',
    status: 'Passed' as ResultStatus,
  });

  const handleAddRoutine = (e: React.FormEvent) => {
    e.preventDefault();
    if (!rtnForm.title.trim() || !rtnForm.dayOrDate.trim()) return;
    addRoutine({
      type: rtnForm.type,
      title: rtnForm.title.trim(),
      titleBn: rtnForm.titleBn.trim() || undefined,
      className: rtnForm.className.trim() || 'All Classes',
      dayOrDate: rtnForm.dayOrDate.trim(),
      timeSlot: rtnForm.timeSlot.trim() || '09:00 AM',
      subjectOrEvent: rtnForm.subjectOrEvent.trim() || rtnForm.title.trim(),
      roomOrNote: rtnForm.roomOrNote.trim() || undefined,
    });
    setRtnForm({ ...rtnForm, title: '', titleBn: '', dayOrDate: '', timeSlot: '', subjectOrEvent: '', roomOrNote: '' });
  };

  const handleAddFee = (e: React.FormEvent) => {
    e.preventDefault();
    if (!feeForm.className.trim()) return;
    addFeeRow({
      className: feeForm.className.trim(),
      wing: feeForm.wing,
      admissionFee: Number(feeForm.admissionFee) || 0,
      monthlyTuition: Number(feeForm.monthlyTuition) || 0,
      annualSessionFee: Number(feeForm.annualSessionFee) || 0,
      examFee: Number(feeForm.examFee) || 0,
      notes: feeForm.notes.trim() || undefined,
    });
    setFeeForm({ ...feeForm, className: '', notes: '' });
  };

  const handleAddResult = (e: React.FormEvent) => {
    e.preventDefault();
    if (!resForm.roll.trim() || !resForm.studentName.trim()) return;
    addResult({
      roll: resForm.roll.trim(),
      studentName: resForm.studentName.trim(),
      className: resForm.className.trim(),
      stream: resForm.stream.trim() || undefined,
      examName: resForm.examName.trim(),
      year: resForm.year.trim(),
      gpa: Number(resForm.gpa) || 0,
      grade: resForm.grade.trim() || 'A',
      meritPosition: resForm.meritPosition.trim() || undefined,
      status: resForm.status,
      subjects: [
        { subject: 'Bangla', marks: 85, grade: 'A+', point: 5.0 },
        { subject: 'English', marks: 84, grade: 'A+', point: 5.0 },
        { subject: 'Mathematics', marks: 88, grade: 'A+', point: 5.0 },
      ],
    });
    setResForm({ ...resForm, roll: '', studentName: '', meritPosition: '' });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-2xl font-bold text-[#0F2A4A] dark:text-white">
            Routines, Fees & Results
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-0.5">
            Update academic schedules, tuition fee tables, and published student results.
          </p>
        </div>

        <div className="inline-flex bg-slate-200 dark:bg-slate-800 p-1 rounded-lg gap-1">
          <button
            type="button"
            onClick={() => setSubTab('routines')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-md ${
              subTab === 'routines' ? 'bg-[#0F2A4A] dark:bg-[#10B981] text-white dark:text-[#091A2E]' : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            <CalendarClock className="w-3.5 h-3.5" /> Routines
          </button>
          <button
            type="button"
            onClick={() => setSubTab('fees')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-md ${
              subTab === 'fees' ? 'bg-[#0F2A4A] dark:bg-[#10B981] text-white dark:text-[#091A2E]' : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            <Wallet className="w-3.5 h-3.5" /> Fees
          </button>
          <button
            type="button"
            onClick={() => setSubTab('results')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-md ${
              subTab === 'results' ? 'bg-[#0F2A4A] dark:bg-[#10B981] text-white dark:text-[#091A2E]' : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            <Award className="w-3.5 h-3.5" /> Results
          </button>
        </div>
      </div>

      {subTab === 'routines' && (
        <>
          <form onSubmit={handleAddRoutine} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-3">
            <h3 className="text-sm font-bold text-[#0F2A4A] dark:text-white">Add Routine / Calendar Entry</h3>
            <div className="grid sm:grid-cols-3 gap-3">
              <select
                value={rtnForm.type}
                onChange={(e) => setRtnForm({ ...rtnForm, type: e.target.value as RoutineType })}
                className="px-3 py-2 text-sm border border-slate-200 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-800 dark:text-white"
              >
                <option value="Class Routine">Class Routine</option>
                <option value="Exam Routine">Exam Routine</option>
                <option value="Academic Calendar">Academic Calendar</option>
              </select>
              <input
                type="text"
                required
                placeholder="Title (English) *"
                value={rtnForm.title}
                onChange={(e) => setRtnForm({ ...rtnForm, title: e.target.value })}
                className="px-3 py-2 text-sm border border-slate-200 dark:border-slate-700 rounded-lg dark:bg-slate-800 dark:text-white"
              />
              <input
                type="text"
                placeholder="শিরোনাম (বাংলা)"
                value={rtnForm.titleBn}
                onChange={(e) => setRtnForm({ ...rtnForm, titleBn: e.target.value })}
                className="px-3 py-2 text-sm border border-slate-200 dark:border-slate-700 rounded-lg dark:bg-slate-800 dark:text-white"
              />
              <input
                type="text"
                placeholder="Class (e.g. Class 9–10)"
                value={rtnForm.className}
                onChange={(e) => setRtnForm({ ...rtnForm, className: e.target.value })}
                className="px-3 py-2 text-sm border border-slate-200 dark:border-slate-700 rounded-lg dark:bg-slate-800 dark:text-white"
              />
              <input
                type="text"
                required
                placeholder="Day / Date (e.g. 22 Jan 2027) *"
                value={rtnForm.dayOrDate}
                onChange={(e) => setRtnForm({ ...rtnForm, dayOrDate: e.target.value })}
                className="px-3 py-2 text-sm border border-slate-200 dark:border-slate-700 rounded-lg dark:bg-slate-800 dark:text-white"
              />
              <input
                type="text"
                placeholder="Time (e.g. 09:00 – 10:30 AM)"
                value={rtnForm.timeSlot}
                onChange={(e) => setRtnForm({ ...rtnForm, timeSlot: e.target.value })}
                className="px-3 py-2 text-sm border border-slate-200 dark:border-slate-700 rounded-lg dark:bg-slate-800 dark:text-white"
              />
              <input
                type="text"
                placeholder="Subject or Event Details"
                value={rtnForm.subjectOrEvent}
                onChange={(e) => setRtnForm({ ...rtnForm, subjectOrEvent: e.target.value })}
                className="px-3 py-2 text-sm border border-slate-200 dark:border-slate-700 rounded-lg dark:bg-slate-800 dark:text-white sm:col-span-2"
              />
              <input
                type="text"
                placeholder="Room / Note"
                value={rtnForm.roomOrNote}
                onChange={(e) => setRtnForm({ ...rtnForm, roomOrNote: e.target.value })}
                className="px-3 py-2 text-sm border border-slate-200 dark:border-slate-700 rounded-lg dark:bg-slate-800 dark:text-white"
              />
            </div>
            <button type="submit" className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold bg-[#047857] hover:bg-[#065F46] text-white rounded-lg">
              <Plus className="w-3.5 h-3.5" /> Add Schedule Entry
            </button>
          </form>

          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl divide-y divide-slate-200 dark:divide-slate-800">
            {data.routines.map((r) => (
              <div key={r.id} className="p-4 flex items-center justify-between gap-4">
                <div className="min-w-0">
                  <p className="text-sm font-bold text-[#0F2A4A] dark:text-white">{r.title}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                    {r.type} · {r.className} · {r.dayOrDate} · {r.timeSlot}
                  </p>
                </div>
                <button type="button" onClick={() => deleteRoutine(r.id)} className="p-2 text-slate-400 hover:text-red-600 rounded-lg">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </>
      )}

      {subTab === 'fees' && (
        <>
          <form onSubmit={handleAddFee} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-3">
            <h3 className="text-sm font-bold text-[#0F2A4A] dark:text-white">Add Fee Structure Row</h3>
            <div className="grid sm:grid-cols-3 gap-3">
              <input
                type="text"
                required
                placeholder="Class Level (e.g. Class 1–2) *"
                value={feeForm.className}
                onChange={(e) => setFeeForm({ ...feeForm, className: e.target.value })}
                className="px-3 py-2 text-sm border border-slate-200 dark:border-slate-700 rounded-lg dark:bg-slate-800 dark:text-white"
              />
              <select
                value={feeForm.wing}
                onChange={(e) => setFeeForm({ ...feeForm, wing: e.target.value as 'Primary' | 'Secondary' })}
                className="px-3 py-2 text-sm border border-slate-200 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-800 dark:text-white"
              >
                <option value="Primary">Primary</option>
                <option value="Secondary">Secondary</option>
              </select>
              <input
                type="number"
                placeholder="Admission Fee (BDT)"
                value={feeForm.admissionFee}
                onChange={(e) => setFeeForm({ ...feeForm, admissionFee: Number(e.target.value) })}
                className="px-3 py-2 text-sm border border-slate-200 dark:border-slate-700 rounded-lg dark:bg-slate-800 dark:text-white tabular-nums"
              />
              <input
                type="number"
                placeholder="Monthly Tuition"
                value={feeForm.monthlyTuition}
                onChange={(e) => setFeeForm({ ...feeForm, monthlyTuition: Number(e.target.value) })}
                className="px-3 py-2 text-sm border border-slate-200 dark:border-slate-700 rounded-lg dark:bg-slate-800 dark:text-white tabular-nums"
              />
              <input
                type="number"
                placeholder="Annual Session Fee"
                value={feeForm.annualSessionFee}
                onChange={(e) => setFeeForm({ ...feeForm, annualSessionFee: Number(e.target.value) })}
                className="px-3 py-2 text-sm border border-slate-200 dark:border-slate-700 rounded-lg dark:bg-slate-800 dark:text-white tabular-nums"
              />
              <input
                type="number"
                placeholder="Exam Fee"
                value={feeForm.examFee}
                onChange={(e) => setFeeForm({ ...feeForm, examFee: Number(e.target.value) })}
                className="px-3 py-2 text-sm border border-slate-200 dark:border-slate-700 rounded-lg dark:bg-slate-800 dark:text-white tabular-nums"
              />
            </div>
            <button type="submit" className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold bg-[#047857] hover:bg-[#065F46] text-white rounded-lg">
              <Plus className="w-3.5 h-3.5" /> Add Fee Row
            </button>
          </form>

          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl divide-y divide-slate-200 dark:divide-slate-800">
            {data.fees.map((f) => (
              <div key={f.id} className="p-4 flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-bold text-[#0F2A4A] dark:text-white">{f.className} ({f.wing})</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                    Admission: ৳{f.admissionFee} · Monthly: ৳{f.monthlyTuition} · Session: ৳{f.annualSessionFee} · Exam: ৳{f.examFee}
                  </p>
                </div>
                <button type="button" onClick={() => deleteFeeRow(f.id)} className="p-2 text-slate-400 hover:text-red-600 rounded-lg">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </>
      )}

      {subTab === 'results' && (
        <>
          <form onSubmit={handleAddResult} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-3">
            <h3 className="text-sm font-bold text-[#0F2A4A] dark:text-white">Publish Student Result</h3>
            <div className="grid sm:grid-cols-3 gap-3">
              <input
                type="text"
                required
                placeholder="Roll Number *"
                value={resForm.roll}
                onChange={(e) => setResForm({ ...resForm, roll: e.target.value })}
                className="px-3 py-2 text-sm border border-slate-200 dark:border-slate-700 rounded-lg dark:bg-slate-800 dark:text-white"
              />
              <input
                type="text"
                required
                placeholder="Student Name *"
                value={resForm.studentName}
                onChange={(e) => setResForm({ ...resForm, studentName: e.target.value })}
                className="px-3 py-2 text-sm border border-slate-200 dark:border-slate-700 rounded-lg dark:bg-slate-800 dark:text-white"
              />
              <input
                type="text"
                placeholder="Class (e.g. Class 10)"
                value={resForm.className}
                onChange={(e) => setResForm({ ...resForm, className: e.target.value })}
                className="px-3 py-2 text-sm border border-slate-200 dark:border-slate-700 rounded-lg dark:bg-slate-800 dark:text-white"
              />
              <input
                type="text"
                placeholder="Exam Year (e.g. 2026)"
                value={resForm.year}
                onChange={(e) => setResForm({ ...resForm, year: e.target.value })}
                className="px-3 py-2 text-sm border border-slate-200 dark:border-slate-700 rounded-lg dark:bg-slate-800 dark:text-white"
              />
              <input
                type="number"
                step="0.01"
                min="0"
                max="5"
                placeholder="GPA (0–5)"
                value={resForm.gpa}
                onChange={(e) => setResForm({ ...resForm, gpa: Number(e.target.value) })}
                className="px-3 py-2 text-sm border border-slate-200 dark:border-slate-700 rounded-lg dark:bg-slate-800 dark:text-white tabular-nums"
              />
              <input
                type="text"
                placeholder="Merit Position (e.g. 1st)"
                value={resForm.meritPosition}
                onChange={(e) => setResForm({ ...resForm, meritPosition: e.target.value })}
                className="px-3 py-2 text-sm border border-slate-200 dark:border-slate-700 rounded-lg dark:bg-slate-800 dark:text-white"
              />
            </div>
            <button type="submit" className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold bg-[#047857] hover:bg-[#065F46] text-white rounded-lg">
              <Plus className="w-3.5 h-3.5" /> Publish Result
            </button>
          </form>

          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl divide-y divide-slate-200 dark:divide-slate-800">
            {data.results.map((res) => (
              <div key={res.id} className="p-4 flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-bold text-[#0F2A4A] dark:text-white">
                    Roll {res.roll} — {res.studentName}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                    {res.className} · {res.examName} ({res.year}) · GPA {res.gpa.toFixed(2)} ({res.grade})
                  </p>
                </div>
                <button type="button" onClick={() => deleteResult(res.id)} className="p-2 text-slate-400 hover:text-red-600 rounded-lg">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
};
