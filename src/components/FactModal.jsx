import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import PlanetImage from './PlanetImage';

export default function FactModal({ fact, onClose }) {
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!fact) return undefined;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [fact, onClose]);

  return (
    <AnimatePresence>
      {fact && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="factModalTitle"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
          className="fixed inset-0 z-50 flex items-center justify-center p-gutter-md bg-scrim/75 backdrop-blur-sm"
        >
          <motion.div
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.95, y: 10 }}
            animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, scale: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.95, y: 10 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="w-full max-w-lg rounded-xl bg-surface-container border border-outline-variant p-gutter-lg md:p-gutter-xl flex flex-col gap-gutter-lg shadow-[0_0_60px_rgba(8,13,30,0.95)]"
          >
            <div className="flex items-center justify-between gap-gutter-md">
              <span className="px-gutter-md py-1 rounded-full bg-secondary-container text-on-secondary-container font-label text-label-sm">
                {fact.catLabel}
              </span>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close fact details"
                className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-surface-container-high border border-outline-variant text-on-surface hover:text-primary hover:border-primary transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  close
                </span>
              </button>
            </div>

            <div className="flex items-center gap-gutter-lg">
              <PlanetImage
                src={fact.img}
                alt={fact.planet}
                className="w-20 h-20 shrink-0"
              />
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-sm text-primary uppercase">
                  {fact.planet}
                </span>
                <h2 id="factModalTitle" className="font-headline text-headline-md text-on-surface">
                  {fact.title}
                </h2>
              </div>
            </div>

            <p className="font-body text-body-lg text-on-surface-variant text-pretty">
              {fact.detail}
            </p>

            <div className="flex items-center justify-between gap-gutter-md pt-gutter-sm">
              <Link
                to={`/planet/${fact.planetKey}`}
                onClick={onClose}
                className="inline-flex items-center gap-gutter-sm px-gutter-lg py-2.5 rounded-full bg-primary text-on-primary font-label text-label-lg hover:scale-105 transition-transform duration-state-change"
              >
                <span>Explore Planet</span>
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  arrow_forward
                </span>
              </Link>
              <button
                type="button"
                onClick={onClose}
                className="px-gutter-md py-2 rounded-full bg-surface-container-high border border-outline-variant text-on-surface-variant hover:text-on-surface font-label text-label-sm cursor-pointer"
              >
                Close
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
