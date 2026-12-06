import { Link, useParams, useSearchParams, useNavigate } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import Navbar from '../components/Navbar';
import PlanetImage from '../components/PlanetImage';
import { planets, PLANET_ORDER } from '../data/planets';

export default function PlanetDetails() {
  const { planetId } = useParams();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const prefersReducedMotion = useReducedMotion();

  const candidate = (planetId || searchParams.get('planet') || 'saturn').toLowerCase();
  const activeKey = PLANET_ORDER.includes(candidate) ? candidate : 'saturn';
  const planet = planets[activeKey];

  const currentIndex = PLANET_ORDER.indexOf(activeKey);
  const prevKey = PLANET_ORDER[(currentIndex - 1 + PLANET_ORDER.length) % PLANET_ORDER.length];
  const nextKey = PLANET_ORDER[(currentIndex + 1) % PLANET_ORDER.length];

  return (
    <div className="relative min-h-screen flex flex-col justify-between overflow-x-hidden bg-background">
      {/* Subtle Atmospheric Glow */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_28%_48%,rgba(142,213,255,0.09)_0%,rgba(14,19,36,0.5)_45%,rgba(8,13,30,1)_85%)]"
        aria-hidden="true"
      />

      {/* Contextual Header + Shared Nav */}
      <Navbar
        leftContent={
          <Link
            to="/explorer"
            className="inline-flex items-center gap-gutter-sm px-gutter-md py-2 rounded-full bg-surface-container/80 backdrop-blur-md border border-outline-variant text-on-surface font-label text-label-sm hover:border-primary hover:text-primary transition-colors duration-state-change"
          >
            <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
              arrow_back
            </span>
            <span>Back to Solar System</span>
          </Link>
        }
        rightContent={
          <Link
            to={`/compare?a=${activeKey}`}
            className="hidden sm:inline-flex items-center gap-gutter-sm px-gutter-md py-2 rounded-full bg-primary text-on-primary font-label text-label-sm hover:scale-105 transition-transform duration-state-change"
          >
            <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
              compare_arrows
            </span>
            <span>Compare Planet</span>
          </Link>
        }
      />

      {/* Planet Switcher Bar */}
      <div className="relative z-20 w-full max-w-7xl mx-auto px-gutter-md md:px-gutter-xl pb-gutter-md">
        <div className="flex items-center gap-gutter-xs overflow-x-auto pb-1">
          {PLANET_ORDER.map((key) => {
            const p = planets[key];
            const isActive = key === activeKey;
            return (
              <button
                key={key}
                type="button"
                onClick={() => navigate(`/planet/${key}`)}
                aria-pressed={isActive}
                className={
                  isActive
                    ? 'px-gutter-md py-1.5 rounded-full bg-primary text-on-primary font-label text-label-sm whitespace-nowrap cursor-pointer'
                    : 'px-gutter-md py-1.5 rounded-full bg-surface-container/80 border border-outline-variant text-on-surface-variant font-label text-label-sm hover:border-primary hover:text-primary whitespace-nowrap cursor-pointer transition-colors'
                }
              >
                {p.name}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main 2-Column Planet Detail Stage */}
      <main className="relative z-10 flex-1 w-full max-w-7xl mx-auto px-gutter-md md:px-gutter-xl py-gutter-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
        {/* Left: Large Glowing Planetary Visual */}
        <motion.section
          key={`visual-${activeKey}`}
          initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-5 flex flex-col items-center justify-center relative py-gutter-lg"
        >
          <div className="relative w-64 h-64 sm:w-72 sm:h-72 md:w-96 md:h-96 flex items-center justify-center">
            <div className="pointer-events-none absolute inset-0 rounded-full border border-primary/25 scale-110" />
            <div className="pointer-events-none absolute inset-0 rounded-full border border-secondary/20 scale-125" />
            <PlanetImage
              src={planet.img}
              alt={planet.name}
              className="animate-float-slow w-full h-full"
              style={{ boxShadow: `0 0 80px ${planet.glowColor}` }}
            />
          </div>

          <div className="mt-gutter-lg flex items-center gap-gutter-sm">
            <span className="inline-flex items-center gap-gutter-xs px-gutter-md py-1.5 rounded-full bg-surface-container-high border border-secondary/40 text-secondary font-label text-label-sm">
              <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                public
              </span>
              <span>{planet.type}</span>
            </span>
            <span className="px-gutter-md py-1.5 rounded-full bg-surface-container/80 border border-outline-variant font-mono text-mono-sm text-primary">
              {planet.orderLabel}
            </span>
          </div>
        </motion.section>

        {/* Right: Planetary Dossier, Telemetry & Interesting Facts */}
        <motion.section
          key={`dossier-${activeKey}`}
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-7 flex flex-col gap-gutter-lg"
        >
          <div className="flex flex-col gap-gutter-sm">
            <span className="font-label text-label-sm text-primary uppercase tracking-wider">
              {planet.subtitle}
            </span>
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface">
              {planet.name}
            </h1>
            <p className="font-body text-body-lg text-on-surface-variant max-w-prose text-pretty">
              {planet.description}
            </p>
          </div>

          {/* Telemetry Metric Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-gutter-md">
            <article className="rounded-lg bg-surface-container/80 backdrop-blur-md border border-outline-variant p-gutter-md flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm text-on-surface-variant">
                Distance from Sun
              </span>
              <span className="font-mono text-mono-lg text-primary tabular-nums">
                {planet.distanceLabel}
              </span>
            </article>
            <article className="rounded-lg bg-surface-container/80 backdrop-blur-md border border-outline-variant p-gutter-md flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm text-on-surface-variant">
                Diameter
              </span>
              <span className="font-mono text-mono-lg text-on-surface tabular-nums">
                {planet.diameterLabel}
              </span>
            </article>
            <article className="rounded-lg bg-surface-container/80 backdrop-blur-md border border-outline-variant p-gutter-md flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm text-on-surface-variant">
                {planet.temperatureType}
              </span>
              <span className="font-mono text-mono-lg text-tertiary tabular-nums">
                {planet.temperatureLabel}
              </span>
            </article>
            <article className="rounded-lg bg-surface-container/80 backdrop-blur-md border border-outline-variant p-gutter-md flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm text-on-surface-variant">
                Orbital Period
              </span>
              <span className="font-mono text-mono-lg text-on-surface tabular-nums">
                {planet.orbitalLabel}
              </span>
            </article>
            <article className="rounded-lg bg-surface-container/80 backdrop-blur-md border border-outline-variant p-gutter-md flex flex-col gap-gutter-xs col-span-2 sm:col-span-2">
              <span className="font-label text-label-sm text-on-surface-variant">
                Number of Moons
              </span>
              <span className="font-mono text-mono-lg text-secondary tabular-nums">
                {planet.moonsLabel}
              </span>
            </article>
          </div>

          {/* Interesting Facts Card */}
          <article className="rounded-lg bg-surface-container/80 backdrop-blur-md border border-outline-variant p-gutter-lg flex flex-col gap-gutter-md">
            <header className="flex items-center gap-gutter-sm">
              <span className="material-symbols-outlined text-primary text-headline-sm" aria-hidden="true">
                auto_awesome
              </span>
              <h2 className="font-headline text-headline-sm text-on-surface">
                Interesting Facts
              </h2>
            </header>
            <ul className="flex flex-col gap-gutter-sm font-body text-body-md text-on-surface-variant">
              {planet.facts.map((fact, idx) => (
                <li key={idx} className="flex items-start gap-gutter-sm">
                  <span
                    className="material-symbols-outlined text-primary text-title-md mt-0.5 shrink-0"
                    aria-hidden="true"
                  >
                    flare
                  </span>
                  <span>{fact}</span>
                </li>
              ))}
            </ul>
          </article>

          {/* Previous / Next Planet Navigation */}
          <div className="flex items-center justify-between gap-gutter-md pt-gutter-sm">
            <Link
              to={`/planet/${prevKey}`}
              className="inline-flex items-center gap-gutter-sm px-gutter-md py-2.5 rounded-full bg-surface-container/80 backdrop-blur-md border border-outline-variant text-on-surface font-label text-label-sm hover:border-primary hover:text-primary transition-colors duration-state-change"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Previous: {planets[prevKey].name}</span>
            </Link>

            <Link
              to={`/planet/${nextKey}`}
              className="inline-flex items-center gap-gutter-sm px-gutter-md py-2.5 rounded-full bg-surface-container/80 backdrop-blur-md border border-outline-variant text-on-surface font-label text-label-sm hover:border-primary hover:text-primary transition-colors duration-state-change"
            >
              <span>Next: {planets[nextKey].name}</span>
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </motion.section>
      </main>
    </div>
  );
}
