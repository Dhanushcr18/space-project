import { useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import SpaceBackground from '../components/SpaceBackground';
import PlanetImage from '../components/PlanetImage';
import FactModal from '../components/FactModal';
import { spaceFacts } from '../data/spaceFacts';

const FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'terrestrial', label: 'Terrestrial' },
  { id: 'gas', label: 'Gas Giants' },
  { id: 'ice', label: 'Ice Giants' },
];

export default function SpaceFacts() {
  const [activeFilter, setActiveFilter] = useState('all');
  const [selectedFact, setSelectedFact] = useState(null);

  const visibleFacts =
    activeFilter === 'all'
      ? spaceFacts
      : spaceFacts.filter((f) => f.cat === activeFilter);

  return (
    <div className="relative min-h-screen flex flex-col bg-background overflow-x-hidden">
      <SpaceBackground
        count={65}
        twinkle={false}
        radialClass="bg-[radial-gradient(circle_at_80%_20%,rgba(56,189,248,0.08)_0%,rgba(14,19,36,0.4)_45%,rgba(8,13,30,1)_85%)]"
      />

      {/* Top Navigation Shell */}
      <Navbar
        rightContent={
          <Link
            to="/explorer"
            className="hidden sm:inline-flex items-center gap-gutter-sm px-gutter-md py-2 rounded-full bg-surface-container/80 backdrop-blur-md border border-outline-variant text-on-surface font-label text-label-sm hover:border-primary hover:text-primary transition-colors duration-state-change"
          >
            <span>Open Orrery</span>
          </Link>
        }
      />

      {/* Main Space Facts Gallery */}
      <main className="relative z-10 flex-1 w-full max-w-7xl mx-auto px-gutter-md md:px-gutter-xl py-gutter-lg flex flex-col gap-gutter-xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-sm text-primary uppercase tracking-wider">
              Cosmic Curiosities
            </span>
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface">
              Space Facts
            </h1>
          </div>

          {/* Category Filter Chips */}
          <div className="flex flex-wrap items-center gap-gutter-xs" role="group" aria-label="Filter facts by planet category">
            {FILTERS.map((filter) => {
              const isActive = activeFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  onClick={() => setActiveFilter(filter.id)}
                  aria-pressed={isActive}
                  className={
                    isActive
                      ? 'px-gutter-md py-1.5 rounded-full bg-primary text-on-primary font-label text-label-sm cursor-pointer'
                      : 'px-gutter-md py-1.5 rounded-full bg-surface-container/80 border border-outline-variant text-on-surface-variant font-label text-label-sm hover:border-primary hover:text-primary transition-colors cursor-pointer'
                  }
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Cards Grid */}
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
          {visibleFacts.map((fact) => (
            <article
              key={fact.id}
              role="button"
              tabIndex={0}
              onClick={() => setSelectedFact(fact)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setSelectedFact(fact);
                }
              }}
              className="group h-full rounded-lg bg-surface-container/80 backdrop-blur-md border border-outline-variant p-gutter-lg flex flex-col justify-between gap-gutter-md transition-transform duration-state-change hover:-translate-y-1 hover:border-primary cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <div className="flex flex-col gap-gutter-md">
                <div className="flex items-center justify-between gap-gutter-sm">
                  <div className="flex items-center gap-gutter-sm">
                    <PlanetImage
                      src={fact.img}
                      alt={fact.planet}
                      className="w-12 h-12 shrink-0"
                    />
                    <div className="flex flex-col">
                      <span className="font-label text-label-sm text-primary uppercase">
                        {fact.planet}
                      </span>
                      <span className="font-label text-label-sm text-on-surface-variant">
                        {fact.catLabel}
                      </span>
                    </div>
                  </div>
                  <span
                    className="material-symbols-outlined text-on-surface-variant group-hover:text-primary transition-colors"
                    aria-hidden="true"
                  >
                    open_in_new
                  </span>
                </div>
                <h2 className="font-headline text-headline-sm text-on-surface">
                  {fact.title}
                </h2>
                <p className="font-body text-body-md text-on-surface-variant text-pretty">
                  {fact.summary}
                </p>
              </div>
              <span className="font-label text-label-sm text-primary">
                Click to explore more
              </span>
            </article>
          ))}
        </section>
      </main>

      {/* Explore More Fact Modal */}
      <FactModal fact={selectedFact} onClose={() => setSelectedFact(null)} />
    </div>
  );
}
