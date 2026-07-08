import { Brain, Dumbbell, FlaskConical, Film, Flag, Globe2, Landmark, Search, Trophy } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { categories, games } from './data/catalog';
import type { CategoryDefinition, CategoryId, GameDefinition } from './game/types';
import { GameRunner } from './components/GameRunner';
import { catalogPath, catalogRouteFromPath, gameFromPath, gamePath, gameVariantIdFromPath, isReverseGamePath } from './game/routes';

const icons: Record<CategoryId, typeof Globe2> = {
  geography: Globe2,
  history: Landmark,
  science: FlaskConical,
  sports: Trophy,
  culture: Brain,
};

function categoryCount(categoryId: CategoryId) {
  return games.filter((game) => game.category === categoryId).length;
}

function firstCategorySubcategory(categoryId: CategoryId, collection?: string) {
  const collectionGame = collection ? games.find((game) => game.category === categoryId && game.collection === collection) : undefined;
  return collectionGame?.subcategory ?? games.find((game) => game.category === categoryId)?.subcategory ?? 'All';
}

function firstCategoryCollection(categoryId: CategoryId, subcategory?: string) {
  return (
    games.find((game) => game.category === categoryId && game.subcategory === subcategory)?.collection ??
    games.find((game) => game.category === categoryId)?.collection ??
    'All'
  );
}

function collectionAvailable(categoryId: CategoryId, subcategory: string, collection: string) {
  return games.some((game) => game.category === categoryId && game.subcategory === subcategory && game.collection === collection);
}

function initialCatalogRoute() {
  const routedGame = gameFromPath(window.location.pathname, games);
  if (routedGame) {
    return {
      category: routedGame.category,
      collection: routedGame.collection,
      subcategory: routedGame.subcategory,
    };
  }

  const routedCatalog = catalogRouteFromPath(window.location.pathname, games);
  const category = routedCatalog?.category ?? 'geography';
  const subcategory = routedCatalog?.subcategory ?? firstCategorySubcategory(category, routedCatalog?.collection);
  const collection =
    routedCatalog?.collection && collectionAvailable(category, subcategory, routedCatalog.collection)
      ? routedCatalog.collection
      : firstCategoryCollection(category, subcategory);
  return {
    category,
    collection,
    subcategory,
  };
}

