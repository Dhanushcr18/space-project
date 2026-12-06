import { planets } from './planets';

export const spaceFacts = [
  {
    id: 'mercury-ice',
    planetKey: 'mercury',
    planet: planets.mercury.name,
    cat: 'terrestrial',
    catLabel: 'Terrestrial',
    img: planets.mercury.img,
    title: 'Ice in Eternal Shadow',
    summary: 'Despite extreme daytime heat of 430 °C, Mercury’s polar craters harbor frozen water.',
    detail:
      'Because Mercury has virtually no axial tilt (0.03°), sunlight never reaches the floors of deep impact craters near its north and south poles, keeping temperatures below -170 °C and preserving ancient water ice.',
  },
  {
    id: 'venus-day',
    planetKey: 'venus',
    planet: planets.venus.name,
    cat: 'terrestrial',
    catLabel: 'Terrestrial',
    img: planets.venus.img,
    title: 'A Day Longer Than Its Year',
    summary: 'Venus takes 243 Earth days to rotate once, yet orbits the Sun in 224.7 Earth days.',
    detail:
      'Because Venus spins extraordinarily slowly—and in the opposite direction of most planets—a sidereal day on Venus lasts longer than an entire Venusian year, and the Sun rises in the west.',
  },
  {
    id: 'earth-velocity',
    planetKey: 'earth',
    planet: planets.earth.name,
    cat: 'terrestrial',
    catLabel: 'Terrestrial',
    img: planets.earth.img,
    title: 'Cosmic Speed Through Space',
    summary: 'Earth hurtles around the Sun at 107,000 km/h while our magnetosphere shields the biosphere.',
    detail:
      'Our planet completes a 940-million-kilometer orbit every 365.25 days. Meanwhile, Earth’s liquid iron outer core generates a geomagnetic field that deflects charged solar wind particles.',
  },
  {
    id: 'mars-olympus',
    planetKey: 'mars',
    planet: planets.mars.name,
    cat: 'terrestrial',
    catLabel: 'Terrestrial',
    img: planets.mars.img,
    title: 'Olympus Mons Shield Volcano',
    summary: 'Standing 21.9 km tall, Mars hosts the tallest planetary mountain in our solar system.',
    detail:
      'Without moving tectonic plates on Mars, a single volcanic hotspot poured lava into the same spot for millions of years, building a peak nearly three times Mount Everest.',
  },
  {
    id: 'jupiter-storm',
    planetKey: 'jupiter',
    planet: planets.jupiter.name,
    cat: 'gas',
    catLabel: 'Gas Giant',
    img: planets.jupiter.img,
    title: 'The 300-Year Great Red Spot',
    summary: 'A persistent anticyclonic storm wider than Earth raging across Jupiter’s southern clouds.',
    detail:
      'Driven by high-speed jet streams and lacking a solid surface to create friction, Jupiter’s Great Red Spot has been continuously observed since the 17th century.',
  },
  {
    id: 'saturn-hex',
    planetKey: 'saturn',
    planet: planets.saturn.name,
    cat: 'gas',
    catLabel: 'Gas Giant',
    img: planets.saturn.img,
    title: 'Hexagonal Polar Jet Stream',
    summary: 'A six-sided atmospheric wave 29,000 km wide circles Saturn’s north pole.',
    detail:
      'First photographed by Voyager and studied in detail by Cassini, this geometric cloud pattern rotates in sync with Saturn’s radio emissions and could fit two Earths inside.',
  },
  {
    id: 'uranus-tilt',
    planetKey: 'uranus',
    planet: planets.uranus.name,
    cat: 'ice',
    catLabel: 'Ice Giant',
    img: planets.uranus.img,
    title: 'Rolling on Its Side',
    summary: 'Tilted 98 degrees, Uranus orbits the Sun like a rolling sphere rather than a spinning top.',
    detail:
      'Likely caused by a colossal protoplanetary collision early in solar system history, this tilt gives each Uranian pole 42 straight years of daylight followed by 42 years of night.',
  },
  {
    id: 'neptune-winds',
    planetKey: 'neptune',
    planet: planets.neptune.name,
    cat: 'ice',
    catLabel: 'Ice Giant',
    img: planets.neptune.img,
    title: 'Supersonic Methane Winds',
    summary: 'Neptune’s winds whip frozen methane clouds at speeds exceeding 2,100 km/h.',
    detail:
      'Despite receiving 900 times less sunlight than Earth, Neptune radiates more than twice as much internal heat as it absorbs, powering the fastest sustained winds in the solar system.',
  },
];
