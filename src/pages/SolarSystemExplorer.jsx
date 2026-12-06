import { useState, useRef, useEffect } from 'react';
import { Play, Pause } from 'lucide-react';
import { useReducedMotion } from 'framer-motion';
import Navbar from '../components/Navbar';
import SpaceBackground from '../components/SpaceBackground';
import PlanetImage from '../components/PlanetImage';
import PlanetDrawer from '../components/PlanetDrawer';
import { planets, PLANET_ORDER, CELESTIAL_ORDER } from '../data/planets';

const ORBIT_RADII = {
  mercury: 95,
  venus: 135,
  earth: 180,
  mars: 225,
  jupiter: 285,
  saturn: 350,
  uranus: 405,
  neptune: 455,
};

export default function SolarSystemExplorer() {
  const prefersReducedMotion = useReducedMotion();
  const [selectedKey, setSelectedKey] = useState(null);
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [isOrbiting, setIsOrbiting] = useState(true);
  const [angles, setAngles] = useState(() => {
    const initial = {};
    for (const key of PLANET_ORDER) {
      initial[key] = planets[key].initialAngle;
    }
    return initial;
  });

  const draggingRef = useRef(false);
  const startRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    if (!isOrbiting || prefersReducedMotion) return undefined;
    let rafId;
    let lastTime = performance.now();

    const tick = (now) => {
      const dt = (now - lastTime) / 1000;
      lastTime = now;
      setAngles((prev) => {
        const next = { ...prev };
        for (const key of PLANET_ORDER) {
          const speed = 360 / (planets[key].orbitDuration * 1.4);
          next[key] = (prev[key] + speed * dt) % 360;
        }
        return next;
      });
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isOrbiting, prefersReducedMotion]);

  const handleZoomIn = () => setZoom((z) => Math.min(1.8, +(z + 0.15).toFixed(2)));
  const handleZoomOut = () => setZoom((z) => Math.max(0.65, +(z - 0.15).toFixed(2)));
  const handleResetView = () => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
    setSelectedKey(null);
  };

  const handlePointerDown = (e) => {
    if (e.target.closest('button')) return;
    draggingRef.current = true;
    startRef.current = { x: e.clientX - pan.x, y: e.clientY - pan.y };
  };

  const handlePointerMove = (e) => {
    if (!draggingRef.current) return;
    setPan({
      x: e.clientX - startRef.current.x,
      y: e.clientY - startRef.current.y,
    });
  };

  const handlePointerUp = () => {
    draggingRef.current = false;
  };

  const handleWheel = (e) => {
    const delta = e.deltaY < 0 ? 0.08 : -0.08;
    setZoom((z) => Math.min(1.8, Math.max(0.65, +(z + delta).toFixed(2))));
  };

  const selectedPlanet = selectedKey ? planets[selectedKey] : null;

  return (
    <div
      className="relative min-h-screen flex flex-col justify-between overflow-hidden bg-background"
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerLeave={handlePointerUp}
    >
      {/* Background Nebula & Starfield */}
      <SpaceBackground
        count={80}
        twinkle={false}
        radialClass="bg-[radial-gradient(circle_at_45%_50%,rgba(241,160,43,0.08)_0%,rgba(56,189,248,0.06)_30%,rgba(8,13,30,1)_75%)]"
      />

      {/* Shared Top Navigation Shell */}
      <Navbar
        rightContent={
          <div className="hidden sm:flex items-center gap-gutter-sm px-gutter-md py-2 rounded-full bg-surface-container/75 backdrop-blur-md border border-outline-variant/60">
            <span className="font-mono text-mono-sm text-primary tabular-nums">
              ZOOM {Math.round(zoom * 100)}%
            </span>
          </div>
        }
      />

      {/* Main Interactive Solar System Viewport */}
      <main className="relative z-10 flex-1 flex items-center justify-center px-gutter-md py-gutter-lg overflow-hidden">
        {/* Left HUD: Zoom, Reset & Orbit Controls */}
        <aside className="absolute left-gutter-md md:left-gutter-xl top-gutter-md z-30 flex flex-col gap-gutter-sm">
          <div className="flex flex-col gap-gutter-xs p-gutter-xs rounded-full bg-surface-container/80 backdrop-blur-md border border-outline-variant">
            <button
              type="button"
              onClick={handleZoomIn}
              aria-label="Zoom in"
              className="inline-flex items-center justify-center w-10 h-10 rounded-full text-on-surface hover:bg-surface-container-high hover:text-primary transition-colors duration-state-change cursor-pointer"
            >
              <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">
                zoom_in
              </span>
            </button>
            <button
              type="button"
              onClick={handleZoomOut}
              aria-label="Zoom out"
              className="inline-flex items-center justify-center w-10 h-10 rounded-full text-on-surface hover:bg-surface-container-high hover:text-primary transition-colors duration-state-change cursor-pointer"
            >
              <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">
                zoom_out
              </span>
            </button>
            <button
              type="button"
              onClick={handleResetView}
              aria-label="Reset view"
              className="inline-flex items-center justify-center w-10 h-10 rounded-full text-on-surface hover:bg-surface-container-high hover:text-primary transition-colors duration-state-change cursor-pointer"
            >
              <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">
                restart_alt
              </span>
            </button>
            <button
              type="button"
              onClick={() => setIsOrbiting((o) => !o)}
              aria-label={isOrbiting ? 'Pause orbital motion' : 'Resume orbital motion'}
              title={isOrbiting ? 'Pause orbits' : 'Play orbits'}
              className="inline-flex items-center justify-center w-10 h-10 rounded-full text-on-surface hover:bg-surface-container-high hover:text-primary transition-colors duration-state-change cursor-pointer"
            >
              {isOrbiting && !prefersReducedMotion ? (
                <Pause className="w-4 h-4" />
              ) : (
                <Play className="w-4 h-4" />
              )}
            </button>
          </div>

          <button
            type="button"
            onClick={handleResetView}
            className="hidden md:inline-flex items-center gap-gutter-xs px-gutter-md py-2 rounded-full bg-surface-container/80 backdrop-blur-md border border-outline-variant text-on-surface font-label text-label-sm hover:border-primary hover:text-primary transition-colors duration-state-change cursor-pointer"
          >
            <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
              center_focus_strong
            </span>
            <span>Reset View</span>
          </button>
        </aside>

        {/* Interactive Orrery Stage */}
        <div
          onPointerDown={handlePointerDown}
          onWheel={handleWheel}
          className="relative w-full max-w-6xl min-h-[540px] md:min-h-[640px] flex items-center justify-center cursor-grab active:cursor-grabbing select-none"
        >
          <div
            className="relative w-[920px] h-[620px] flex items-center justify-center transition-transform duration-300 ease-surface-enter"
            style={{
              transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
            }}
          >
            {/* Orbital Rings */}
            {PLANET_ORDER.map((key) => {
              const r = ORBIT_RADII[key];
              const isSelected = selectedKey === key;
              const ringBorder = isSelected
                ? 'border-primary/70 shadow-[0_0_16px_rgba(56,189,248,0.2)]'
                : key === 'earth'
                  ? 'border-primary/35'
                  : key === 'saturn'
                    ? 'border-secondary/35'
                    : 'border-outline-variant/35';

              return (
                <div
                  key={`ring-${key}`}
                  className={`pointer-events-none absolute rounded-full border transition-colors duration-state-change ${ringBorder}`}
                  style={{ width: `${r * 2}px`, height: `${r * 2}px` }}
                />
              );
            })}

            {/* Central Sun */}
            <button
              type="button"
              onClick={() => setSelectedKey('sun')}
              aria-label="Inspect Sun"
              aria-pressed={selectedKey === 'sun'}
              style={{
                left: '50%',
                top: '50%',
                transform: `translate(-50%, -50%) scale(${selectedKey === 'sun' ? 1.15 : 1})`,
              }}
              className={`group absolute ${planets.sun.sizeClass} rounded-full transition-transform duration-state-change hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tertiary cursor-pointer z-20`}
            >
              <PlanetImage
                src={planets.sun.img}
                alt="The Sun"
                className="w-full h-full"
                style={{ boxShadow: `0 0 64px ${planets.sun.glowColor}` }}
              />
              <span
                className={`pointer-events-none absolute -bottom-7 left-1/2 -translate-x-1/2 px-2 py-0.5 rounded-full bg-surface-container/90 border font-label text-label-sm whitespace-nowrap ${
                  selectedKey === 'sun'
                    ? 'border-tertiary text-tertiary'
                    : 'border-outline-variant text-tertiary'
                }`}
              >
                Sun
              </span>
            </button>

            {/* 8 Orbiting Planets */}
            {PLANET_ORDER.map((key) => {
              const p = planets[key];
              const radius = ORBIT_RADII[key];
              const rad = (angles[key] * Math.PI) / 180;
              const x = Math.cos(rad) * radius;
              const y = Math.sin(rad) * radius;
              const isSelected = selectedKey === key;

              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setSelectedKey(key)}
                  aria-label={`Inspect ${p.name}`}
                  aria-pressed={isSelected}
                  style={{
                    left: `calc(50% + ${x.toFixed(2)}px)`,
                    top: `calc(50% + ${y.toFixed(2)}px)`,
                    transform: `translate(-50%, -50%) scale(${isSelected ? 1.24 : 1})`,
                  }}
                  className={`group absolute ${p.sizeClass} rounded-full transition-transform duration-state-change hover:scale-[1.18] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer ${
                    isSelected ? 'z-30 ring-2 ring-primary ring-offset-2 ring-offset-background' : 'z-20'
                  }`}
                >
                  <PlanetImage
                    src={p.img}
                    alt={p.name}
                    className="w-full h-full"
                    style={{ boxShadow: `0 0 24px ${p.glowColor}` }}
                  />
                  <span
                    className={`pointer-events-none absolute -bottom-6 left-1/2 -translate-x-1/2 px-2 py-0.5 rounded-full bg-surface-container/90 border font-label text-label-sm whitespace-nowrap ${
                      isSelected || key === 'earth'
                        ? 'border-primary/60 text-primary'
                        : 'border-outline-variant text-on-surface'
                    }`}
                  >
                    {p.shortName}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Slide-Over Planet Details Drawer */}
        <PlanetDrawer planet={selectedPlanet} onClose={() => setSelectedKey(null)} />
      </main>

      {/* Bottom Planet Navigation Dock */}
      <footer className="relative z-30 w-full max-w-7xl mx-auto px-gutter-md md:px-gutter-xl pb-gutter-lg">
        <div className="flex items-center justify-between gap-gutter-md p-gutter-sm rounded-full bg-surface-container/80 backdrop-blur-md border border-outline-variant overflow-x-auto">
          <div className="flex items-center gap-gutter-xs mx-auto">
            {CELESTIAL_ORDER.map((key) => {
              const p = planets[key];
              const isSelected = selectedKey === key;
              const isSun = key === 'sun';
              return (
                <button
                  key={`dock-${key}`}
                  type="button"
                  onClick={() => setSelectedKey(key)}
                  aria-pressed={isSelected}
                  className={`px-gutter-md py-1.5 rounded-full font-label text-label-sm whitespace-nowrap transition-colors duration-state-change cursor-pointer ${
                    isSelected
                      ? isSun
                        ? 'bg-tertiary text-on-tertiary border border-tertiary'
                        : 'bg-primary text-on-primary border border-primary'
                      : isSun
                        ? 'bg-surface-container-high border border-outline-variant text-tertiary hover:border-tertiary'
                        : 'bg-surface-container-high border border-outline-variant text-on-surface hover:border-primary hover:text-primary'
                  }`}
                >
                  {p.shortName}
                </button>
              );
            })}
          </div>
        </div>
      </footer>
    </div>
  );
}
