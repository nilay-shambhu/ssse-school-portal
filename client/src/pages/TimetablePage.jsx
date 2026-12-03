import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { fetchTimetableData } from '../services/api';
import PlaceholderNotice from '../components/PlaceholderNotice';

const TABS = [
  { id: 'class', label: 'Class Timetable (Std 1–12)' },
  { id: 'exams', label: 'Examination Timetable' },
  { id: 'tests', label: 'Weekly / Practice Tests' },
  { id: 'ptm', label: 'Parents Meetings (PTM)' },
];

export default function TimetablePage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeTab = searchParams.get('tab') || 'class';

  const [data, setData] = useState({
    classTimetables: {},
    examinations: [],
    weeklyTests: [],
    ptmSchedule: [],
  });
  const [selectedWing, setSelectedWing] = useState('Primary (Std 1–5)');

  useEffect(() => {
    fetchTimetableData().then((res) => {
      setData(res);
      const wings = Object.keys(res.classTimetables || {});
      if (wings.length > 0 && !wings.includes(selectedWing)) {
        setSelectedWing(wings[0]);
      }
    });
  }, []);

  const wingRows = data.classTimetables?.[selectedWing] || [];

  return (
    <div className="mx-auto max-w-7xl px-5 py-12 lg:px-12">
      <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-tree-brown">
            Academic Schedules
          </span>
          <h1 className="mt-1 font-display text-3xl font-semibold text-dark-green sm:text-4xl">
            School Timetables &amp; Schedules
          </h1>
        </div>
        <PlaceholderNotice text="Sample Schedules — Confirm Dates with School" />
      </div>

      {/* Interactive Tabs */}
      <div className="mb-8 flex flex-wrap gap-2 border-b border-outline-variant/40 pb-3">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setSearchParams({ tab: tab.id })}
            className={`rounded-xl px-4 py-2 text-sm font-semibold transition-colors ${
              activeTab === tab.id
                ? 'bg-dark-green text-white'
                : 'bg-white text-charcoal hover:bg-light-green'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {activeTab === 'class' && (
        <div className="space-y-6">
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-xs font-semibold uppercase text-tree-brown">Select Wing:</span>
            {Object.keys(data.classTimetables || {}).map((wing) => (
              <button
                key={wing}
                type="button"
                onClick={() => setSelectedWing(wing)}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
                  selectedWing === wing
                    ? 'bg-primary-green text-white'
                    : 'bg-light-green text-dark-green hover:bg-primary-green/20'
                }`}
              >
                {wing}
              </button>
            ))}
          </div>

          <div className="card-surface overflow-x-auto">
            <table className="w-full min-w-[680px] text-left text-sm">
              <thead className="bg-light-green text-xs font-bold uppercase text-dark-green">
                <tr>
                  <th className="px-4 py-3.5">Day</th>
                  <th className="px-4 py-3.5">Period 1</th>
                  <th className="px-4 py-3.5">Period 2</th>
                  <th className="px-4 py-3.5">Period 3</th>
                  <th className="px-4 py-3.5">Period 4</th>
                  <th className="px-4 py-3.5">Period 5</th>
                  <th className="px-4 py-3.5">Period 6</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant/30">
                {wingRows.map((row) => (
                  <tr key={row.day} className="hover:bg-surface-container-low">
                    <td className="px-4 py-3.5 font-semibold text-tree-brown">{row.day}</td>
                    {row.periods.map((subj, i) => (
                      <td key={i} className="px-4 py-3.5 text-charcoal">
                        {subj}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === 'exams' && (
        <div className="card-surface overflow-x-auto">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead className="bg-light-green text-xs font-bold uppercase text-dark-green">
              <tr>
                <th className="px-4 py-3.5">Standard</th>
                <th className="px-4 py-3.5">Subject</th>
                <th className="px-4 py-3.5">Date</th>
                <th className="px-4 py-3.5">Time</th>
                <th className="px-4 py-3.5">Reporting</th>
                <th className="px-4 py-3.5">Hall</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant/30">
              {data.examinations.map((ex) => (
                <tr key={ex.id}>
                  <td className="px-4 py-3.5 font-semibold text-dark-green">{ex.standard}</td>
                  <td className="px-4 py-3.5">{ex.subject}</td>
                  <td className="px-4 py-3.5 text-tree-brown">{ex.date}</td>
                  <td className="px-4 py-3.5">{ex.time}</td>
                  <td className="px-4 py-3.5">{ex.reportingTime}</td>
                  <td className="px-4 py-3.5">{ex.hall}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {activeTab === 'tests' && (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {data.weeklyTests.map((wt) => (
            <div key={wt.id} className="card-surface p-6">
              <span className="rounded-full bg-light-green px-3 py-1 text-xs font-semibold text-dark-green">
                {wt.standard}
              </span>
              <h3 className="mt-3 font-display text-xl font-semibold text-dark-green">{wt.subject}</h3>
              <p className="mt-2 text-sm text-on-surface-variant">Schedule: {wt.day}</p>
              <p className="text-sm text-on-surface-variant">Duration: {wt.duration}</p>
              <p className="mt-2 text-xs text-tree-brown">Syllabus: {wt.syllabus}</p>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'ptm' && (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {data.ptmSchedule.map((p) => (
            <div key={p.id} className="card-surface p-6">
              <h3 className="font-display text-xl font-semibold text-dark-green">{p.wing}</h3>
              <p className="mt-2 text-sm font-semibold text-tree-brown">Date: {p.date}</p>
              <p className="mt-1 text-sm text-on-surface-variant">Time Slot: {p.slot}</p>
              <p className="mt-1 text-sm text-on-surface-variant">Venue: {p.venue}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
