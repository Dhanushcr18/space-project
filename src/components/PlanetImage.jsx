import { useState } from 'react';

export default function PlanetImage({
  src,
  alt,
  className = '',
  style,
  fallbackColor = '#8ED5FF',
}) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`rounded-full flex items-center justify-center border border-outline-variant/60 ${className}`}
        style={{
          background: `radial-gradient(circle at 35% 35%, ${fallbackColor}, #0E1324 80%)`,
          ...style,
        }}
      />
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      draggable={false}
      onError={() => setFailed(true)}
      className={`rounded-full object-cover mix-blend-screen ${className}`}
      style={style}
    />
  );
}
