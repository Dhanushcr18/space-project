import { Link } from 'react-router-dom';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import PlanetImage from './PlanetImage';

export default function PlanetDrawer({ planet, onClose }) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <AnimatePresence>
      {planet && (
        <motion.aside
          key={planet.id}
          aria-label={`${planet.name} details`}
          initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, x: 40 }}
          animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, x: 0 }}
          exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, x: 40 }}
          transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
          className="fixed md:absolute inset-x-gutter-md md:inset-x-auto md:right-gutter-xl top-20 md:top-gutter-md bottom-gutter-md z-40 md:w-full md:max-w-md rounded-xl bg-surface-container/92 backdrop-blur-md border border-outline-variant p-gutter-lg flex flex-col justify-between gap-gutter-md overflow-y-auto shadow-[0_0_50px_rgba(8,13,30,0.95)]"
        >
          <div className="flex flex-col gap-gutter-md">
            <div className="flex items-center justify-between gap-gutter-sm">
              <button
                type="button"
                onClick={onClose}
                className="inline-flex items-center gap-gutter-xs px-gutter-md py-1.5 rounded-full bg-surface-container-high border border-outline-variant text-on-surface font-label text-label-sm hover:border-primary hover:text-primary transition-colors duration-state-change cursor-pointer"
              >
                <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                  arrow_back
                </span>
                <span>Back to Solar System</span>
              </button>
              <span className="px-gutter-md py-1 rounded-full bg-secondary-container text-on-secondary-container font-label text-label-sm whitespace-nowrap">
                {planet.type}
              </span>
            </div>

            <div className="flex items-center gap-gutter-lg pt-gutter-xs">
              <PlanetImage
                src={planet.img}
                alt={planet.name}
                className="w-20 h-20 md:w-24 md:h-24 shrink-0"
                style={{ boxShadow: `0 0 32px ${planet.glowColor}` }}
              />
              <div className="flex flex-col gap-gutter-xs min-w-0">
                <h2 className="font-headline text-headline-lg text-on-surface truncate">
                  {planet.name}
                </h2>
                <p className="font-label text-label-sm text-primary uppercase">
                  {planet.subtitle}
                </p>
              </div>
            </div>

            <p className="font-body text-body-md text-on-surface-variant text-pretty">
              {planet.description}
            </p>

            <div className="grid grid-cols-2 gap-gutter-sm">
              <div className="p-gutter-md rounded-md bg-surface-container-low/90 border border-outline-variant/60 flex flex-col gap-gutter-xs">
                <span className="font-label text-label-sm text-on-surface-variant">
                  Distance from Sun
                </span>
                <span className="font-mono text-mono-lg text-primary tabular-nums">
                  {planet.distanceLabel}
                </span>
              </div>
              <div className="p-gutter-md rounded-md bg-surface-container-low/90 border border-outline-variant/60 flex flex-col gap-gutter-xs">
                <span className="font-label text-label-sm text-on-surface-variant">
                  Diameter
                </span>
                <span className="font-mono text-mono-lg text-on-surface tabular-nums">
                  {planet.diameterLabel}
                </span>
              </div>
              <div className="p-gutter-md rounded-md bg-surface-container-low/90 border border-outline-variant/60 flex flex-col gap-gutter-xs">
                <span className="font-label text-label-sm text-on-surface-variant">
                  {planet.temperatureType}
                </span>
                <span className="font-mono text-mono-lg text-tertiary tabular-nums">
                  {planet.temperatureLabel}
                </span>
              </div>
              <div className="p-gutter-md rounded-md bg-surface-container-low/90 border border-outline-variant/60 flex flex-col gap-gutter-xs">
                <span className="font-label text-label-sm text-on-surface-variant">
                  Orbital Period
                </span>
                <span className="font-mono text-mono-lg text-on-surface tabular-nums">
                  {planet.orbitalLabel}
                </span>
              </div>
              <div className="col-span-2 p-gutter-md rounded-md bg-surface-container-low/90 border border-outline-variant/60 flex items-center justify-between">
                <span className="font-label text-label-sm text-on-surface-variant">
                  Known Moons
                </span>
                <span className="font-mono text-mono-lg text-secondary tabular-nums">
                  {planet.moons}
                </span>
              </div>
            </div>

            <div className="p-gutter-md rounded-md bg-surface-container-low/70 border border-outline-variant/50 flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm text-primary uppercase">
                Interesting Fact
              </span>
              <p className="font-body text-body-md text-on-surface-variant">{planet.fact}</p>
            </div>
          </div>

          <div className="flex items-center gap-gutter-sm pt-gutter-sm">
            {planet.id !== 'sun' ? (
              <Link
                to={`/planet/${planet.id}`}
                className="flex-1 inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-full bg-primary text-on-primary font-label text-label-lg hover:scale-[1.02] transition-transform duration-state-change"
              >
                <span>Open Full Details</span>
              </Link>
            ) : (
              <Link
                to="/compare"
                className="flex-1 inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-full bg-tertiary text-on-tertiary font-label text-label-lg hover:scale-[1.02] transition-transform duration-state-change"
              >
                <span>Compare Planets</span>
              </Link>
            )}
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
