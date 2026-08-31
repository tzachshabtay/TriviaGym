import { copyFile, mkdir } from 'node:fs/promises';
import path from 'node:path';
import { createServer } from 'vite';

const DIST_DIR = path.resolve('dist');
const INDEX_HTML = path.join(DIST_DIR, 'index.html');

function isVisualPinpointGame(game) {
  return ['map', 'periodic', 'solar', 'anatomy'].includes(game.visual);
}

function addRoute(routes, route) {
  const cleanRoute = route.replace(/\/+/g, '/').replace(/\/$/, '') || '/';
  routes.add(cleanRoute);
}

async function copyIndexToRoute(route) {
  const normalized = route.replace(/^\/+|\/+$/g, '');
  if (!normalized) {
    return;
  }
  const destination = path.join(DIST_DIR, ...normalized.split('/'), 'index.html');
  await mkdir(path.dirname(destination), { recursive: true });
  await copyFile(INDEX_HTML, destination);
}

const server = await createServer({
  appType: 'custom',
  logLevel: 'silent',
  server: { middlewareMode: true },
});

try {
  const [{ games, categories }, routesModule] = await Promise.all([
    server.ssrLoadModule('/src/data/catalog.ts'),
    server.ssrLoadModule('/src/game/routes.ts'),
  ]);
  const { catalogPath, gamePath } = routesModule;
  const routes = new Set(['/']);

  for (const category of categories) {
    addRoute(routes, catalogPath(category.id, undefined, undefined, ''));
  }

  for (const game of games) {
    addRoute(routes, catalogPath(game.category, game.collection, game.subcategory, ''));
    if (game.category === 'culture') {
      addRoute(routes, catalogPath('entertainment', game.collection, game.subcategory, ''));
    }

    addRoute(routes, gamePath(game.id, false, undefined, ''));
    const hasReverseRoute = Boolean(game.reverse) || game.clickReverse === true || isVisualPinpointGame(game);
    if (hasReverseRoute) {
      addRoute(routes, gamePath(game.id, true, undefined, ''));
    }

    for (const variant of game.variants ?? []) {
      addRoute(routes, gamePath(game.id, false, variant.id, ''));
      if (hasReverseRoute) {
        addRoute(routes, gamePath(game.id, true, variant.id, ''));
      }
    }
  }

  for (const route of routes) {
    await copyIndexToRoute(route);
  }
  await copyFile(INDEX_HTML, path.join(DIST_DIR, '404.html'));
  console.log(`Added ${routes.size - 1} static route shells and a 404 fallback.`);
} finally {
  await server.close();
}