export function App() {
  const initialRoute = useMemo(initialCatalogRoute, []);
  const [selectedCategory, setSelectedCategory] = useState<CategoryId>(initialRoute.category);
  const [selectedCollection, setSelectedCollection] = useState(initialRoute.collection);
  const [selectedSubcategory, setSelectedSubcategory] = useState(initialRoute.subcategory);
  const [query, setQuery] = useState('');
  const [activeGame, setActiveGame] = useState<GameDefinition | null>(() => gameFromPath(window.location.pathname, games));
  const [activeGameReversed, setActiveGameReversed] = useState(() => isReverseGamePath(window.location.pathname));
  const [activeGameVariantId, setActiveGameVariantId] = useState(() => gameVariantIdFromPath(window.location.pathname, games));

  useEffect(() => {
    function syncRoute() {
      const routedGame = gameFromPath(window.location.pathname, games);
      setActiveGame(routedGame);
      setActiveGameReversed(isReverseGamePath(window.location.pathname));
      setActiveGameVariantId(gameVariantIdFromPath(window.location.pathname, games));
      if (routedGame) {
        setSelectedCategory(routedGame.category);
        setSelectedCollection(routedGame.collection);
        setSelectedSubcategory(routedGame.subcategory);
        return;
      }

      const routedCatalog = catalogRouteFromPath(window.location.pathname, games);
      if (routedCatalog) {
        const subcategory = routedCatalog.subcategory ?? firstCategorySubcategory(routedCatalog.category, routedCatalog.collection);
        const collection =
          routedCatalog.collection && collectionAvailable(routedCatalog.category, subcategory, routedCatalog.collection)
            ? routedCatalog.collection
            : firstCategoryCollection(routedCatalog.category, subcategory);
        setSelectedCategory(routedCatalog.category);
        setSelectedSubcategory(subcategory);
        setSelectedCollection(collection);
      }
    }

    syncRoute();
    window.addEventListener('popstate', syncRoute);
    return () => window.removeEventListener('popstate', syncRoute);
  }, []);

  const category = categories.find((item) => item.id === selectedCategory) ?? categories[0];
  const subcategories = useMemo(() => {
    const values = games
      .filter((game) => game.category === selectedCategory)
      .map((game) => game.subcategory);
    return Array.from(new Set(values));
  }, [selectedCategory]);
  const collections = useMemo(() => {
    const values = games
      .filter((game) => game.category === selectedCategory)
      .filter((game) => game.subcategory === selectedSubcategory)
      .map((game) => game.collection);
    return Array.from(new Set(values));
  }, [selectedCategory, selectedSubcategory]);

  const filteredGames = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return games.filter((game) => {
      const categoryMatches = game.category === selectedCategory;
      const collectionMatches = game.collection === selectedCollection;
      const subcategoryMatches = game.subcategory === selectedSubcategory;
      const queryMatches =
        normalizedQuery.length === 0 ||
        [game.title, game.collection, game.subcategory, game.description].join(' ').toLowerCase().includes(normalizedQuery);
      return categoryMatches && collectionMatches && subcategoryMatches && queryMatches;
    });
  }, [query, selectedCategory, selectedCollection, selectedSubcategory]);
  const groupedGames = useMemo(() => {
    const groups = new Map<string, GameDefinition[]>();
    for (const game of filteredGames) {
      const current = groups.get(game.collection) ?? [];
      current.push(game);
      groups.set(game.collection, current);
    }
    return [...groups.entries()].sort(([first], [second]) => first.localeCompare(second));
  }, [filteredGames]);
  const subcategoryLabel = selectedCategory === 'geography' ? 'Regions' : 'Subcategories';

  if (activeGame) {
    return (
      <GameRunner
        game={activeGame}
        initialReversed={activeGameReversed}
        initialVariantId={activeGameVariantId}
        onReverseChange={(reversed) => {
          window.history.pushState({}, '', gamePath(activeGame.id, reversed, activeGameVariantId));
          setActiveGameReversed(reversed);
        }}
        onVariantChange={(variantId) => {
          window.history.pushState({}, '', gamePath(activeGame.id, activeGameReversed, variantId));
          setActiveGameVariantId(variantId);
        }}
        onBack={() => {
          window.history.pushState({}, '', catalogPath(activeGame.category, activeGame.collection, activeGame.subcategory));
          setActiveGame(null);
          setActiveGameReversed(false);
          setActiveGameVariantId(undefined);
        }}
      />
    );
  }

  return (
    <main className="app-shell">
      <CatalogHeader />
      <div className="catalog-layout">
        <aside className="category-rail">
          {categories.map((item) => (
            <CategoryButton
              key={item.id}
              category={item}
              active={item.id === selectedCategory}
              onClick={() => {
                const subcategory = firstCategorySubcategory(item.id);
                const collection = firstCategoryCollection(item.id, subcategory);
                window.history.pushState({}, '', catalogPath(item.id, collection, subcategory));
                setSelectedCategory(item.id);
                setSelectedSubcategory(subcategory);
                setSelectedCollection(collection);
              }}
            />
          ))}
        </aside>

        <section className="catalog-main">
          <div className="category-heading">
            <div>
              <span className="brand-pill">
                <Dumbbell size={16} />
                TriviaGym
              </span>
              <h1>{category.name}</h1>
              <p>{category.blurb}</p>
            </div>
            <div className="category-stat">
              <strong>{categoryCount(category.id)}</strong>
              <span>games</span>
            </div>
          </div>

          <div className="filter-bar">
            <div className="search-box">
              <Search size={18} />
              <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search games" />
            </div>
            <div className="collection-tabs" aria-label={subcategoryLabel}>
              {subcategories.map((subcategory) => (
                <button
                  key={subcategory}
                  className={subcategory === selectedSubcategory ? 'active' : ''}
                  type="button"
                  onClick={() => {
                    const collection = firstCategoryCollection(selectedCategory, subcategory);
                    window.history.pushState({}, '', catalogPath(selectedCategory, collection, subcategory));
                    setSelectedSubcategory(subcategory);
                    setSelectedCollection(collection);
                  }}
                  data-testid={`subcategory-${selectedCategory}-${subcategory.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}
                >
                  {subcategory}
                </button>
              ))}
            </div>
            <div className="subtabs" aria-label="Collections">
              {collections.map((collection) => (
                <button
                  key={collection}
                  className={collection === selectedCollection ? 'active' : ''}
                  type="button"
                  onClick={() => {
                    window.history.pushState({}, '', catalogPath(selectedCategory, collection, selectedSubcategory));
                    setSelectedCollection(collection);
                  }}
                  data-testid={`collection-${selectedCategory}-${collection.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}
                >
                  {collection}
                </button>
              ))}
            </div>
          </div>

          <div className="collection-stack">
            {groupedGames.map(([collection, collectionGames]) => (
              <section className="collection-section" key={collection}>
                <div className="collection-heading">
                  <div>
                    <h2>{collection}</h2>
                    <p>{collectionGames.length} drill{collectionGames.length === 1 ? '' : 's'} in this set</p>
                  </div>
                </div>
                <div className="game-grid">
                  {collectionGames.map((game) => (
                    <GameCard
                      key={game.id}
                      game={game}
                      onPlay={() => {
                        window.history.pushState({}, '', gamePath(game.id));
                        setActiveGameReversed(false);
                        setActiveGameVariantId(undefined);
                        setSelectedCategory(game.category);
                        setSelectedCollection(game.collection);
                        setSelectedSubcategory(game.subcategory);
                        setActiveGame(game);
                      }}
                    />
                  ))}
                </div>
              </section>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}

function CatalogHeader() {
  return (
    <header className="site-header">
      <div className="logo-mark">
        <Dumbbell size={24} />
      </div>
      <div>
        <strong>TriviaGym</strong>
        <span>Practice sets for recall, speed, and map memory</span>
      </div>
      <div className="header-score">
        <Flag size={16} />
        {games.length} drills
      </div>
    </header>
  );
}

function CategoryButton({ category, active, onClick }: { category: CategoryDefinition; active: boolean; onClick: () => void }) {
  const Icon = icons[category.id];
  return (
    <button className={active ? 'category-button active' : 'category-button'} type="button" onClick={onClick} data-category-id={category.id}>
      <Icon size={19} />
      <span>{category.name}</span>
      <strong>{categoryCount(category.id)}</strong>
    </button>
  );
}

function GameCard({ game, onPlay }: { game: GameDefinition; onPlay: () => void }) {
  const Icon = game.visual === 'map' ? Globe2 : game.visual === 'image' ? Film : ['solar', 'periodic', 'anatomy'].includes(game.visual) ? FlaskConical : Dumbbell;
  return (
    <article className="game-card" data-game-id={game.id}>
      <div className="game-card-top">
        <div className="game-icon">
          <Icon size={20} />
        </div>
        <span>{game.mode}</span>
      </div>
      <h2>{game.title}</h2>
      <p>{game.description}</p>
      <div className="game-card-meta">
        <span>{game.collection}</span>
        <span>{game.items.length} answers</span>
      </div>
      <button type="button" onClick={onPlay} data-testid={`play-${game.id}`}>
        Play
      </button>
    </article>
  );
}
