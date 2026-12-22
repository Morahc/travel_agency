import { cn } from '@/lib/utils';

/*
 * The studio seal: a guilloché rosette, the fine interlaced linework printed on
 * passports, visas and banknotes. The geometry is generated once and rendered as
 * an SVG <symbol> (see <SealSymbol />) so every seal on the page shares one copy.
 */

const TAU = Math.PI * 2;
const SYMBOL_ID = 'oo-seal';
const TEXT_PATH_ID = 'oo-seal-text';
const INSCRIPTION = 'ODYSSEY OUTINGS · PRIVATE TRAVEL · LONDON · EST. 1998 · ';

type Band = { base: number; amplitude: number; lobes: number; lines: number; samples: number; harmonic: number };

const BANDS: Band[] = [
  { base: 56, amplitude: 13, lobes: 16, lines: 14, samples: 256, harmonic: 0.3 },
  { base: 31, amplitude: 9, lobes: 10, lines: 10, samples: 160, harmonic: 0.22 },
  { base: 12.5, amplitude: 4.5, lobes: 6, lines: 6, samples: 96, harmonic: 0 },
];

function bandPaths({ base, amplitude, lobes, lines, samples, harmonic }: Band) {
  return Array.from({ length: lines }, (_, line) => {
    const phase = (line / lines) * TAU;
    let d = '';
    for (let i = 0; i < samples; i++) {
      const t = (i / samples) * TAU;
      const r =
        base + amplitude * (Math.sin(lobes * t + phase) + harmonic * Math.sin(2 * lobes * t - phase));
      d += `${i === 0 ? 'M' : 'L'}${(r * Math.cos(t)).toFixed(1)} ${(r * Math.sin(t)).toFixed(1)}`;
    }
    return `${d}Z`;
  });
}

const ROSETTE = BANDS.flatMap(bandPaths);

const RINGS = [
  { r: 97, w: 0.9 },
  { r: 94.5, w: 0.5 },
  { r: 77.5, w: 0.5 },
  { r: 75, w: 0.9 },
];

/** Render once per page (the layout does this); <Seal /> instances reference it. */
export function SealSymbol() {
  return (
    <svg width='0' height='0' className='absolute' aria-hidden='true' focusable='false'>
      <symbol id={SYMBOL_ID} viewBox='-100 -100 200 200'>
        <path id={TEXT_PATH_ID} d='M0,-83 a83,83 0 1,1 0,166 a83,83 0 1,1 0,-166' fill='none' />
        <g fill='none' stroke='currentColor'>
          {RINGS.map(({ r, w }) => (
            <circle key={r} r={r} strokeWidth={w} vectorEffect='non-scaling-stroke' />
          ))}
          {ROSETTE.map((d, index) => (
            <path key={index} d={d} strokeWidth={0.55} vectorEffect='non-scaling-stroke' />
          ))}
        </g>
        <circle r={2.2} fill='currentColor' />
        <text
          fill='currentColor'
          fontSize={8.4}
          letterSpacing={1.6}
          style={{ fontFamily: 'var(--font-display)', fontWeight: 500 }}
        >
          <textPath href={`#${TEXT_PATH_ID}`} textLength={512} lengthAdjust='spacing'>
            {INSCRIPTION}
          </textPath>
        </text>
      </symbol>
    </svg>
  );
}

type SealProps = { className?: string; turning?: boolean };

export function Seal({ className, turning = false }: SealProps) {
  return (
    <svg
      viewBox='-100 -100 200 200'
      aria-hidden='true'
      focusable='false'
      className={cn('pointer-events-none select-none', turning && 'motion-safe:animate-seal-turn', className)}
    >
      <use href={`#${SYMBOL_ID}`} x={-100} y={-100} width={200} height={200} />
    </svg>
  );
}
