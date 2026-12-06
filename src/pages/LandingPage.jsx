import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import Navbar from '../components/Navbar';
import SpaceBackground from '../components/SpaceBackground';
import PlanetImage from '../components/PlanetImage';
import { planets } from '../data/planets';

export default function LandingPage() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="relative min-h-screen flex flex-col justify-between overflow-hidden bg-background">
      {/* Deep Space Starfield & Animated Solar System Background */}
      <SpaceBackground
        count={90}
        twinkle
        radialClass="bg-[radial-gradient(circle_at_50%_50%,rgba(56,189,248,0.10)_0%,rgba(14,19,36,0.4)_45%,rgba(8,13,30,1)_85%)]"
      />

      {/* Concentric Orbital System centered behind hero */}
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden"
        aria-hidden="true"
      >
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[980px] h-[980px] flex items-center justify-center opacity-85 scale-[0.55] sm:scale-75 lg:scale-100">
          {/* Central Glowing Sun */}
          <div className="relative w-28 h-28 rounded-full shadow-[0_0_80px_rgba(241,160,43,0.45)]">
            <PlanetImage
              src={planets.sun.img}
              alt=""
              className="w-full h-full opacity-90"
            />
          </div>

          {/* Orbit Ring 1: Mercury & Venus */}
          <div className="absolute w-[300px] h-[300px] rounded-full border border-outline-variant/30 animate-orbit-fast">
            <PlanetImage
              src={planets.mercury.img}
              alt=""
              className="absolute -top-3 left-1/2 -translate-x-1/2 w-6 h-6 shadow-[0_0_12px_rgba(142,213,255,0.3)]"
            />
            <PlanetImage
              src={planets.venus.img}
              alt=""
              className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-8 h-8 shadow-[0_0_16px_rgba(255,193,118,0.35)]"
            />
          </div>

          {/* Orbit Ring 2: Earth & Mars */}
          <div className="absolute w-[480px] h-[480px] rounded-full border border-primary/25 animate-orbit-med">
            <PlanetImage
              src={planets.earth.img}
              alt=""
              className="absolute top-1/2 -right-6 -translate-y-1/2 w-12 h-12 shadow-[0_0_24px_rgba(56,189,248,0.45)]"
            />
            <PlanetImage
              src={planets.mars.img}
              alt=""
              className="absolute bottom-6 left-12 w-9 h-9 shadow-[0_0_18px_rgba(255,193,118,0.35)]"
            />
          </div>

          {/* Orbit Ring 3: Jupiter & Saturn */}
          <div className="absolute w-[720px] h-[720px] rounded-full border border-secondary/25 animate-orbit-slow">
            <PlanetImage
              src={planets.saturn.img}
              alt=""
              className="absolute -top-10 left-1/3 w-24 h-24 shadow-[0_0_32px_rgba(255,193,118,0.3)]"
            />
            <PlanetImage
              src={planets.jupiter.img}
              alt=""
              className="absolute bottom-12 right-16 w-20 h-20 shadow-[0_0_28px_rgba(255,193,118,0.28)]"
            />
          </div>

          {/* Orbit Ring 4: Uranus & Neptune */}
          <div className="absolute w-[940px] h-[940px] rounded-full border border-outline-variant/20 animate-orbit-fast">
            <PlanetImage
              src={planets.neptune.img}
              alt=""
              className="absolute top-1/4 -left-7 w-14 h-14 shadow-[0_0_24px_rgba(56,189,248,0.45)]"
            />
            <PlanetImage
              src={planets.uranus.img}
              alt=""
              className="absolute bottom-1/4 -right-6 w-12 h-12 shadow-[0_0_20px_rgba(142,213,255,0.4)]"
            />
          </div>
        </div>
      </div>

      {/* Top Navigation */}
      <Navbar
        rightContent={
          <Link
            to="/explorer"
            className="hidden sm:inline-flex items-center gap-gutter-sm px-gutter-md py-2 rounded-full bg-surface-container/80 backdrop-blur-md border border-outline-variant text-on-surface font-label text-label-sm hover:border-primary hover:text-primary transition-colors duration-state-change"
          >
            <span>Launch Explorer</span>
            <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
              arrow_forward
            </span>
          </Link>
        }
      />

      {/* Hero Content */}
      <main className="relative z-10 flex-1 flex flex-col items-center justify-center text-center px-gutter-md md:px-gutter-xl py-section">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl mx-auto flex flex-col items-center gap-gutter-lg p-gutter-lg sm:p-gutter-xl md:p-section rounded-xl bg-surface-container-lowest/55 backdrop-blur-md border border-outline-variant/40 shadow-[0_0_60px_rgba(8,13,30,0.9)]"
        >
          <span className="inline-flex items-center gap-gutter-xs px-gutter-md py-1.5 rounded-full bg-surface-container/80 border border-primary/30 font-mono text-mono-sm text-primary uppercase">
            <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
              public
            </span>
            Interactive Solar Observatory
          </span>

          <h1 className="font-display text-display-xl-mobile md:text-display-xl text-on-surface tracking-tight text-balance">
            EXPLORE THE UNIVERSE
          </h1>

          <p className="font-body text-body-lg text-on-surface-variant max-w-xl text-pretty">
            Discover the mysteries beyond our world. Navigate real-time planetary orbits, inspect atmospheric telemetry, and compare worlds across our solar system.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-gutter-md pt-gutter-sm">
            <Link
              to="/explorer"
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-3.5 rounded-full bg-primary text-on-primary font-label text-label-lg shadow-[0_0_28px_rgba(56,189,248,0.35)] transition-transform duration-state-change ease-state-change hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-container active:scale-95"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                rocket_launch
              </span>
              <span>Explore Universe</span>
            </Link>

            <Link
              to="/compare"
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3.5 rounded-full bg-surface-container/80 backdrop-blur-md border border-outline-variant text-on-surface font-label text-label-lg transition-colors duration-state-change hover:bg-surface-container-high hover:border-secondary hover:text-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
            >
              <span>Planet Comparison</span>
            </Link>
          </div>
        </motion.div>
      </main>

      {/* Bottom Observatory Telemetry Strip */}
      <footer className="relative z-10 w-full max-w-7xl mx-auto px-gutter-md md:px-gutter-xl py-gutter-lg">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-gutter-md p-gutter-md rounded-lg bg-surface-container/65 backdrop-blur-md border border-outline-variant/40">
          <div className="flex flex-col gap-gutter-xs px-gutter-sm">
            <span className="font-label text-label-sm text-on-surface-variant uppercase">
              Central Star
            </span>
            <span className="font-mono text-mono-lg text-tertiary tabular-nums">
              1 Sun (G2V)
            </span>
          </div>
          <div className="flex flex-col gap-gutter-xs px-gutter-sm">
            <span className="font-label text-label-sm text-on-surface-variant uppercase">
              Major Worlds
            </span>
            <span className="font-mono text-mono-lg text-primary tabular-nums">
              8 Planets
            </span>
          </div>
          <div className="flex flex-col gap-gutter-xs px-gutter-sm">
            <span className="font-label text-label-sm text-on-surface-variant uppercase">
              Known Moons
            </span>
            <span className="font-mono text-mono-lg text-secondary tabular-nums">
              290+ Moons
            </span>
          </div>
          <div className="flex flex-col gap-gutter-xs px-gutter-sm">
            <span className="font-label text-label-sm text-on-surface-variant uppercase">
              System Age
            </span>
            <span className="font-mono text-mono-lg text-on-surface tabular-nums">
              4.57B Years
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
