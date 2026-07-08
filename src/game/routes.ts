import type { CategoryId, GameDefinition } from './types';

const GAME_PREFIX = '/games/';
const CATEGORY_PREFIX = '/categories/';
const REVERSE_SUFFIX = '/reverse';

type GameRoute = {
  gameId: string;
  variantId?: string;
  reverse: boolean;
};

export function gamePath(gameId: string, reverse = false, variantId?: string) {
  const variantPath = variantId ? `/${encodeURIComponent(variantId)}` : '';
  return `${GAME_PREFIX}${encodeURIComponent(gameId)}${variantPath}${reverse ? REVERSE_SUFFIX : ''}`;
}

export function routeSlug(value: string) {
  return value
    .trim()
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function catalogPath(categoryId: CategoryId, collection?: string, subcategory?: string) {
  const basePath = `${CATEGORY_PREFIX}${encodeURIComponent(categoryId)}`;
  if (subcategory && subcategory !== 'All') {
    const subcategoryPath = `${basePath}/${encodeURIComponent(routeSlug(subcategory))}`;
    return collection ? `${subcategoryPath}/${encodeURIComponent(routeSlug(collection))}` : subcategoryPath;
  }
  return collection ? `${basePath}/${encodeURIComponent(routeSlug(collection))}` : basePath;
}

function gameRouteFromPath(pathname: string): GameRoute | null {
  const normalized = pathname.endsWith('/') ? pathname.slice(0, -1) : pathname;
  if (!normalized.startsWith(GAME_PREFIX)) {
    return null;
  }
  const parts = normalized.slice(GAME_PREFIX.length).split('/').filter(Boolean);
  const reverse = parts[parts.length - 1] === 'reverse';
  if (reverse) {
    parts.pop();
  }
  const [encodedGameId, encodedVariantId] = parts;
  if (!encodedGameId || parts.length > 2) {
    return null;
  }
  return {
    gameId: decodeURIComponent(encodedGameId),
    variantId: encodedVariantId ? decodeURIComponent(encodedVariantId) : undefined,
    reverse,
  };
}

export function gameIdFromPath(pathname: string) {
  return gameRouteFromPath(pathname)?.gameId ?? null;
}

export function gameVariantIdFromPath(pathname: string, games: GameDefinition[]) {
  const route = gameRouteFromPath(pathname);
  if (!route?.variantId) {
    return undefined;
  }
  const game = games.find((candidate) => candidate.id === route.gameId);
  if (game?.variants?.some((variant) => variant.id === route.variantId)) {
    return route.variantId;
  }
  return game ? legacyLeaderVariantId(route.variantId, game) : undefined;
}

function legacyLeaderVariantId(variantId: string, game: GameDefinition) {
  if (game.id !== 'country-leaders') {
    return undefined;
  }

  const match = variantId.match(/^(.*)-heads-of-(government|state)$/);
  if (!match) {
    return undefined;
  }

  const [, countrySlug, role] = match;
  const candidates = game.variants?.filter((variant) => variant.id.startsWith(`${countrySlug}-`)) ?? [];
  const preferredSuffixes =
    role === 'government'
      ? ['prime-ministers', 'presidents', 'federal-chancellors', 'chancellors', 'premiers', 'chief-ministers']
      : ['monarchs', 'presidents', 'kings', 'queens', 'emirs', 'sultans', 'sovereign-princes'];

  for (const suffix of preferredSuffixes) {
    const candidate = candidates.find((variant) => variant.id === `${countrySlug}-${suffix}`);
    if (candidate) {
      return candidate.id;
    }
  }

  return candidates[0]?.id;
}

export function isReverseGamePath(pathname: string) {
  return gameRouteFromPath(pathname)?.reverse ?? false;
}

export function gameFromPath(pathname: string, games: GameDefinition[]) {
  const gameId = gameIdFromPath(pathname);
  return gameId ? games.find((game) => game.id === gameId) ?? null : null;
}

export function catalogRouteFromPath(pathname: string, games: GameDefinition[]) {
  const normalized = pathname.endsWith('/') ? pathname.slice(0, -1) : pathname;
  if (!normalized.startsWith(CATEGORY_PREFIX)) {
    return null;
  }

  const [encodedCategory, encodedFirst, encodedSecond] = normalized.slice(CATEGORY_PREFIX.length).split('/');
  const decodedCategory = decodeURIComponent(encodedCategory ?? '');
  const category = (decodedCategory === 'entertainment' ? 'culture' : decodedCategory) as CategoryId;
  if (!games.some((game) => game.category === category)) {
    return null;
  }

  if (!encodedFirst) {
    return { category, collection: undefined, subcategory: undefined };
  }

  const firstSlug = decodeURIComponent(encodedFirst);
  const secondSlug = encodedSecond ? decodeURIComponent(encodedSecond) : undefined;
  const subcategory = games.find((game) => game.category === category && routeSlug(game.subcategory) === firstSlug)?.subcategory;

  if (subcategory) {
    const collection = secondSlug
      ? games.find((game) => game.category === category && game.subcategory === subcategory && routeSlug(game.collection) === secondSlug)?.collection
      : undefined;
    return { category, collection, subcategory };
  }

  const collection = games.find((game) => game.category === category && routeSlug(game.collection) === firstSlug)?.collection;
  return collection ? { category, collection, subcategory: undefined } : { category, collection: undefined, subcategory: undefined };
}
