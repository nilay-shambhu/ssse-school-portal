import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { fetchHomeData } from '../services/api';
import { SCHOOL_CONFIG } from '../data/schoolConfig';
import { MOCK_FACULTY } from '../data/mockData';
import PlaceholderNotice from '../components/PlaceholderNotice';

export default function HomePage() {
  const [data, setData] = useState({ announcements: [], events: [] });

  useEffect(() => {
    fetchHomeData().then(setData);
  }, []);

  const quickCards = [
    {
      title: 'Student Services',
      desc: 'Duplicate marksheets, leaving certificates, leave applications & downloadable forms.',
      icon: 'description',
      to: '/student-services',
    },
    {
      title: 'Timetables & Schedules',
      desc: 'Standard-wise class timetables, exam dates, weekly tests & PTM notices.',
      icon: 'calendar_month',
      to: '/timetable',
    },
    {
      title: 'Student Results Portal',
      desc: 'Private, authenticated access to published term marksheets and progress reports.',
      icon: 'lock',
      to: '/results',
    },
    {
      title: 'Admissions & Guidelines',
      desc: 'Eligibility matrix, document checklist, fee framework & online application.',
      icon: 'school',
      to: '/admissions/guidelines',
    },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-cream py-16 lg:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-5 lg:grid-cols-12 lg:px-12">
          <div className="space-y-6 lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full border border-dark-green/20 bg-light-green px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-dark-green">
              <span className="h-2 w-2 rounded-full bg-primary-green" />
              {SCHOOL_CONFIG.tagline}
            </span>
            <h1 className="font-display text-4xl font-semibold leading-tight text-dark-green sm:text-5xl lg:text-[3.5rem]">
              Growing Minds, Building Futures.
            </h1>
            <p className="max-w-2xl text-base leading-relaxed text-on-surface-variant sm:text-lg">
              Welcome to <strong>{SCHOOL_CONFIG.name}</strong>—harmonizing timeless Indian values
              (<em>Sanskar</em>) with joyful intellectual enrichment (<em>Samruddhi</em>) in a
              nurturing, sunlit learning environment.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link to="/admissions/apply" className="btn-primary">
                Apply for Admission
                <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
              </Link>
              <Link to="/admissions/guidelines" className="btn-secondary">
                Admission Guidelines
              </Link>
              <Link to="/about" className="btn-tertiary">
                Our Philosophy
                <span className="material-symbols-outlined text-[18px]">east</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-leaf border border-primary-green/20 bg-white p-8 shadow-level-2">
              <div className="mb-4 flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-tree-brown">
                  Institutional Snapshot
                </span>
                <PlaceholderNotice text="Sample Metrics" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                {SCHOOL_CONFIG.stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-xl bg-light-green/70 p-4 text-center"
                  >
                    <p className="font-display text-2xl font-semibold text-dark-green">
                      {stat.value}
                    </p>
                    <p className="mt-1 text-xs font-medium text-on-surface-variant">{stat.label}</p>
                  </div>
                ))}
              </div>
              <p className="mt-5 text-xs leading-relaxed text-on-surface-variant">
                {SCHOOL_CONFIG.affiliation.label}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Access Cards */}
      <section className="bg-light-green/60 py-14">
        <div className="mx-auto max-w-7xl px-5 lg:px-12">
          <div className="mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-tree-brown">
                Student &amp; Parent Portals
              </p>
              <h2 className="mt-1 font-display text-3xl font-semibold text-dark-green">
                Quick Student &amp; Parent Services
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {quickCards.map((card) => (
              <Link
                key={card.title}
                to={card.to}
                className="card-surface group flex flex-col justify-between border-t-4 border-t-primary-green p-6 transition-all duration-200 hover:-translate-y-1 hover:shadow-level-2"
              >
                <div>
                  <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-light-green text-dark-green">
                    <span className="material-symbols-outlined">{card.icon}</span>
                  </div>
                  <h3 className="font-display text-xl font-semibold text-dark-green group-hover:text-primary">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-on-surface-variant">
                    {card.desc}
                  </p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1 text-xs font-semibold text-tree-brown">
                  Explore
                  <span className="material-symbols-outlined text-sm">arrow_forward</span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Latest Announcements & Recent Events */}
      <section className="bg-cream py-16">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-5 lg:grid-cols-12 lg:px-12">
          <div className="space-y-5 lg:col-span-6">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-2xl font-semibold text-dark-green sm:text-3xl">
                Latest Announcements &amp; Circulars
              </h2>
              <Link to="/timetable?tab=circulars" className="text-xs font-semibold text-primary hover:underline">
                View All
              </Link>
            </div>
            <div className="space-y-3">
              {data.announcements.map((item) => (
                <div key={item.id} className="card-surface p-5">
                  <div className="mb-2 flex items-center justify-between gap-2">
                    <span className="rounded-full bg-light-green px-3 py-0.5 text-[11px] font-semibold text-dark-green">
                      {item.category}
                    </span>
                    <span className="text-xs font-medium text-tree-brown">{item.date}</span>
                  </div>
                  <h3 className="font-body text-base font-bold text-charcoal">{item.title}</h3>
                  <p className="mt-1 text-sm text-on-surface-variant">{item.summary}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-5 lg:col-span-6">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-2xl font-semibold text-dark-green sm:text-3xl">
                Recent Celebrations &amp; Milestones
              </h2>
              <Link to="/events" className="text-xs font-semibold text-primary hover:underline">
                Campus Gallery
              </Link>
            </div>
            <div className="space-y-3">
              {data.events.map((evt) => (
                <div key={evt.id} className="card-surface flex items-start gap-4 p-5">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-secondary-container/50 text-dark-green">
                    <span className="material-symbols-outlined">event</span>
                  </div>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-tree-brown">
                      {evt.category} • {evt.date}
                    </p>
                    <h3 className="font-body text-base font-bold text-charcoal">{evt.title}</h3>
                    <p className="mt-1 text-sm text-on-surface-variant">{evt.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Faculty & Leadership Highlights */}
      <section className="bg-light-green/50 py-16">
        <div className="mx-auto max-w-7xl px-5 lg:px-12">
          <div className="mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <div>
              <h2 className="font-display text-3xl font-semibold text-dark-green">
                Our Esteemed Teachers &amp; Mentors
              </h2>
              <p className="mt-1 text-sm text-on-surface-variant">
                Dedicated educators guiding holistic academic and character growth.
              </p>
            </div>
            <PlaceholderNotice text="Sample Faculty Profiles" />
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {MOCK_FACULTY.map((f) => (
              <div key={f.id} className="card-surface p-6">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-light-green text-dark-green">
                  <span className="material-symbols-outlined">person</span>
                </div>
                <h3 className="font-display text-xl font-semibold text-dark-green">{f.name}</h3>
                <p className="text-xs font-semibold text-primary">{f.designation}</p>
                <p className="mt-1 text-xs text-tree-brown">{f.qualifications}</p>
                <p className="mt-3 text-sm italic text-on-surface-variant">“{f.message}”</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Admissions CTA */}
      <section className="bg-dark-green py-14 text-white">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-5 text-center lg:flex-row lg:px-12 lg:text-left">
          <div className="space-y-2">
            <h2 className="font-display text-3xl font-semibold">
              Give Your Child a Foundation for a Bright Future
            </h2>
            <p className="text-sm text-white/85">
              Review admission guidelines or submit an online application for the upcoming session.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link to="/admissions/apply" className="btn-primary bg-primary-green hover:bg-leaf-green hover:text-charcoal">
              Apply Online Now
            </Link>
            <Link to="/contact" className="rounded-xl border border-white/40 px-5 py-3 text-sm font-semibold text-white hover:bg-white/10">
              Contact Campus
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
