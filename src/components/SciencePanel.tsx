import { useId } from 'react';
import type { GameItem, VisualMode } from '../game/types';

type SciencePanelProps = {
  visual: Extract<VisualMode, 'solar' | 'periodic' | 'anatomy'>;
  items: GameItem[];
  solvedIds: Set<string>;
  activeId?: string;
  reveal?: boolean;
  showReferenceLabels?: boolean;
  onSelectItem?: (item: GameItem) => void;
};

const periodicLegend = [
  ['alkali-metal', 'Alkali metals'],
  ['alkaline-earth-metal', 'Alkaline earth metals'],
  ['transition-metal', 'Transition metals'],
  ['post-transition-metal', 'Post-transition metals'],
  ['metalloid', 'Metalloids'],
  ['reactive-nonmetal', 'Reactive nonmetals'],
  ['halogen', 'Halogens'],
  ['noble-gas', 'Noble gases'],
  ['lanthanide', 'Lanthanides'],
  ['actinide', 'Actinides'],
] as const;

function publicAssetPath(path: string) {
  return `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`;
}

export function SciencePanel({ visual, items, solvedIds, activeId, reveal = false, showReferenceLabels = false, onSelectItem }: SciencePanelProps) {
  if (visual === 'solar') {
    return <SolarSystemPanel items={items} solvedIds={solvedIds} activeId={activeId} reveal={reveal} onSelectItem={onSelectItem} />;
  }
  if (visual === 'anatomy') {
    return <AnatomyPanel items={items} solvedIds={solvedIds} activeId={activeId} reveal={reveal} onSelectItem={onSelectItem} />;
  }
  return <PeriodicTablePanel items={items} solvedIds={solvedIds} reveal={reveal} showReferenceLabels={showReferenceLabels} onSelectItem={onSelectItem} />;
}

function SolarSystemPanel({ items, solvedIds, activeId, reveal, onSelectItem }: Omit<SciencePanelProps, 'visual' | 'showReferenceLabels'>) {
  return (
    <section className="science-panel solar-panel" aria-label="Solar system">
      <svg viewBox="0 0 1000 270" role="img">
        <defs>
          <PlanetSurfaceDefs prefix="" />
          <marker id="solarArrowhead" markerWidth="5" markerHeight="5" refX="4.5" refY="2.5" orient="auto" markerUnits="strokeWidth">
            <path d="M 0 0 L 5 2.5 L 0 5 z" fill="#f0b64d" />
          </marker>
        </defs>
        <rect width="1000" height="270" rx="18" fill="#10251f" />
        <circle cx="58" cy="135" r="45" fill="url(#sunGlow)" />
        <text x="58" y="218" textAnchor="middle" className="solar-sun-label">
          Sun
        </text>
        <line x1="118" y1="135" x2="940" y2="135" className="solar-axis" />
        {items.map((item) => {
          const solved = solvedIds.has(item.id);
          const active = item.id === activeId;
          const missed = reveal && !solved;
          const clickable = Boolean(onSelectItem && !solved && !reveal);
          const x = item.science?.x ?? 0;
          const y = item.science?.y ?? 135;
          const radius = item.science?.radius ?? 12;
          return (
            <g
              key={item.id}
              className={['solar-planet', solved ? 'solved' : '', active ? 'active' : '', missed ? 'missed' : '', clickable ? 'clickable' : ''].filter(Boolean).join(' ')}
              data-item-id={item.id}
              data-answer={item.answer}
              role={clickable ? 'button' : undefined}
              tabIndex={clickable ? 0 : undefined}
              onClick={clickable ? () => onSelectItem?.(item) : undefined}
              onKeyDown={
                clickable
                  ? (event) => {
                      if (event.key === 'Enter' || event.key === ' ') {
                        event.preventDefault();
                        onSelectItem?.(item);
                      }
                    }
                  : undefined
              }
            >
              <line x1={x} y1="135" x2={x} y2={y} className="solar-marker" />
              {clickable ? <circle cx={x} cy={y} r={Math.max(18, radius + 12)} className="planet-hitbox" /> : null}
              {active ? (
                <>
                  <path d={`M ${x - 34} ${y - radius - 34} L ${x - 10} ${y - radius - 8}`} className="solar-pointer" />
                  <path d={`M ${x + 34} ${y - radius - 34} L ${x + 10} ${y - radius - 8}`} className="solar-pointer" />
                  <path d={`M ${x - 34} ${y + radius + 34} L ${x - 10} ${y + radius + 8}`} className="solar-pointer" />
                  <path d={`M ${x + 34} ${y + radius + 34} L ${x + 10} ${y + radius + 8}`} className="solar-pointer" />
                </>
              ) : null}
              <PlanetArtwork id={item.id} name={item.answer} x={x} y={y} radius={radius} gradientPrefix="" />
              <text x={x} y={y + radius + 24} textAnchor="middle" className={missed ? 'missed-label' : ''}>
                {solved || reveal ? item.answer : ''}
              </text>
            </g>
          );
        })}
      </svg>
    </section>
  );
}

