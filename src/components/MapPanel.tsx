import { geoAlbersUsa, geoEqualEarth, geoMercator, geoPath, type GeoProjection } from 'd3-geo';
import { memo, useEffect, useMemo, useRef, useState } from 'react';
import type { CSSProperties, PointerEvent as ReactPointerEvent, WheelEvent as ReactWheelEvent } from 'react';
import { feature } from 'topojson-client';
import type { GameItem } from '../game/types';

type MapPanelProps = {
  items: GameItem[];
  solvedIds: Set<string>;
  activeId?: string;
  clickTargetId?: string;
  priorityId?: string;
  reveal?: boolean;
  defaultRegion?: string;
  showZoomControl?: boolean;
  onSelectItem?: (item: GameItem) => void;
};

type CountryFeature = {
  id?: string | number;
  type: 'Feature';
  properties: { name?: string };
  geometry: unknown;
};

type MapScope = 'world' | 'us';

const WIDTH = 1000;
const HEIGHT = 560;
const REGIONS = ['World', 'Africa', 'Asia', 'Europe', 'North America', 'South America', 'Oceania'] as const;
const WORLD_LABEL_FONT_SIZE = 4.4;
const REGION_LABEL_FONT_SIZE = 9.4;
const REGION_BOUNDS: Record<Exclude<Region, 'World'>, [[number, number], [number, number]]> = {
  Africa: [[-20, -36], [55, 38]],
  Asia: [[25, -12], [181, 78]],
  Europe: [[-10, 35], [34, 71]],
  'North America': [[-168, 7], [-50, 73]],
  'South America': [[-84, -57], [-32, 14]],
  Oceania: [[110, -50], [201, 5]],
};
const REGION_SCALE: Record<Exclude<Region, 'World'>, number> = {
  Africa: 5.2,
  Asia: 4.55,
  Europe: 5.45,
  'North America': 4.65,
  'South America': 5.85,
  Oceania: 6.25,
};
const REGION_CENTER: Partial<Record<Region, [number, number]>> = {
  Africa: [18, 1],
  Asia: [101, 34],
  Europe: [12, 53],
  'North America': [-108, 42],
  'South America': [-60, -21],
  Oceania: [156, -22],
};
const REGION_OFFSET: Partial<Record<Region, [number, number]>> = {
  Europe: [-220, 28],
  Oceania: [-35, 12],
};

type Region = (typeof REGIONS)[number];

function isRegion(value: string | undefined): value is Region {
  return Boolean(value && REGIONS.includes(value as Region));
}

function initialRegionFor(value: string | undefined) {
  return isRegion(value) ? value : 'World';
}

function numericCode(value: string | number | undefined) {
  if (value === undefined) {
    return undefined;
  }
  return typeof value === 'number' ? String(value).padStart(3, '0') : value;
}

function featureKey(country: CountryFeature) {
  return numericCode(country.id) ?? country.properties?.name;
}

function itemFeatureKey(item: GameItem) {
  return item.map?.numericCode ?? item.map?.featureName;
}

function mapScopeFor(items: GameItem[]): MapScope {
  return items.some((item) => item.map?.scope === 'us') ? 'us' : 'world';
}

function regionForItem(item: GameItem) {
  const mapRegion = item.map?.regions?.find((candidate) => REGIONS.includes(candidate as Region) && candidate !== 'World');
  if (mapRegion) {
    return mapRegion as Exclude<Region, 'World'>;
  }
  const region = REGIONS.find((candidate) => candidate !== 'World' && (item.prompt === candidate || item.detail === candidate));
  return region;
}

function itemInRegion(item: GameItem, region: Region) {
  if (region === 'World') {
    return true;
  }
  return item.map?.regions?.includes(region) ?? regionForItem(item) === region;
}

function regionDirection(fromRegion: Region, toRegion: Exclude<Region, 'World'>) {
  const fromCenter = fromRegion === 'World' ? [0, 0] : REGION_CENTER[fromRegion];
  const toCenter = REGION_CENTER[toRegion];
  if (!fromCenter || !toCenter) {
    return 'left';
  }
  let dx = toCenter[0] - fromCenter[0];
  while (dx > 180) {
    dx -= 360;
  }
  while (dx < -180) {
    dx += 360;
  }
  const dy = toCenter[1] - fromCenter[1];
  return Math.abs(dx) >= Math.abs(dy) ? (dx < 0 ? 'left' : 'right') : dy < 0 ? 'bottom' : 'top';
}

