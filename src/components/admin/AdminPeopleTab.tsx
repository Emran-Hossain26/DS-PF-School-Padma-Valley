import React, { useState } from 'react';
import { Plus, Trash2, Users, ShieldCheck } from 'lucide-react';
import { useSchoolStore } from '../../store/useSchoolStore';
import { TeacherWing } from '../../types/school';

export const AdminPeopleTab: React.FC = () => {
  const {
    data,
    addTeacher,
    deleteTeacher,
    addCommitteeMember,
    deleteCommitteeMember,
  } = useSchoolStore();
  const [subTab, setSubTab] = useState<'teachers' | 'committee'>('teachers');

  const [tForm, setTForm] = useState({
    name: '',
    designation: 'Assistant Teacher',
    wing: 'Secondary' as TeacherWing,
    subject: '',
    qualification: '',
    experience: '5 Years',
    email: '',
  });

  const [cForm, setCForm] = useState({
    name: '',
    nameBn: '',
    role: '',
    roleBn: '',
    affiliation: '',
    term: '2025–2028',
  });

  const makeInitials = (name: string) =>
    name
      .replace(/^(Dr\.|Prof\.|Md\.|Engr\.|Adv\.|Haji)\s*/gi, '')
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((w) => w[0]?.toUpperCase() || '')
      .join('') || 'PV';

  const handleAddTeacher = (e: React.FormEvent) => {
    e.preventDefault();
    if (!tForm.name.trim() || !tForm.email.trim()) return;
    addTeacher({
      name: tForm.name.trim(),
      designation: tForm.designation.trim(),
      wing: tForm.wing,
      subject: tForm.subject.trim() || 'General Studies',
      qualification: tForm.qualification.trim() || 'M.Sc. / M.A.',
      experience: tForm.experience.trim() || '5 Years',
      email: tForm.email.trim(),
      initials: makeInitials(tForm.name),
    });
    setTForm({
      name: '',
      designation: 'Assistant Teacher',
      wing: 'Secondary',
      subject: '',
      qualification: '',
      experience: '5 Years',
      email: '',
    });
  };

  const handleAddCommittee = (e: React.FormEvent) => {
    e.preventDefault();
    if (!cForm.name.trim() || !cForm.role.trim()) return;
    addCommitteeMember({
      name: cForm.name.trim(),
      nameBn: cForm.nameBn.trim() || undefined,
      role: cForm.role.trim(),
      roleBn: cForm.roleBn.trim() || undefined,
      affiliation: cForm.affiliation.trim() || 'Upashahar Education Trust',
      term: cForm.term.trim() || '2025–2028',
      initials: makeInitials(cForm.name),
    });
    setCForm({
      name: '',
      nameBn: '',
      role: '',
      roleBn: '',
      affiliation: '',
      term: '2025–2028',
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-2xl font-bold text-[#0F2A4A] dark:text-white">
            Teachers & Governing Body
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-0.5">
            Manage faculty directory profiles and managing committee members.
          </p>
        </div>
        <div className="inline-flex bg-slate-200 dark:bg-slate-800 p-1 rounded-lg gap-1">
          <button
            type="button"
            onClick={() => setSubTab('teachers')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold rounded-md ${
              subTab === 'teachers'
                ? 'bg-[#0F2A4A] dark:bg-[#10B981] text-white dark:text-[#091A2E]'
                : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            <Users className="w-3.5 h-3.5" /> Teachers ({data.teachers.length})
          </button>
          <button
            type="button"
            onClick={() => setSubTab('committee')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold rounded-md ${
              subTab === 'committee'
                ? 'bg-[#0F2A4A] dark:bg-[#10B981] text-white dark:text-[#091A2E]'
                : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            <ShieldCheck className="w-3.5 h-3.5" /> Committee ({data.committee.length})
          </button>
        </div>
      </div>

      {subTab === 'teachers' ? (
        <>
          <form
            onSubmit={handleAddTeacher}
            className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-4"
          >
            <h3 className="text-sm font-bold text-[#0F2A4A] dark:text-white">Add Teacher</h3>
            <div className="grid sm:grid-cols-3 gap-3">
              <input
                type="text"
                required
                placeholder="Full Name *"
                value={tForm.name}
                onChange={(e) => setTForm({ ...tForm, name: e.target.value })}
                className="px-3 py-2 text-sm border border-slate-200 dark:border-slate-700 rounded-lg dark:bg-slate-800 dark:text-white"
              />
              <input
                type="text"
                placeholder="Designation"
                value={tForm.designation}
                onChange={(e) => setTForm({ ...tForm, designation: e.target.value })}
                className="px-3 py-2 text-sm border border-slate-200 dark:border-slate-700 rounded-lg dark:bg-slate-800 dark:text-white"
              />
              <select
                value={tForm.wing}
                onChange={(e) => setTForm({ ...tForm, wing: e.target.value as TeacherWing })}
                className="px-3 py-2 text-sm border border-slate-200 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-800 dark:text-white"
              >
                <option value="Leadership">Leadership</option>
                <option value="Primary">Primary</option>
                <option value="Secondary">Secondary</option>
              </select>
              <input
                type="text"
                placeholder="Subject"
                value={tForm.subject}
                onChange={(e) => setTForm({ ...tForm, subject: e.target.value })}
                className="px-3 py-2 text-sm border border-slate-200 dark:border-slate-700 rounded-lg dark:bg-slate-800 dark:text-white"
              />
              <input
                type="text"
                placeholder="Qualification (e.g. M.Sc., RU)"
                value={tForm.qualification}
                onChange={(e) => setTForm({ ...tForm, qualification: e.target.value })}
                className="px-3 py-2 text-sm border border-slate-200 dark:border-slate-700 rounded-lg dark:bg-slate-800 dark:text-white"
              />
              <input
                type="email"
                required
                placeholder="Email *"
                value={tForm.email}
                onChange={(e) => setTForm({ ...tForm, email: e.target.value })}
                className="px-3 py-2 text-sm border border-slate-200 dark:border-slate-700 rounded-lg dark:bg-slate-800 dark:text-white"
              />
            </div>
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold bg-[#047857] hover:bg-[#065F46] text-white rounded-lg"
            >
              <Plus className="w-3.5 h-3.5" /> Add Faculty Profile
            </button>
          </form>

          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl divide-y divide-slate-200 dark:divide-slate-800">
            {data.teachers.map((t) => (
              <div key={t.id} className="p-4 flex items-center justify-between gap-4">
                <div className="min-w-0">
                  <p className="text-sm font-bold text-[#0F2A4A] dark:text-white">{t.name}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {t.designation} · {t.wing} · {t.subject} · {t.email}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => deleteTeacher(t.id)}
                  className="p-2 text-slate-400 hover:text-red-600 rounded-lg"
                  aria-label={`Delete ${t.name}`}
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </>
      ) : (
        <>
          <form
            onSubmit={handleAddCommittee}
            className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-4"
          >
            <h3 className="text-sm font-bold text-[#0F2A4A] dark:text-white">
              Add Managing Committee Member
            </h3>
            <div className="grid sm:grid-cols-2 gap-3">
              <input
                type="text"
                required
                placeholder="Name (English) *"
                value={cForm.name}
                onChange={(e) => setCForm({ ...cForm, name: e.target.value })}
                className="px-3 py-2 text-sm border border-slate-200 dark:border-slate-700 rounded-lg dark:bg-slate-800 dark:text-white"
              />
              <input
                type="text"
                placeholder="নাম (বাংলা - ঐচ্ছিক)"
                value={cForm.nameBn}
                onChange={(e) => setCForm({ ...cForm, nameBn: e.target.value })}
                className="px-3 py-2 text-sm border border-slate-200 dark:border-slate-700 rounded-lg dark:bg-slate-800 dark:text-white"
              />
              <input
                type="text"
                required
                placeholder="Role (English) *"
                value={cForm.role}
                onChange={(e) => setCForm({ ...cForm, role: e.target.value })}
                className="px-3 py-2 text-sm border border-slate-200 dark:border-slate-700 rounded-lg dark:bg-slate-800 dark:text-white"
              />
              <input
                type="text"
                placeholder="পদবি (বাংলা - ঐচ্ছিক)"
                value={cForm.roleBn}
                onChange={(e) => setCForm({ ...cForm, roleBn: e.target.value })}
                className="px-3 py-2 text-sm border border-slate-200 dark:border-slate-700 rounded-lg dark:bg-slate-800 dark:text-white"
              />
              <input
                type="text"
                placeholder="Affiliation"
                value={cForm.affiliation}
                onChange={(e) => setCForm({ ...cForm, affiliation: e.target.value })}
                className="px-3 py-2 text-sm border border-slate-200 dark:border-slate-700 rounded-lg dark:bg-slate-800 dark:text-white"
              />
              <input
                type="text"
                placeholder="Term (e.g. 2025–2028)"
                value={cForm.term}
                onChange={(e) => setCForm({ ...cForm, term: e.target.value })}
                className="px-3 py-2 text-sm border border-slate-200 dark:border-slate-700 rounded-lg dark:bg-slate-800 dark:text-white"
              />
            </div>
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold bg-[#047857] hover:bg-[#065F46] text-white rounded-lg"
            >
              <Plus className="w-3.5 h-3.5" /> Add Committee Member
            </button>
          </form>

          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl divide-y divide-slate-200 dark:divide-slate-800">
            {data.committee.map((m) => (
              <div key={m.id} className="p-4 flex items-center justify-between gap-4">
                <div className="min-w-0">
                  <p className="text-sm font-bold text-[#0F2A4A] dark:text-white">{m.name}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {m.role} · {m.affiliation} · {m.term}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => deleteCommitteeMember(m.id)}
                  className="p-2 text-slate-400 hover:text-red-600 rounded-lg"
                  aria-label={`Delete ${m.name}`}
                >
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
