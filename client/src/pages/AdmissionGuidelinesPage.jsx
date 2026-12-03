import { useState } from 'react';
import { Link } from 'react-router-dom';
import PlaceholderNotice from '../components/PlaceholderNotice';

const AGE_MATRIX = [
  { stage: 'Std. 1 (Foundational)', age: '6+ Years as on cut-off date (Placeholder)', docs: 'Birth Certificate, Passport Photos' },
  { stage: 'Std. 2–8 (Primary & Middle)', age: 'Age-appropriate per NEP/Board norms', docs: 'Birth Certificate, Previous Report Card, TC' },
  { stage: 'Std. 9–10 (Secondary)', age: 'As per Board registration norms', docs: 'Previous Year Marksheet, Original TC' },
  { stage: 'Std. 11–12 (Higher Secondary)', age: 'Std. 10 Board Pass', docs: 'Std. 10 Marksheet, Leaving Certificate, Migration (if applicable)' },
];

const FAQS = [
  {
    q: 'When do admissions open for the upcoming academic year?',
    a: 'Admission windows are announced on the Homepage and Admissions portal. Exact dates are confirmed by the school office.',
  },
  {
    q: 'Is submitting an online form a guarantee of seat allotment?',
    a: 'No. Online submission logs an application reference ID; final admission is subject to document verification and seat availability.',
  },
  {
    q: 'Are full Aadhaar numbers mandatory for online admission?',
    a: 'No. In line with identity data minimization, alternative identity or address proofs are accepted during online application.',
  },
];

export default function AdmissionGuidelinesPage() {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <div className="mx-auto max-w-7xl space-y-12 px-5 py-12 lg:px-12">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-tree-brown">
            Admissions Framework
          </span>
          <h1 className="mt-1 font-display text-3xl font-semibold text-dark-green sm:text-4xl">
            Admission Requirements &amp; Guidelines
          </h1>
        </div>
        <Link to="/admissions/apply" className="btn-primary">
          Proceed to Online Form
        </Link>
      </div>

      {/* Age & Eligibility Matrix */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-display text-2xl font-semibold text-dark-green">
            Age Cut-off &amp; Eligibility Matrix
          </h2>
          <PlaceholderNotice text="Confirm Cut-off Dates with School" />
        </div>
        <div className="card-surface overflow-x-auto">
          <table className="w-full min-w-[600px] text-left text-sm">
            <thead className="bg-light-green text-xs font-bold uppercase text-dark-green">
              <tr>
                <th className="px-5 py-3.5">Academic Stage</th>
                <th className="px-5 py-3.5">Eligibility / Age Criterion</th>
                <th className="px-5 py-3.5">Mandatory Documents</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant/30">
              {AGE_MATRIX.map((row) => (
                <tr key={row.stage}>
                  <td className="px-5 py-3.5 font-semibold text-dark-green">{row.stage}</td>
                  <td className="px-5 py-3.5 text-on-surface-variant">{row.age}</td>
                  <td className="px-5 py-3.5 text-charcoal">{row.docs}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 5-Step Procedure & Indicative Fee Disclosure */}
      <section className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="card-surface p-6 sm:p-8 lg:col-span-7">
          <h2 className="font-display text-2xl font-semibold text-dark-green">
            5-Step Admission Procedure
          </h2>
          <ol className="mt-4 space-y-3 text-sm text-on-surface-variant">
            <li><strong className="text-dark-green">1. Online Application:</strong> Complete the 5-step digital form and receive your reference ID.</li>
            <li><strong className="text-dark-green">2. Document Scrutiny:</strong> Admissions staff review uploaded academic &amp; birth records.</li>
            <li><strong className="text-dark-green">3. Campus Interaction:</strong> Scheduled student-parent interaction with the academic panel.</li>
            <li><strong className="text-dark-green">4. Seat Confirmation:</strong> Provisional offer issued upon verification of original Transfer Certificate.</li>
            <li><strong className="text-dark-green">5. Enrollment Completion:</strong> Fee remittance per official schedule and G.R. number allotment.</li>
          </ol>
        </div>

        <div className="card-surface space-y-3 bg-light-green/50 p-6 sm:p-8 lg:col-span-5">
          <h2 className="font-display text-2xl font-semibold text-dark-green">
            Indicative Fee Framework
          </h2>
          <PlaceholderNotice text="Regulatory Disclosure Placeholder" />
          <p className="text-sm leading-relaxed text-on-surface-variant">
            Official tuition, laboratory, and annual fee structures are published directly by the
            school accounts office in compliance with applicable state education fee-regulation norms.
            Please contact the admissions counter for the verified fee schedule.
          </p>
        </div>
      </section>

      {/* FAQs */}
      <section className="space-y-4">
        <h2 className="font-display text-2xl font-semibold text-dark-green">
          Frequently Asked Questions
        </h2>
        <div className="space-y-3">
          {FAQS.map((item, idx) => (
            <div key={item.q} className="card-surface overflow-hidden">
              <button
                type="button"
                onClick={() => setOpenFaq(openFaq === idx ? -1 : idx)}
                className="flex w-full items-center justify-between px-5 py-4 text-left text-sm font-bold text-charcoal"
              >
                <span>{item.q}</span>
                <span className="material-symbols-outlined text-dark-green">
                  {openFaq === idx ? 'expand_less' : 'expand_more'}
                </span>
              </button>
              {openFaq === idx && (
                <div className="border-t border-outline-variant/30 px-5 py-3.5 text-sm text-on-surface-variant">
                  {item.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