function boundsPolygon(region: Region, features: CountryFeature[]) {
  if (region === 'World') {
    return {
      type: 'FeatureCollection',
      features,
    };
  }
  const [[west, south], [east, north]] = REGION_BOUNDS[region];
  return {
    type: 'Feature',
    geometry: {
      type: 'Polygon',
      coordinates: [
        [
          [west, south],
          [east, south],
          [east, north],
          [west, north],
          [west, south],
        ],
      ],
    },
  };
}

function activeArrowSegments(x: number, y: number) {
  const inner = 15;
  const outer = 34;
  const head = 4.5;
  return [
    { x1: x, y1: y - outer, x2: x, y2: y - inner, points: `${x - head},${y - inner - head} ${x},${y - inner} ${x + head},${y - inner - head}` },
    { x1: x, y1: y + outer, x2: x, y2: y + inner, points: `${x - head},${y + inner + head} ${x},${y + inner} ${x + head},${y + inner + head}` },
    { x1: x - outer, y1: y, x2: x - inner, y2: y, points: `${x - inner - head},${y - head} ${x - inner},${y} ${x - inner - head},${y + head}` },
    { x1: x + outer, y1: y, x2: x + inner, y2: y, points: `${x + inner + head},${y - head} ${x + inner},${y} ${x + inner + head},${y + head}` },
  ];
}

function centerZoomRegion(projection: GeoProjection, region: Region) {
  if (region === 'World') {
    return;
  }
  const regionCenter = REGION_CENTER[region];
  const [[west, south], [east, north]] = REGION_BOUNDS[region];
  const center: [number, number] = regionCenter ?? [(west + east) / 2, (south + north) / 2];
  projection.scale(projection.scale() * REGION_SCALE[region]);
  const projectedCenter = projection(center);
  if (!projectedCenter) {
    return;
  }
  const [translateX, translateY] = projection.translate();
  const [offsetX, offsetY] = REGION_OFFSET[region] ?? [0, 0];
  projection.translate([translateX + WIDTH / 2 - projectedCenter[0] + offsetX, translateY + HEIGHT / 2 - projectedCenter[1] + offsetY]);
}

type LabelAnchor = {
  item: GameItem;
  x: number;
  y: number;
  solved: boolean;
  active: boolean;
};

type LabelLayout = {
  anchor: 'start' | 'middle' | 'end';
  leader: boolean;
  x: number;
  y: number;
};

type LabelConfig = {
  fontSize: number;
  height: number;
  isWorld: boolean;
  leaderThreshold: number;
  maxDistance: number;
  padding: number;
  step: number;
};

type ViewTransform = {
  scale: number;
  x: number;
  y: number;
};

function normalizeLongitudeForRegion(lon: number, region: Region) {
  return region === 'Oceania' && lon > 0 ? lon - 360 : lon;
}

function shiftPacificCoordinate(value: unknown): unknown {
  if (!Array.isArray(value)) {
    return value;
  }
  if (typeof value[0] === 'number' && typeof value[1] === 'number') {
    return [value[0] > 0 ? value[0] - 360 : value[0], ...value.slice(1)];
  }
  return value.map(shiftPacificCoordinate);
}

function shiftedPacificFeature(country: CountryFeature, shift: boolean): CountryFeature {
  if (!shift || !country.geometry || typeof country.geometry !== 'object') {
    return country;
  }
  const geometry = country.geometry as { coordinates?: unknown };
  if (!('coordinates' in geometry)) {
    return country;
  }
  return {
    ...country,
    geometry: {
      ...geometry,
      coordinates: shiftPacificCoordinate(geometry.coordinates),
    },
  };
}

function labelConfig(region: Region): LabelConfig {
  if (region === 'World') {
    return {
      fontSize: WORLD_LABEL_FONT_SIZE,
      height: 5.6,
      isWorld: true,
      leaderThreshold: 34,
      maxDistance: 82,
      padding: 1.35,
      step: 5,
    };
  }

  return {
    fontSize: REGION_LABEL_FONT_SIZE,
    height: 11.4,
    isWorld: false,
    leaderThreshold: 72,
    maxDistance: 190,
    padding: 2.8,
    step: 10,
  };
}

function estimatedLabelWidth(text: string, config: LabelConfig) {
  return Math.max(config.fontSize * 2.8, text.length * config.fontSize * 0.66);
}