export function PlanetMini({ name }: { name: string }) {
  const reactId = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const slug = name.toLowerCase();
  const prefix = `mini-${slug}-${reactId}-`;
  return (
    <svg className={`planet-mini-figure ${slug}`} viewBox="0 0 96 72" aria-hidden="true" focusable="false">
      <defs>
        <PlanetSurfaceDefs prefix={prefix} />
      </defs>
      <PlanetArtwork id={`${prefix}${slug}`} name={name} x={48} y={36} radius={18} gradientPrefix={prefix} />
    </svg>
  );
}

function PlanetSurfaceDefs({ prefix }: { prefix: string }) {
  return (
    <>
      <radialGradient id={`${prefix}sunGlow`} cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#fff3a3" />
        <stop offset="58%" stopColor="#f0b64d" />
        <stop offset="100%" stopColor="#d86f2f" />
      </radialGradient>
      <radialGradient id={`${prefix}mercurySurface`} cx="35%" cy="28%" r="70%">
        <stop offset="0%" stopColor="#d8d0c4" />
        <stop offset="58%" stopColor="#8e8982" />
        <stop offset="100%" stopColor="#575452" />
      </radialGradient>
      <radialGradient id={`${prefix}venusSurface`} cx="35%" cy="28%" r="75%">
        <stop offset="0%" stopColor="#fff0a4" />
        <stop offset="55%" stopColor="#d9964a" />
        <stop offset="100%" stopColor="#8d542a" />
      </radialGradient>
      <radialGradient id={`${prefix}earthSurface`} cx="35%" cy="28%" r="75%">
        <stop offset="0%" stopColor="#78c7ff" />
        <stop offset="55%" stopColor="#266bb8" />
        <stop offset="100%" stopColor="#143772" />
      </radialGradient>
      <radialGradient id={`${prefix}marsSurface`} cx="35%" cy="28%" r="75%">
        <stop offset="0%" stopColor="#f1a169" />
        <stop offset="58%" stopColor="#bd5537" />
        <stop offset="100%" stopColor="#702c26" />
      </radialGradient>
      <radialGradient id={`${prefix}uranusSurface`} cx="34%" cy="28%" r="75%">
        <stop offset="0%" stopColor="#dbfbff" />
        <stop offset="62%" stopColor="#79cbd5" />
        <stop offset="100%" stopColor="#3b8e9a" />
      </radialGradient>
      <radialGradient id={`${prefix}neptuneSurface`} cx="35%" cy="28%" r="75%">
        <stop offset="0%" stopColor="#93b8ff" />
        <stop offset="55%" stopColor="#315bd8" />
        <stop offset="100%" stopColor="#142b7e" />
      </radialGradient>
    </>
  );
}

