import { useState, useRef } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowLeftRight, RotateCcw } from 'lucide-react';
import Navbar from '../components/Navbar';
import SpaceBackground from '../components/SpaceBackground';
import PlanetImage from '../components/PlanetImage';
import ComparisonChart from '../components/ComparisonChart';
import { planets, PLANET_ORDER } from '../data/planets';

export default function PlanetComparison() {
  const [searchParams] = useSearchParams();
  const initialA = searchParams.get('a');
  const validInitialA = PLANET_ORDER.includes(initialA) ? initialA : 'earth';
  const validInitialB = validInitialA === 'jupiter' ? 'saturn' : 'jupiter';

  const [planetAKey, setPlanetAKey] = useState(validInitialA);
  const [planetBKey, setPlanetBKey] = useState(validInitialB);
  const [highlightPulse, setHighlightPulse] = useState(false);
  const chartsRef = useRef(null);

  const a = planets[planetAKey];
  const b = planets[planetBKey];
  const isSamePlanet = planetAKey === planetBKey;

  const handleCompare = () => {
    setHighlightPulse(true);
    setTimeout(() => setHighlightPulse(false), 600);
    chartsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  };

  const handleReset = () => {
    setPlanetAKey('earth');
    setPlanetBKey('jupiter');
  };

  const handleSwap = () => {
    setPlanetAKey(planetBKey);
    setPlanetBKey(planetAKey);
  };

  // Calculations
  const maxKm = Math.max(a.diameter, b.diameter);
  const sizeRatio = (Math.max(a.diameter, b.diameter) / Math.min(a.diameter, b.diameter)).toFixed(2);

  const maxDist = Math.max(a.distanceFromSun, b.distanceFromSun);
  const distRatio = (
    Math.max(a.distanceFromSun, b.distanceFromSun) /
    Math.min(a.distanceFromSun, b.distanceFromSun)
  ).toFixed(2);

  const kA = a.temperature + 273.15;
  const kB = b.temperature + 273.15;

  const maxOrb = Math.max(a.orbitalPeriod, b.orbitalPeriod);
  const orbRatio = (
    Math.max(a.orbitalPeriod, b.orbitalPeriod) /
    Math.min(a.orbitalPeriod, b.orbitalPeriod)
  ).toFixed(2);

  return (
    <div className="relative min-h-screen flex flex-col bg-background overflow-x-hidden">
      <SpaceBackground
        count={60}
        twinkle={false}
        radialClass="bg-[radial-gradient(circle_at_50%_20%,rgba(208,188,255,0.07)_0%,rgba(14,19,36,0.4)_45%,rgba(8,13,30,1)_85%)]"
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

      {/* Main Comparison Workspace */}
      <main className="relative z-10 flex-1 w-full max-w-7xl mx-auto px-gutter-md md:px-gutter-xl py-gutter-lg flex flex-col gap-gutter-xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-sm text-primary uppercase tracking-wider">
              Comparative Telemetry
            </span>
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface">
              Planet Comparison
            </h1>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-gutter-md">
            <p className="font-body text-body-md text-on-surface-variant max-w-md">
              Select any two worlds to compare their physical diameter, mean temperature, solar distance, and orbital period.
            </p>
          </div>
        </div>

        {/* Action Bar: Compare, Swap, Reset */}
        <div className="flex flex-wrap items-center justify-between gap-gutter-md">
          <div className="flex flex-wrap items-center gap-gutter-sm">
            <button
              type="button"
              onClick={handleCompare}
              className="inline-flex items-center gap-gutter-sm px-gutter-lg py-2.5 rounded-full bg-primary text-on-primary font-label text-label-sm hover:scale-105 transition-transform duration-state-change cursor-pointer"
            >
              <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                compare_arrows
              </span>
              <span>Compare Planets</span>
            </button>

            <button
              type="button"
              onClick={handleSwap}
              className="inline-flex items-center gap-gutter-sm px-gutter-md py-2.5 rounded-full bg-surface-container/80 backdrop-blur-md border border-outline-variant text-on-surface font-label text-label-sm hover:border-primary hover:text-primary transition-colors duration-state-change cursor-pointer"
            >
              <ArrowLeftRight className="w-4 h-4" />
              <span>Swap</span>
            </button>

            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-gutter-sm px-gutter-md py-2.5 rounded-full bg-surface-container/80 backdrop-blur-md border border-outline-variant text-on-surface-variant font-label text-label-sm hover:border-secondary hover:text-secondary transition-colors duration-state-change cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Reset Comparison</span>
            </button>
          </div>

          {isSamePlanet && (
            <span className="px-gutter-md py-1.5 rounded-full bg-tertiary-container/20 border border-tertiary/40 font-label text-label-sm text-tertiary">
              Select two different planets to compare ratios
            </span>
          )}
        </div>

        {/* Two-Planet Selector & Visual Stage */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-stretch">
          {/* Planet A Card */}
          <article className="rounded-lg bg-surface-container/80 backdrop-blur-md border border-primary/40 p-gutter-lg flex flex-col justify-between gap-gutter-md">
            <div className="flex items-center justify-between gap-gutter-md">
              <label htmlFor="selectA" className="font-label text-label-sm text-primary uppercase">
                Planet A
              </label>
              <select
                id="selectA"
                value={planetAKey}
                onChange={(e) => setPlanetAKey(e.target.value)}
                className="rounded-full bg-surface-container-high border border-outline-variant text-on-surface font-label text-label-sm px-gutter-md py-1.5 focus:border-primary focus:ring-0 cursor-pointer"
              >
                {PLANET_ORDER.map((key) => (
                  <option key={key} value={key}>
                    {planets[key].name}
                  </option>
                ))}
              </select>
            </div>
            <div className="flex items-center gap-gutter-lg py-gutter-sm">
              <PlanetImage
                src={a.img}
                alt={a.name}
                className="w-20 h-20 sm:w-24 sm:h-24 shrink-0"
                style={{ boxShadow: '0 0 28px rgba(56,189,248,0.4)' }}
              />
              <div className="flex flex-col gap-gutter-xs min-w-0">
                <h2 className="font-headline text-headline-lg text-on-surface truncate">
                  {a.name}
                </h2>
                <span className="font-label text-label-sm text-on-surface-variant">
                  {a.type} · {a.moons} {a.moons === 1 ? 'Moon' : 'Moons'}
                </span>
                <Link
                  to={`/planet/${planetAKey}`}
                  className="font-label text-label-sm text-primary hover:underline mt-1"
                >
                  View dossier →
                </Link>
              </div>
            </div>
          </article>

          {/* Planet B Card */}
          <article className="rounded-lg bg-surface-container/80 backdrop-blur-md border border-secondary/40 p-gutter-lg flex flex-col justify-between gap-gutter-md">
            <div className="flex items-center justify-between gap-gutter-md">
              <label htmlFor="selectB" className="font-label text-label-sm text-secondary uppercase">
                Planet B
              </label>
              <select
                id="selectB"
                value={planetBKey}
                onChange={(e) => setPlanetBKey(e.target.value)}
                className="rounded-full bg-surface-container-high border border-outline-variant text-on-surface font-label text-label-sm px-gutter-md py-1.5 focus:border-secondary focus:ring-0 cursor-pointer"
              >
                {PLANET_ORDER.map((key) => (
                  <option key={key} value={key}>
                    {planets[key].name}
                  </option>
                ))}
              </select>
            </div>
            <div className="flex items-center gap-gutter-lg py-gutter-sm">
              <PlanetImage
                src={b.img}
                alt={b.name}
                className="w-20 h-20 sm:w-24 sm:h-24 shrink-0"
                style={{ boxShadow: '0 0 28px rgba(208,188,255,0.4)' }}
              />
              <div className="flex flex-col gap-gutter-xs min-w-0">
                <h2 className="font-headline text-headline-lg text-on-surface truncate">
                  {b.name}
                </h2>
                <span className="font-label text-label-sm text-on-surface-variant">
                  {b.type} · {b.moons} {b.moons === 1 ? 'Moon' : 'Moons'}
                </span>
                <Link
                  to={`/planet/${planetBKey}`}
                  className="font-label text-label-sm text-secondary hover:underline mt-1"
                >
                  View dossier →
                </Link>
              </div>
            </div>
          </article>
        </section>

        {/* Visual Comparison Charts */}
        <section
          ref={chartsRef}
          className={`grid grid-cols-1 md:grid-cols-2 gap-gutter-lg transition-all duration-300 ${
            highlightPulse ? 'ring-2 ring-primary/50 rounded-xl p-1' : ''
          }`}
        >
          <ComparisonChart
            title="Equatorial Diameter"
            badge={`${sizeRatio}× ratio`}
            labelA={a.name}
            valueA={a.diameterLabel}
            percentA={Math.max(6, (a.diameter / maxKm) * 100)}
            labelB={b.name}
            valueB={b.diameterLabel}
            percentB={Math.max(6, (b.diameter / maxKm) * 100)}
          />

          <ComparisonChart
            title="Distance from Sun"
            badge={`${distRatio}× ratio`}
            labelA={a.name}
            valueA={a.distanceLabel}
            percentA={Math.max(6, (a.distanceFromSun / maxDist) * 100)}
            labelB={b.name}
            valueB={b.distanceLabel}
            percentB={Math.max(6, (b.distanceFromSun / maxDist) * 100)}
          />

          <ComparisonChart
            title="Mean Temperature"
            badge="Kelvin / Celsius"
            badgeTone="text-tertiary"
            labelA={a.name}
            subtitleA={a.temperatureType}
            valueA={a.temperatureLabel}
            percentA={Math.min(100, Math.max(8, (kA / 750) * 100))}
            labelB={b.name}
            subtitleB={b.temperatureType}
            valueB={b.temperatureLabel}
            percentB={Math.min(100, Math.max(8, (kB / 750) * 100))}
          />

          <ComparisonChart
            title="Orbital Period"
            badge={`${orbRatio}× ratio`}
            labelA={a.name}
            valueA={`${a.orbitalPeriod.toLocaleString()} days`}
            percentA={Math.max(6, (a.orbitalPeriod / maxOrb) * 100)}
            labelB={b.name}
            valueB={`${b.orbitalPeriod.toLocaleString()} days`}
            percentB={Math.max(6, (b.orbitalPeriod / maxOrb) * 100)}
          />
        </section>
      </main>
    </div>
  );
}
