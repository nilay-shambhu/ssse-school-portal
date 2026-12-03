import PlaceholderNotice from '../components/PlaceholderNotice';
import { SCHOOL_CONFIG } from '../data/schoolConfig';
import { MOCK_FACULTY } from '../data/mockData';

export default function AboutPage() {
  const pillars = [
    {
      title: 'Our Vision',
      desc: 'To cultivate compassionate, intellectually curious, and resilient learners rooted in Sanskar and prepared for Samruddhi.',
      icon: 'visibility',
    },
    {
      title: 'Our Mission',
      desc: 'To deliver joyful, concept-driven education through dedicated mentorship, safe green spaces, and holistic co-curricular growth.',
      icon: 'flag',
    },
    {
      title: 'Core Values',
      desc: 'Integrity, empathy, scientific temper, respect for heritage, and lifelong curiosity.',
      icon: 'eco',
    },
  ];

  return (
    <div className="mx-auto max-w-7xl space-y-14 px-5 py-12 lg:px-12">
      {/* Header */}
      <section className="space-y-4">
        <span className="text-xs font-bold uppercase tracking-wider text-tree-brown">
          About Our Institution
        </span>
        <h1 className="font-display text-3xl font-semibold text-dark-green sm:text-5xl">
          Nurturing Character, Inspiring Excellence.
        </h1>
        <p className="max-w-3xl text-base leading-relaxed text-on-surface-variant">
          {SCHOOL_CONFIG.name} (“{SCHOOL_CONFIG.tagline}”) harmonizes classical Indian ethos with
          modern scientific inquiry in an environment designed for unhurried, joyful discovery.
        </p>
        <PlaceholderNotice text="Institutional Milestones & Affiliation Details to be Confirmed" />
      </section>

      {/* Vision, Mission, Values */}
      <section className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {pillars.map((p) => (
          <div key={p.title} className="card-surface border-t-4 border-t-primary-green p-6">
            <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-light-green text-dark-green">
              <span className="material-symbols-outlined">{p.icon}</span>
            </div>
            <h2 className="font-display text-2xl font-semibold text-dark-green">{p.title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-on-surface-variant">{p.desc}</p>
          </div>
        ))}
      </section>

      {/* Leadership Desk */}
      <section className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-display text-3xl font-semibold text-dark-green">Leadership Desk</h2>
          <PlaceholderNotice text="Sample Leadership Entries" />
        </div>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {MOCK_FACULTY.map((leader) => (
            <div key={leader.id} className="card-surface p-6">
              <h3 className="font-display text-xl font-semibold text-dark-green">{leader.name}</h3>
              <p className="text-xs font-semibold text-primary">{leader.designation}</p>
              <p className="mt-1 text-xs text-tree-brown">{leader.qualifications}</p>
              <p className="mt-3 text-sm leading-relaxed text-on-surface-variant">
                “{leader.message}”
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Campus Infrastructure */}
      <section className="rounded-2xl bg-light-green/70 p-8">
        <h2 className="font-display text-2xl font-semibold text-dark-green sm:text-3xl">
          Purpose-Built Infrastructure for Joyful Discovery
        </h2>
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            'Ventilated Smart Classrooms',
            'Science & Computer Laboratories',
            'Reading Veranda & Library',
            'Outdoor Sports & Yoga Ground',
          ].map((item) => (
            <div key={item} className="rounded-xl bg-white p-4 text-sm font-semibold text-charcoal shadow-level-1">
              {item}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
