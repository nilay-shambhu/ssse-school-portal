import { useEffect, useState } from 'react';
import Modal from '../components/Modal';
import PlaceholderNotice from '../components/PlaceholderNotice';
import { fetchEventsData } from '../services/api';

const CATEGORIES = ['All', 'Academics', 'Culture', 'Sports', 'Community'];

export default function EventsGalleryPage() {
  const [events, setEvents] = useState([]);
  const [category, setCategory] = useState('All');
  const [selectedEvent, setSelectedEvent] = useState(null);

  useEffect(() => {
    fetchEventsData().then(setEvents);
  }, []);

  const filtered =
    category === 'All' ? events : events.filter((e) => e.category === category);

  return (
    <div className="mx-auto max-w-7xl space-y-10 px-5 py-12 lg:px-12">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-tree-brown">
            Campus Chronicles
          </span>
          <h1 className="mt-1 font-display text-3xl font-semibold text-dark-green sm:text-4xl">
            Life at Campus &amp; Event Gallery
          </h1>
        </div>
        <PlaceholderNotice text="Sample Events — Confirm Calendar with School" />
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap gap-2">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setCategory(cat)}
            className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
              category === cat
                ? 'bg-dark-green text-white'
                : 'bg-white text-charcoal hover:bg-light-green'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Gallery Grid */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((evt) => (
          <button
            key={evt.id}
            type="button"
            onClick={() => setSelectedEvent(evt)}
            className="card-surface group overflow-hidden text-left transition-all hover:-translate-y-1 hover:shadow-level-2"
          >
            <div className="flex h-44 items-center justify-center bg-light-green text-dark-green">
              <span className="material-symbols-outlined text-5xl opacity-70 transition-transform group-hover:scale-110">
                photo_library
              </span>
            </div>
            <div className="p-5">
              <span className="rounded-full bg-light-green px-2.5 py-0.5 text-[11px] font-semibold text-dark-green">
                {evt.category}
              </span>
              <h2 className="mt-2 font-display text-xl font-semibold text-dark-green">
                {evt.title}
              </h2>
              <p className="mt-1 text-xs font-medium text-tree-brown">
                {evt.date} • {evt.venue}
              </p>
              <p className="mt-2 text-sm text-on-surface-variant">{evt.description}</p>
            </div>
          </button>
        ))}
      </div>

      <Modal
        isOpen={Boolean(selectedEvent)}
        onClose={() => setSelectedEvent(null)}
        title={selectedEvent?.title || ''}
      >
        {selectedEvent && (
          <div className="space-y-3 text-sm text-on-surface-variant">
            <p className="font-semibold text-tree-brown">
              {selectedEvent.category} • {selectedEvent.date} • {selectedEvent.venue}
            </p>
            <p>{selectedEvent.description}</p>
          </div>
        )}
      </Modal>
    </div>
  );
}