function labelCandidates(anchor: LabelAnchor, text: string, config: LabelConfig) {
  const preferredDx = anchor.item.map?.labelDx ?? 8;
  const preferredDy = anchor.item.map?.labelDy ?? -7;
  const nearby = [
    [preferredDx, preferredDy],
    [8, -7],
    [-8, -7],
    [0, -13],
    [8, 9],
    [-8, 9],
  ];
  const fallback: number[][] = [];
  for (let dy = -config.maxDistance; dy <= config.maxDistance; dy += config.step) {
    for (let dx = -config.maxDistance; dx <= config.maxDistance; dx += config.step) {
      const distance = Math.hypot(dx, dy);
      if (distance >= 14 && distance <= config.maxDistance) {
        fallback.push([dx, dy]);
      }
    }
  }
  const offsets = [...nearby, ...fallback.sort((a, b) => Math.hypot(a[0], a[1]) - Math.hypot(b[0], b[1]))];
  const seen = new Set<string>();

  return offsets.flatMap(([dx, dy]) => {
    const lat = anchor.item.map?.lat;
    if (config.isWorld && lat !== undefined) {
      if (lat > 5 && dy > 26) {
        return [];
      }
      if (lat < -5 && dy < -26) {
        return [];
      }
    }
    const anchorMode = Math.abs(dx) < 4 ? 'middle' : dx < 0 ? 'end' : 'start';
    const width = estimatedLabelWidth(text, config);
    const x = Math.max(4 + (anchorMode === 'end' ? width : 0), Math.min(WIDTH - 4 - (anchorMode === 'start' ? width : 0), anchor.x + dx));
    const y = Math.max(12, Math.min(HEIGHT - 8, anchor.y + dy));
    const key = `${anchorMode}-${Math.round(x)}-${Math.round(y)}`;
    if (seen.has(key)) {
      return [];
    }
    seen.add(key);
    const left = anchorMode === 'end' ? x - width : anchorMode === 'middle' ? x - width / 2 : x;
    return [{
      anchor: anchorMode as LabelLayout['anchor'],
      dx,
      dy,
      rect: {
        left: left - config.padding,
        right: left + width + config.padding,
        top: y - config.height,
        bottom: y + config.padding,
      },
      x,
      y,
    }];
  });
}

function overlaps(a: { left: number; right: number; top: number; bottom: number }, b: { left: number; right: number; top: number; bottom: number }) {
  return a.left < b.right && a.right > b.left && a.top < b.bottom && a.bottom > b.top;
}

function overlapArea(a: { left: number; right: number; top: number; bottom: number }, b: { left: number; right: number; top: number; bottom: number }) {
  const width = Math.max(0, Math.min(a.right, b.right) - Math.max(a.left, b.left));
  const height = Math.max(0, Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top));
  return width * height;
}

function layoutLabels(anchors: LabelAnchor[], config: LabelConfig) {
  const occupied: Array<{ left: number; right: number; top: number; bottom: number }> = [];
  const layouts = new Map<string, LabelLayout>();
  const sorted = [...anchors].sort((a, b) => {
    const aLabel = a.item.map?.label ?? a.item.answer;
    const bLabel = b.item.map?.label ?? b.item.answer;
    const areaPriority = (b.item.map?.labelPriority ?? 0) - (a.item.map?.labelPriority ?? 0);
    return areaPriority || estimatedLabelWidth(bLabel, config) - estimatedLabelWidth(aLabel, config) || aLabel.localeCompare(bLabel);
  });

  for (const anchor of sorted) {
    const text = anchor.item.map?.label ?? anchor.item.answer;
    const candidates = labelCandidates(anchor, text, config);
    const chosen =
      candidates.find((candidate) => !occupied.some((rect) => overlaps(candidate.rect, rect))) ??
      candidates.reduce((best, candidate) => {
        const candidateOverlap = occupied.reduce((sum, rect) => sum + overlapArea(candidate.rect, rect), 0);
        const bestOverlap = occupied.reduce((sum, rect) => sum + overlapArea(best.rect, rect), 0);
        return candidateOverlap < bestOverlap ? candidate : best;
      }, candidates[0]);
    occupied.push(chosen.rect);
    layouts.set(anchor.item.id, {
      anchor: chosen.anchor,
      leader: Math.hypot(chosen.x - anchor.x, chosen.y - anchor.y) > config.leaderThreshold,
      x: chosen.x,
      y: chosen.y,
    });
  }

  return layouts;
}