function PlanetArtwork({ id, name, x, y, radius, gradientPrefix }: { id: string; name: string; x: number; y: number; radius: number; gradientPrefix: string }) {
  const clipId = `planet-clip-${id}`;

  if (name === 'Jupiter') {
    return (
      <>
        <clipPath id={clipId}>
          <circle cx={x} cy={y} r={radius} />
        </clipPath>
        <g clipPath={`url(#${clipId})`}>
          <circle cx={x} cy={y} r={radius} fill="#d8b487" />
          {[-22, -12, -2, 9, 19].map((offset, index) => (
            <rect key={offset} x={x - radius} y={y + offset} width={radius * 2} height={index % 2 === 0 ? 7 : 5} fill={index % 2 === 0 ? '#a76b45' : '#efe0ba'} />
          ))}
          <ellipse cx={x + radius * 0.34} cy={y + radius * 0.2} rx={radius * 0.32} ry={radius * 0.18} fill="#b95a42" opacity="0.95" />
        </g>
        <circle cx={x} cy={y} r={radius} className="planet-rim" />
      </>
    );
  }

  if (name === 'Saturn') {
    const ringOuter = radius * 1.9;
    const ringInner = radius * 1.12;
    const ringY = y;
    const ringTilt = `rotate(-13 ${x} ${y})`;
    return (
      <>
        <path
          d={`M ${x - ringOuter} ${ringY} C ${x - radius * 0.86} ${ringY - radius * 0.46}, ${x + radius * 0.86} ${ringY - radius * 0.46}, ${x + ringOuter} ${ringY}`}
          className="saturn-ring rear"
          transform={ringTilt}
        />
        <path
          d={`M ${x - ringOuter} ${ringY} C ${x - radius * 0.86} ${ringY + radius * 0.46}, ${x + radius * 0.86} ${ringY + radius * 0.46}, ${x + ringOuter} ${ringY}`}
          className="saturn-ring rear"
          transform={ringTilt}
        />
        <clipPath id={clipId}>
          <circle cx={x} cy={y} r={radius} />
        </clipPath>
        <g clipPath={`url(#${clipId})`}>
          <circle cx={x} cy={y} r={radius} fill="#d9c27a" />
          {[-15, -5, 6, 15].map((offset, index) => (
            <rect key={offset} x={x - radius} y={y + offset} width={radius * 2} height="5" fill={index % 2 === 0 ? '#b8955b' : '#f1dfa0'} />
          ))}
        </g>
        <line x1={x - ringOuter} y1={ringY} x2={x - ringInner} y2={ringY} className="saturn-ring front" transform={ringTilt} />
        <line x1={x + ringInner} y1={ringY} x2={x + ringOuter} y2={ringY} className="saturn-ring front" transform={ringTilt} />
        <circle cx={x} cy={y} r={radius} className="planet-rim" />
      </>
    );
  }

  return (
    <>
      <circle cx={x} cy={y} r={radius} fill={`url(#${planetGradientId(name, gradientPrefix)})`} />
      {planetDetails(name, x, y, radius)}
      <circle cx={x} cy={y} r={radius} className="planet-rim" />
    </>
  );
}

function planetGradientId(name: string, prefix: string) {
  if (name === 'Mercury') return `${prefix}mercurySurface`;
  if (name === 'Venus') return `${prefix}venusSurface`;
  if (name === 'Earth') return `${prefix}earthSurface`;
  if (name === 'Mars') return `${prefix}marsSurface`;
  if (name === 'Uranus') return `${prefix}uranusSurface`;
  if (name === 'Neptune') return `${prefix}neptuneSurface`;
  return `${prefix}earthSurface`;
}

function planetDetails(name: string, x: number, y: number, radius: number) {
  if (name === 'Mercury') {
    return (
      <g className="planet-detail">
        <circle cx={x - radius * 0.3} cy={y - radius * 0.22} r={radius * 0.18} />
        <circle cx={x + radius * 0.2} cy={y + radius * 0.2} r={radius * 0.13} />
      </g>
    );
  }
  if (name === 'Venus') {
    return (
      <g className="venus-clouds">
        <path d={`M ${x - radius * 0.85} ${y - radius * 0.05} C ${x - radius * 0.35} ${y - radius * 0.28}, ${x + radius * 0.2} ${y + radius * 0.05}, ${x + radius * 0.85} ${y - radius * 0.16}`} />
        <path d={`M ${x - radius * 0.75} ${y + radius * 0.25} C ${x - radius * 0.2} ${y + radius * 0.05}, ${x + radius * 0.3} ${y + radius * 0.38}, ${x + radius * 0.72} ${y + radius * 0.14}`} />
      </g>
    );
  }
  if (name === 'Earth') {
    return (
      <g className="earth-land">
        <path d={`M ${x - radius * 0.45} ${y - radius * 0.45} C ${x - radius * 0.1} ${y - radius * 0.7}, ${x + radius * 0.12} ${y - radius * 0.28}, ${x - radius * 0.04} ${y - radius * 0.05} C ${x - radius * 0.38} ${y - radius * 0.06}, ${x - radius * 0.5} ${y - radius * 0.18}, ${x - radius * 0.45} ${y - radius * 0.45} Z`} />
        <path d={`M ${x + radius * 0.2} ${y + radius * 0.05} C ${x + radius * 0.58} ${y + radius * 0.02}, ${x + radius * 0.62} ${y + radius * 0.46}, ${x + radius * 0.18} ${y + radius * 0.58} C ${x} ${y + radius * 0.35}, ${x + radius * 0.03} ${y + radius * 0.18}, ${x + radius * 0.2} ${y + radius * 0.05} Z`} />
        <path className="earth-cloud" d={`M ${x - radius * 0.65} ${y + radius * 0.18} C ${x - radius * 0.2} ${y}, ${x + radius * 0.2} ${y + radius * 0.2}, ${x + radius * 0.62} ${y - radius * 0.02}`} />
      </g>
    );
  }
  if (name === 'Mars') {
    return (
      <g className="mars-detail">
        <path d={`M ${x - radius * 0.52} ${y + radius * 0.16} C ${x - radius * 0.08} ${y - radius * 0.08}, ${x + radius * 0.35} ${y + radius * 0.2}, ${x + radius * 0.52} ${y - radius * 0.1}`} />
        <circle cx={x + radius * 0.25} cy={y - radius * 0.32} r={radius * 0.12} />
      </g>
    );
  }
  if (name === 'Uranus') {
    return <line x1={x - radius * 0.85} y1={y - radius * 0.08} x2={x + radius * 0.85} y2={y + radius * 0.08} className="ice-band" />;
  }
  if (name === 'Neptune') {
    return (
      <g className="neptune-detail">
        <ellipse cx={x + radius * 0.28} cy={y + radius * 0.12} rx={radius * 0.24} ry={radius * 0.12} />
        <path d={`M ${x - radius * 0.72} ${y - radius * 0.16} C ${x - radius * 0.2} ${y - radius * 0.34}, ${x + radius * 0.26} ${y - radius * 0.12}, ${x + radius * 0.7} ${y - radius * 0.28}`} />
      </g>
    );
  }
  return null;
}

function PeriodicTablePanel({
  items,
  solvedIds,
  reveal,
  showReferenceLabels,
  onSelectItem,
}: Pick<SciencePanelProps, 'items' | 'solvedIds' | 'reveal' | 'showReferenceLabels' | 'onSelectItem'>) {
  return (
    <section className="science-panel periodic-panel" aria-label="Periodic table">
      <div className="periodic-grid">
        {items.map((item) => {
          const solved = solvedIds.has(item.id);
          const missed = reveal && !solved;
          const clickable = Boolean(onSelectItem && !solved && !reveal);
          const showCellText = solved || reveal || showReferenceLabels;
          const symbol = item.science?.symbol ?? item.prompt;
          return (
            <div
              key={item.id}
              className={['periodic-cell', item.science?.category, solved ? 'solved' : '', missed ? 'missed' : '', clickable ? 'clickable' : ''].filter(Boolean).join(' ')}
              data-item-id={item.id}
              data-answer={item.answer}
              style={{
                gridColumn: item.science?.group,
                gridRow: item.science?.period,
              }}
              role={clickable ? 'button' : undefined}
              tabIndex={clickable ? 0 : undefined}
              onClick={clickable ? () => onSelectItem?.(item) : undefined}
              onKeyDown={
                clickable
                  ? (event) => {
                      if (event.key === 'Enter' || event.key === ' ') {
                        event.preventDefault();
                        onSelectItem?.(item);
                      }
                    }
                  : undefined
              }
            >
              <span>{item.science?.atomicNumber}</span>
              <strong>{showCellText ? symbol : ''}</strong>
              <em>{showCellText ? item.answer : ''}</em>
            </div>
          );
        })}
      </div>
      <div className="periodic-legend" aria-label="Element property legend">
        {periodicLegend.map(([category, label]) => (
          <span key={category} className={`legend-item ${category}`}>
            <i />
            {label}
          </span>
        ))}
      </div>
    </section>
  );
}