function clampTransform(transform: ViewTransform) {
  const scale = Math.max(1, Math.min(6, transform.scale));
  if (scale === 1) {
    return { scale, x: 0, y: 0 };
  }
  const minX = WIDTH * (1 - scale);
  const minY = HEIGHT * (1 - scale);
  return {
    scale,
    x: Math.max(minX, Math.min(0, transform.x)),
    y: Math.max(minY, Math.min(0, transform.y)),
  };
}

function zoomAround(transform: ViewTransform, point: { x: number; y: number }, nextScale: number) {
  const clampedScale = Math.max(1, Math.min(6, nextScale));
  const ratio = clampedScale / transform.scale;
  return clampTransform({
    scale: clampedScale,
    x: point.x - (point.x - transform.x) * ratio,
    y: point.y - (point.y - transform.y) * ratio,
  });
}

function midpoint(a: { x: number; y: number }, b: { x: number; y: number }) {
  return {
    x: (a.x + b.x) / 2,
    y: (a.y + b.y) / 2,
  };
}

function distance(a: { x: number; y: number }, b: { x: number; y: number }) {
  return Math.hypot(a.x - b.x, a.y - b.y);
}

export const MapPanel = memo(function MapPanel({
  items,
  solvedIds,
  activeId,
  clickTargetId,
  priorityId,
  reveal = false,
  defaultRegion,
  showZoomControl = true,
  onSelectItem,
}: MapPanelProps) {
  const [featureSet, setFeatureSet] = useState<{ scope: MapScope; features: CountryFeature[] } | null>(null);
  const mapScope = mapScopeFor(items);
  const initialRegion = initialRegionFor(defaultRegion);
  const [zoomRegion, setZoomRegion] = useState<Region>(initialRegion);
  const [viewTransform, setViewTransform] = useState<ViewTransform>({ scale: 1, x: 0, y: 0 });
  const svgRef = useRef<SVGSVGElement | null>(null);
  const pointers = useRef(new Map<number, { x: number; y: number }>());
  const pointerStarts = useRef(new Map<number, { x: number; y: number }>());
  const gesture = useRef<{ distance: number; midpoint: { x: number; y: number }; transform: ViewTransform } | null>(null);

  useEffect(() => {
    setZoomRegion(initialRegion);
  }, [initialRegion]);

  useEffect(() => {
    setViewTransform({ scale: 1, x: 0, y: 0 });
    pointers.current.clear();
    pointerStarts.current.clear();
    gesture.current = null;
  }, [zoomRegion]);

  function clientPoint(event: ReactPointerEvent<SVGSVGElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    return {
      x: ((event.clientX - rect.left) / rect.width) * WIDTH,
      y: ((event.clientY - rect.top) / rect.height) * HEIGHT,
    };
  }

  function startGesture() {
    const activePointers = [...pointers.current.values()];
    if (activePointers.length >= 2) {
      gesture.current = {
        distance: distance(activePointers[0], activePointers[1]),
        midpoint: midpoint(activePointers[0], activePointers[1]),
        transform: viewTransform,
      };
    } else {
      gesture.current = null;
    }
  }

  function handlePointerDown(event: ReactPointerEvent<SVGSVGElement>) {
    pointers.current.set(event.pointerId, clientPoint(event));
    pointerStarts.current.set(event.pointerId, { x: event.clientX, y: event.clientY });
    event.currentTarget.setPointerCapture(event.pointerId);
    startGesture();
  }

  function selectPointerTarget(event: ReactPointerEvent<SVGSVGElement>) {
    if (!onSelectItem || reveal) {
      return;
    }
    const element = document.elementFromPoint(event.clientX, event.clientY);
    const target = element instanceof Element ? element.closest<SVGElement>('[data-item-id]') : null;
    if (!target || !event.currentTarget.contains(target)) {
      return;
    }
    const itemId = target.dataset.itemId;
    const item = itemId ? items.find((candidate) => candidate.id === itemId) : undefined;
    if (item && !solvedIds.has(item.id)) {
      event.preventDefault();
      onSelectItem(item);
    }
  }

  function handlePointerMove(event: ReactPointerEvent<SVGSVGElement>) {
    if (!pointers.current.has(event.pointerId)) {
      return;
    }
    const previous = pointers.current.get(event.pointerId)!;
    const next = clientPoint(event);
    pointers.current.set(event.pointerId, next);
    const activePointers = [...pointers.current.values()];

    if (activePointers.length >= 2 && gesture.current) {
      const currentDistance = distance(activePointers[0], activePointers[1]);
      const currentMidpoint = midpoint(activePointers[0], activePointers[1]);
      const nextScale = gesture.current.transform.scale * (currentDistance / gesture.current.distance);
      const zoomed = zoomAround(gesture.current.transform, gesture.current.midpoint, nextScale);
      setViewTransform(
        clampTransform({
          ...zoomed,
          x: zoomed.x + currentMidpoint.x - gesture.current.midpoint.x,
          y: zoomed.y + currentMidpoint.y - gesture.current.midpoint.y,
        }),
      );
      return;
    }

    if (activePointers.length === 1 && viewTransform.scale > 1) {
      setViewTransform((current) =>
        clampTransform({
          ...current,
          x: current.x + next.x - previous.x,
          y: current.y + next.y - previous.y,
        }),
      );
    }
  }

  function handlePointerUp(event: ReactPointerEvent<SVGSVGElement>) {
    const start = pointerStarts.current.get(event.pointerId);
    const wasTap = Boolean(start && pointers.current.size === 1 && Math.hypot(event.clientX - start.x, event.clientY - start.y) < 8);
    if (wasTap) {
      selectPointerTarget(event);
    }
    pointers.current.delete(event.pointerId);
    pointerStarts.current.delete(event.pointerId);
    gesture.current = null;
    if (pointers.current.size >= 2) {
      startGesture();
    }
  }

  function handleWheel(event: ReactWheelEvent<HTMLElement>) {
    const isZoom = event.ctrlKey || event.metaKey;
    if (!isZoom && viewTransform.scale <= 1) {
      return;
    }
    const rect = svgRef.current?.getBoundingClientRect();
    if (!rect) {
      return;
    }
    event.preventDefault();
    if (isZoom) {
      const point = {
        x: ((event.clientX - rect.left) / rect.width) * WIDTH,
        y: ((event.clientY - rect.top) / rect.height) * HEIGHT,
      };
      setViewTransform((current) => zoomAround(current, point, current.scale * Math.exp(-event.deltaY * 0.004)));
      return;
    }

    setViewTransform((current) =>
      clampTransform({
        ...current,
        x: current.x - event.deltaX * (WIDTH / rect.width),
        y: current.y - event.deltaY * (HEIGHT / rect.height),
      }),
    );
  }

  useEffect(() => {
    let active = true;
    const featurePromise =
      mapScope === 'us'
        ? import('us-atlas/states-10m.json').then((module) => {
            const atlas = (module.default ?? module) as { objects: { states: unknown } };
            return feature(atlas as never, atlas.objects.states as never) as unknown as { features: CountryFeature[] };
          })
        : import('world-atlas/countries-50m.json').then((module) => {
            const atlas = (module.default ?? module) as { objects: { countries: unknown } };
            return feature(atlas as never, atlas.objects.countries as never) as unknown as { features: CountryFeature[] };
          });
    featurePromise.then((features) => {
      if (active) {
        setFeatureSet({ scope: mapScope, features: features.features });
      }
    });
    return () => {
      active = false;
    };
  }, [mapScope]);

  const mapState = useMemo(() => {
    if (!featureSet || featureSet.scope !== mapScope) {
      return undefined;
    }
    const countryFeatures = featureSet.features;
    const itemKeys = new Set(items.map((item) => itemFeatureKey(item)).filter(Boolean));
    const visibleItems = mapScope === 'us' ? items : items.filter((item) => itemInRegion(item, zoomRegion));
    const zoomKeys = new Set(visibleItems.map((item) => itemFeatureKey(item)).filter(Boolean));
    const solvedKeys = new Set(items.filter((item) => solvedIds.has(item.id)).map((item) => itemFeatureKey(item)).filter(Boolean));
    const clickableItemsByKey = new Map<string, GameItem>();
    for (const item of visibleItems) {
      const key = itemFeatureKey(item);
      if (key && item.map?.point !== true) {
        clickableItemsByKey.set(key, item);
      }
    }
    const activeItem = activeId ? items.find((item) => item.id === activeId) : undefined;
    const recentItem = priorityId ? items.find((item) => item.id === priorityId) : undefined;
    const activeKey = activeItem ? itemFeatureKey(activeItem) : undefined;
    const recentKey = recentItem ? itemFeatureKey(recentItem) : undefined;
    const focusedFeatures = itemKeys.size
      ? countryFeatures.filter((country) => {
          const key = featureKey(country);
          return key ? itemKeys.has(key) : false;
        })
      : countryFeatures;
    const zoomFeatures =
      zoomRegion === 'World'
        ? focusedFeatures
        : focusedFeatures.filter((country) => {
            const key = featureKey(country);
            return key ? zoomKeys.has(key) : false;
          });
    const zoomFeatureKeys = new Set(zoomFeatures.map((country) => featureKey(country)).filter(Boolean));
    const backgroundFeatures = mapScope === 'world' && zoomRegion !== 'World' ? countryFeatures.filter((country) => !zoomFeatureKeys.has(featureKey(country))) : [];
    const features = zoomFeatures.length > 1 ? zoomFeatures : focusedFeatures.length > 1 ? focusedFeatures : countryFeatures;
    const projection =
      mapScope === 'us'
        ? geoAlbersUsa()
        : zoomRegion === 'World'
          ? geoEqualEarth()
          : zoomRegion === 'Oceania'
            ? geoMercator()
                .rotate([204, 0])
                .center([0, REGION_CENTER.Oceania?.[1] ?? 0])
                .translate([WIDTH / 2, HEIGHT / 2])
            : geoMercator()
                .center(REGION_CENTER[zoomRegion] ?? [0, 0])
                .translate([WIDTH / 2, HEIGHT / 2]);
    projection.fitExtent(
      [
        [18, 18],
        [WIDTH - 18, HEIGHT - 18],
      ],
      (mapScope === 'us' ? { type: 'FeatureCollection', features } : boundsPolygon(zoomRegion, features)) as never,
    );
    if (mapScope === 'world') {
      centerZoomRegion(projection, zoomRegion);
    }
    if ('clipExtent' in projection) {
      projection.clipExtent([
        [0, 0],
        [WIDTH, HEIGHT],
      ]);
    }
    const path = geoPath(projection);
    const featuresByKey = new Map<string, CountryFeature>();
    for (const country of countryFeatures) {
      const key = featureKey(country);
      if (key) {
        featuresByKey.set(key, shiftedPacificFeature(country, zoomRegion === 'Oceania' && zoomKeys.has(key)));
      }
    }

    const labelAnchors = visibleItems
      .map((item) => {
        const projected =
          item.map?.lat !== undefined && item.map.lon !== undefined
            ? projection([normalizeLongitudeForRegion(item.map.lon, zoomRegion), item.map.lat])
            : (() => {
                const key = itemFeatureKey(item);
                const itemFeature = key ? featuresByKey.get(key) : undefined;
                return itemFeature ? path.centroid(itemFeature as never) : undefined;
              })();
        return projected
          ? { item, x: projected[0], y: projected[1], solved: solvedIds.has(item.id), active: item.id === activeId }
          : undefined;
      })
      .filter(Boolean) as LabelAnchor[];

    const labels = labelConfig(zoomRegion);

    return {
      activeKey,
      recentKey,
      backgroundFeatures,
      clickableItemsByKey,
      features,
      labelConfig: labels,
      path,
      points: items
        .filter((item) => item.map?.lat !== undefined && item.map.lon !== undefined && item.map.point !== false)
        .filter((item) => mapScope === 'us' || itemInRegion(item, zoomRegion))
        .map((item) => {
          const projected = projection([normalizeLongitudeForRegion(item.map!.lon!, zoomRegion), item.map!.lat!]);
          return projected
            ? {
                item,
                x: projected[0],
                y: projected[1],
                solved: solvedIds.has(item.id),
                active: item.id === activeId,
              }
            : undefined;
        })
        .filter(Boolean),
      labelAnchors,
      labelLayouts: layoutLabels(labelAnchors, labels),
      solvedKeys,
    };
  }, [activeId, featureSet, items, mapScope, priorityId, solvedIds, zoomRegion]);

  const zoomOptions = useMemo(() => {
    const regions = new Set<Region>(['World']);
    for (const item of items) {
      const itemRegions = item.map?.regions?.filter((candidate): candidate is Region => REGIONS.includes(candidate as Region)) ?? [];
      if (itemRegions.length) {
        for (const region of itemRegions) {
          regions.add(region);
        }
      } else {
        const region = regionForItem(item);
        if (region) {
          regions.add(region);
        }
      }
    }
    return REGIONS.filter((region) => regions.has(region));
  }, [items]);

  const regionProgress = useMemo(() => {
    const progress = new Map<Region, { solved: number; total: number }>();
    for (const region of zoomOptions) {
      const regionItems = region === 'World' ? items : items.filter((item) => itemInRegion(item, region));
      progress.set(region, {
        solved: regionItems.filter((item) => solvedIds.has(item.id)).length,
        total: regionItems.length,
      });
    }
    return progress;
  }, [items, solvedIds, zoomOptions]);

  const offscreenSolvedItem = useMemo(() => {
    if (mapScope !== 'world' || zoomRegion === 'World' || !priorityId) {
      return undefined;
    }
    const item = items.find((candidate) => candidate.id === priorityId);
    if (!item || itemInRegion(item, zoomRegion)) {
      return undefined;
    }
    const itemRegion = regionForItem(item);
    if (!itemRegion || itemRegion === 'World') {
      return undefined;
    }
    return {
      direction: regionDirection(zoomRegion, itemRegion),
      id: item.id,
      label: item.map?.label ?? item.answer,
      region: itemRegion,
    };
  }, [items, mapScope, priorityId, zoomRegion]);

  function zoomOptionLabel(region: Region) {
    const progress = regionProgress.get(region);
    return progress ? `${region} (${progress.solved}/${progress.total})` : region;
  }

  if (!mapState) {
    return (
      <div className="map-panel map-loading" aria-label="Map">
        <div>Loading map</div>
      </div>
    );
  }

  return (
    <div className={showZoomControl ? 'map-panel has-toolbar' : 'map-panel'} aria-label="Map" onWheel={handleWheel}>
      {showZoomControl ? (
        <div className="map-toolbar">
          <label>
            Zoom
            <select value={zoomRegion} onChange={(event) => setZoomRegion(event.target.value as Region)} data-testid="map-zoom-select">
              {zoomOptions.map((region) => (
                <option key={region} value={region}>
                  {zoomOptionLabel(region)}
                </option>
              ))}
            </select>
          </label>
        </div>
      ) : null}
      {offscreenSolvedItem ? (
        <div key={offscreenSolvedItem.id} className={`map-offscreen-flash ${offscreenSolvedItem.direction}`}>
          {offscreenSolvedItem.label} <span>({offscreenSolvedItem.region})</span>
        </div>
      ) : null}
      <svg
        ref={svgRef}
        viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
        role="img"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
      >
        <clipPath id="map-viewport-clip">
          <rect x="0" y="0" width={WIDTH} height={HEIGHT} />
        </clipPath>
        <rect className="ocean" x="0" y="0" width={WIDTH} height={HEIGHT} />
        <g transform={`translate(${viewTransform.x} ${viewTransform.y}) scale(${viewTransform.scale})`}>
          {mapState.backgroundFeatures.length ? (
            <g className="countries countries-background" clipPath="url(#map-viewport-clip)">
              {mapState.backgroundFeatures.map((country) => {
                const key = featureKey(country);
                const pathData = mapState.path(country as never);
                if (!pathData) {
                  return null;
                }
                return <path key={`background-${key}-${country.properties?.name}`} className="country country-background" d={pathData} />;
              })}
            </g>
          ) : null}
          <g className="countries" clipPath="url(#map-viewport-clip)">
            {mapState.features.map((country) => {
              const key = featureKey(country);
              const solved = key ? mapState.solvedKeys.has(key) : false;
              const active = key && mapState.activeKey ? key === mapState.activeKey : false;
              const recent = solved && key && mapState.recentKey ? key === mapState.recentKey : false;
              const clickableItem = key ? mapState.clickableItemsByKey.get(key) : undefined;
              const displayCountry = shiftedPacificFeature(country, zoomRegion === 'Oceania' && Boolean(clickableItem));
              const pathData = mapState.path(displayCountry as never);
              if (!pathData) {
                return null;
              }
              const clickable = Boolean(onSelectItem && clickableItem && !solved && !reveal);
              const className = [
                active ? 'country active' : recent ? 'country solved recent' : solved ? 'country solved' : 'country',
                clickable ? 'clickable' : '',
              ]
                .filter(Boolean)
                .join(' ');
              return (
                <path
                  key={`${key}-${country.properties?.name}`}
                  className={className}
                  d={pathData}
                  data-item-id={clickableItem?.id}
                  data-answer={clickableItem?.answer}
                  role={clickable ? 'button' : undefined}
                  tabIndex={clickable ? 0 : undefined}
                  onKeyDown={
                    clickable && clickableItem
                      ? (event) => {
                          if (event.key === 'Enter' || event.key === ' ') {
                            event.preventDefault();
                            onSelectItem?.(clickableItem);
                          }
                        }
                      : undefined
                  }
                />
              );
            })}
          </g>
          <g className="map-missing-rings">
            {mapState.labelAnchors.map((anchor) => {
              if (!anchor.item.map?.small || anchor.solved) {
                return null;
              }
              return <circle key={anchor.item.id} className={reveal ? 'missing-ring revealed' : 'missing-ring'} cx={anchor.x} cy={anchor.y} r={reveal ? 2.75 : 2.25} />;
            })}
          </g>
          <g className="map-country-hitboxes">
            {mapState.labelAnchors.map((anchor) => {
              if (!onSelectItem || reveal || anchor.solved || anchor.item.id !== clickTargetId || !anchor.item.map?.small) {
                return null;
              }
              const key = itemFeatureKey(anchor.item);
              if (!key || !mapState.clickableItemsByKey.has(key)) {
                return null;
              }
              return (
                <circle
                  key={anchor.item.id}
                  className="map-country-hitbox"
                  cx={anchor.x}
                  cy={anchor.y}
                  r={13}
                  data-item-id={anchor.item.id}
                  data-answer={anchor.item.answer}
                />
              );
            })}
          </g>
          <g className="map-points">
            {mapState.points.map((point) => {
              const radius = point!.active ? 6.5 : point!.solved ? 5 : 3.8;
              const clickable = Boolean(onSelectItem && !point!.solved && !reveal);
              return (
                <g
                  key={point!.item.id}
                  className={clickable ? 'map-point-target clickable' : 'map-point-target'}
                  data-item-id={point!.item.id}
                  data-answer={point!.item.answer}
                  role={clickable ? 'button' : undefined}
                  tabIndex={clickable ? 0 : undefined}
                  onKeyDown={
                    clickable
                      ? (event) => {
                          if (event.key === 'Enter' || event.key === ' ') {
                            event.preventDefault();
                            onSelectItem?.(point!.item);
                          }
                        }
                      : undefined
                  }
                >
                  {clickable ? <circle className="map-dot-hitbox" cx={point!.x} cy={point!.y} r={12} /> : null}
                  <circle
                    className={point!.active ? 'map-dot active' : point!.solved ? 'map-dot solved' : 'map-dot'}
                    cx={point!.x}
                    cy={point!.y}
                    r={radius}
                  />
                </g>
              );
            })}
          </g>
          <g className="map-target-arrows">
            {mapState.labelAnchors.map((anchor) => {
              if (!anchor.active || anchor.solved || reveal) {
                return null;
              }
              return activeArrowSegments(anchor.x, anchor.y).map((arrow, index) => (
                <g key={`${anchor.item.id}-arrow-${index}`}>
                  <line x1={arrow.x1} y1={arrow.y1} x2={arrow.x2} y2={arrow.y2} />
                  <polygon points={arrow.points} />
                </g>
              ));
            })}
          </g>
          <g className="map-leaders">
            {mapState.labelAnchors.map((anchor) => {
              if (!reveal && !anchor.solved && !anchor.active) {
                return null;
              }
              const label = mapState.labelLayouts.get(anchor.item.id);
              if (!label?.leader) {
                return null;
              }
              const lineEndX = label.anchor === 'start' ? label.x - 3 : label.anchor === 'end' ? label.x + 3 : label.x;
              return <line key={anchor.item.id} x1={anchor.x} y1={anchor.y} x2={lineEndX} y2={label.y - 3} />;
            })}
          </g>
          <g className="map-labels" style={{ '--map-label-font-size': `${mapState.labelConfig.fontSize}px` } as CSSProperties}>
            {mapState.labelAnchors.map((anchor) => {
              if (!reveal && !anchor.solved && !anchor.active) {
                return null;
              }
              const text = anchor.solved || reveal ? anchor.item.map?.label ?? anchor.item.answer : '?';
              const label = mapState.labelLayouts.get(anchor.item.id);
              if (!label) {
                return null;
              }
              const className = reveal && !anchor.solved ? 'missed-label' : undefined;
              return (
                <text key={anchor.item.id} className={className} x={label.x} y={label.y} textAnchor={label.anchor}>
                  {text}
                </text>
              );
            })}
          </g>
        </g>
      </svg>
    </div>
  );
});