function AnatomyPanel({ items, solvedIds, activeId, reveal, onSelectItem }: Omit<SciencePanelProps, 'visual' | 'showReferenceLabels'>) {
  const diagram = items.some((item) => item.science?.diagram === 'skeleton') ? 'skeleton' : 'muscles';
  const title = diagram === 'skeleton' ? 'Skeleton' : 'Human muscle map';
  return (
    <section className={`science-panel anatomy-panel ${diagram}`} aria-label={title}>
      <svg viewBox="0 0 900 780" role="img">
        <defs>
          <marker id="anatomyArrowhead" markerWidth="5" markerHeight="5" refX="4.5" refY="2.5" orient="auto" markerUnits="strokeWidth">
            <path d="M 0 0 L 5 2.5 L 0 5 z" fill="#b84e3a" />
          </marker>
        </defs>
        <rect width="900" height="780" rx="22" className="anatomy-bg" />
        <image
          className="anatomy-background-image"
          href={publicAssetPath(diagram === 'skeleton' ? 'anatomy/skeleton-body-map.png' : 'anatomy/muscle-body-map.png')}
          x="0"
          y="0"
          width="900"
          height="780"
          preserveAspectRatio="none"
        />
        <g className="anatomy-points">
          {items.map((item) => {
            const solved = solvedIds.has(item.id);
            const active = item.id === activeId;
            const missed = reveal && !solved;
            const clickable = Boolean(onSelectItem && !solved && !reveal);
            const x = item.science?.x ?? 0;
            const y = item.science?.y ?? 0;
            const radius = item.science?.radius ?? 10;
            const showLabel = solved || reveal;
            return (
              <g
                key={item.id}
                className={['anatomy-point', solved ? 'solved' : '', active ? 'active' : '', missed ? 'missed' : '', clickable ? 'clickable' : ''].filter(Boolean).join(' ')}
                data-item-id={item.id}
                data-answer={item.answer}
                role={clickable ? 'button' : undefined}
                tabIndex={clickable ? 0 : undefined}
                onClick={clickable ? () => onSelectItem?.(item) : undefined}
                onKeyDown={
                  clickable
                    ? (event) => {
                        if (event.key === 'Enter' || event.key === ' ') {
                          event.preventDefault();
                          onSelectItem?.(item);
                        }
                      }
                    : undefined
                }
              >
                {clickable ? <circle cx={x} cy={y} r={Math.max(18, radius + 11)} className="anatomy-hitbox" /> : null}
                {active ? <AnatomyArrows x={x} y={y} radius={radius} /> : null}
                <circle cx={x} cy={y} r={radius} className="anatomy-dot" />
                {showLabel ? (
                  <text x={labelX(x)} y={y - radius - 7} textAnchor={x < 450 ? 'start' : 'end'} className={missed ? 'missed-label' : ''}>
                    {item.answer}
                  </text>
                ) : null}
              </g>
            );
          })}
        </g>
      </svg>
    </section>
  );
}

function labelX(x: number) {
  return x < 450 ? x + 12 : x - 12;
}

function AnatomyArrows({ x, y, radius }: { x: number; y: number; radius: number }) {
  const gap = radius + 10;
  const reach = radius + 34;
  return (
    <g className="anatomy-arrows">
      <path d={`M ${x} ${y - reach} L ${x} ${y - gap}`} />
      <path d={`M ${x} ${y + reach} L ${x} ${y + gap}`} />
      <path d={`M ${x - reach} ${y} L ${x - gap} ${y}`} />
      <path d={`M ${x + reach} ${y} L ${x + gap} ${y}`} />
    </g>
  );
}
