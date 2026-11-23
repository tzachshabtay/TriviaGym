import { describe, expect, it } from 'vitest';
import { games } from '../data/catalog';
import { buildAnswerIndex, matchesItem, normalizeAnswer } from '../game/matcher';
import { catalogPath, catalogRouteFromPath, gameFromPath, gameIdFromPath, gamePath, gameVariantIdFromPath, isReverseGamePath } from '../game/routes';

describe('answer matcher', () => {
  it('normalizes punctuation, accents, and common leading articles', () => {
    expect(normalizeAnswer('  The City of Washington, D.C. ')).toBe('washington d c');
    expect(normalizeAnswer('São   Paulo')).toBe('sao paulo');
  });

  it('accepts aliases', () => {
    const game = games.find((candidate) => candidate.id === 'capitals-world-sprint');
    const item = game?.items.find((candidate) => candidate.prompt === 'United States');
    expect(item).toBeDefined();
    expect(matchesItem('DC', item!)).toBe(true);
  });

  it('does not require punctuation symbols in answers', () => {
    const capitals = games.find((candidate) => candidate.id === 'capitals-world-sprint');
    const chad = capitals?.items.find((candidate) => candidate.prompt === 'Chad');
    const tonga = capitals?.items.find((candidate) => candidate.prompt === 'Tonga');
    const antigua = capitals?.items.find((candidate) => candidate.prompt === 'Antigua and Barbuda');
    expect(chad).toBeDefined();
    expect(tonga).toBeDefined();
    expect(antigua).toBeDefined();
    expect(matchesItem('ndjamena', chad!)).toBe(true);
    expect(matchesItem('nukualofa', tonga!)).toBe(true);
    expect(matchesItem('st johns', antigua!)).toBe(true);
  });

  it('accepts common anatomy shorthand names', () => {
    const muscles = games.find((candidate) => candidate.id === 'major-muscles-body-map');
    const bones = games.find((candidate) => candidate.id === 'bones-skeleton-map');
    const muscleIndex = buildAnswerIndex(muscles!.items);
    const boneIndex = buildAnswerIndex(bones!.items);
    expect(muscleIndex.get(normalizeAnswer('biceps'))?.answer).toBe('Biceps brachii');
    expect(muscleIndex.get(normalizeAnswer('bicep'))?.answer).toBe('Biceps brachii');
    expect(muscleIndex.get(normalizeAnswer('triceps'))?.answer).toBe('Triceps brachii');
    expect(muscleIndex.get(normalizeAnswer('pec'))?.answer).toBe('Pectoralis major');
    expect(muscleIndex.get(normalizeAnswer('quad'))?.answer).toBe('Quadriceps femoris');
    expect(muscleIndex.get(normalizeAnswer('calf'))?.answer).toBe('Gastrocnemius');
    expect(matchesItem('tricep', muscles!.items.find((item) => item.answer === 'Triceps brachii')!)).toBe(true);
    expect(boneIndex.get(normalizeAnswer('collar bone'))?.answer).toBe('Clavicle');
    expect(boneIndex.get(normalizeAnswer('knee cap'))?.answer).toBe('Patella');
    expect(boneIndex.get(normalizeAnswer('shin bone'))?.answer).toBe('Tibia');
  });

  it('does not accept incidental country codes as country names', () => {
    const game = games.find((candidate) => candidate.id === 'countries-world-atlas');
    const iceland = game?.items.find((candidate) => candidate.answer === 'Iceland');
    const canada = game?.items.find((candidate) => candidate.answer === 'Canada');
    expect(iceland).toBeDefined();
    expect(canada).toBeDefined();
    expect(matchesItem('is', iceland!)).toBe(false);
    expect(matchesItem('can', canada!)).toBe(false);
    expect(matchesItem('Iceland', iceland!)).toBe(true);
    expect(matchesItem('Canada', canada!)).toBe(true);
  });

  it('accepts St as an alias for Saint country names', () => {
    const game = games.find((candidate) => candidate.id === 'countries-world-atlas');
    const saintVincent = game?.items.find((candidate) => candidate.answer === 'Saint Vincent and the Grenadines');
    expect(saintVincent).toBeDefined();
    expect(matchesItem('st vincent', saintVincent!)).toBe(true);
  });

  it('rejects weak generated country-name fragments', () => {
    const game = games.find((candidate) => candidate.id === 'countries-world-atlas');
    const examples = [
      ['thai', 'Thailand'],
      ['timor', 'Timor-Leste'],
      ['lao', 'Laos'],
      ['saudi', 'Saudi Arabia'],
    ] as const;

    for (const [input, answer] of examples) {
      const item = game?.items.find((candidate) => candidate.answer === answer);
      expect(item).toBeDefined();
      expect(matchesItem(input, item!)).toBe(false);
      expect(matchesItem(answer, item!)).toBe(true);
    }
  });

  it('rejects weak capital and state fragments', () => {
    const capitals = games.find((candidate) => candidate.id === 'capitals-world-atlas');
    const states = games.find((candidate) => candidate.id === 'us-states-grid');
    const washington = capitals?.items.find((candidate) => candidate.answer === 'Washington D.C.');
    const california = states?.items.find((candidate) => candidate.answer === 'California');
    expect(washington).toBeDefined();
    expect(california).toBeDefined();
    expect(matchesItem('was', washington!)).toBe(false);
    expect(matchesItem('cal', california!)).toBe(false);
    expect(buildAnswerIndex(capitals!.items).get(normalizeAnswer('was'))).toBeUndefined();
    expect(buildAnswerIndex(states!.items).get(normalizeAnswer('cal'))).toBeUndefined();
    expect(buildAnswerIndex(states!.items).get(normalizeAnswer('wa'))).toBeUndefined();
    expect(buildAnswerIndex(states!.items).get(normalizeAnswer('ca'))).toBeUndefined();
  });

  it('accepts curated historic and common country aliases', () => {
    const game = games.find((candidate) => candidate.id === 'countries-world-atlas');
    const examples = [
      ['macedonia', 'North Macedonia'],
      ['china', 'China'],
      ['burma', 'Myanmar'],
      ['swaziland', 'Eswatini'],
    ] as const;

    for (const [input, answer] of examples) {
      const item = game?.items.find((candidate) => candidate.answer === answer);
      expect(item).toBeDefined();
      expect(matchesItem(input, item!)).toBe(true);
    }
  });

  it('prefers exact answer names over aliases from other items', () => {
    const game = games.find((candidate) => candidate.id === 'countries-world-atlas');
    expect(game).toBeDefined();
    const index = buildAnswerIndex(game!.items);
    expect(index.get(normalizeAnswer('china'))?.answer).toBe('China');
  });

  it('accepts natural base titles for answers that include a trailing year', () => {
    const artistSongs = games.find((game) => game.id === 'artist-songs');
    const eltonJohn = artistSongs?.variants?.find((variant) => variant.name === 'Elton John');
    const candle = eltonJohn?.items.find((item) => item.answer === 'Candle in the Wind 1997');
    expect(candle).toBeDefined();
    expect(matchesItem('candle in the wind', candle!)).toBe(true);
    expect(buildAnswerIndex(eltonJohn!.items).get(normalizeAnswer('candle in the wind'))?.answer).toBe('Candle in the Wind 1997');
  });

  it('uses current and supplemental world capital answers', () => {
    const capitals = games.find((candidate) => candidate.id === 'capitals-world-sprint');
    const bolivia = capitals?.items.find((candidate) => candidate.prompt === 'Bolivia');
    const mongolia = capitals?.items.find((candidate) => candidate.prompt === 'Mongolia');
    const equatorialGuinea = capitals?.items.find((candidate) => candidate.prompt === 'Equatorial Guinea');
    const kiribati = capitals?.items.find((candidate) => candidate.prompt === 'Kiribati');
    const eswatini = capitals?.items.find((candidate) => candidate.prompt === 'Eswatini');
    const ukraine = capitals?.items.find((candidate) => candidate.prompt === 'Ukraine');
    expect(bolivia).toBeDefined();
    expect(mongolia).toBeDefined();
    expect(equatorialGuinea).toBeDefined();
    expect(kiribati).toBeDefined();
    expect(eswatini).toBeDefined();
    expect(ukraine).toBeDefined();
    expect(matchesItem('La Paz', bolivia!)).toBe(true);
    expect(matchesItem('Ulaanbaatar', mongolia!)).toBe(true);
    expect(matchesItem('Tarawa', kiribati!)).toBe(true);
    expect(matchesItem('Mbabane', eswatini!)).toBe(true);
    expect(matchesItem('Kiev', ukraine!)).toBe(true);
    expect(equatorialGuinea?.answer).toBe('Ciudad de la Paz');
    expect(matchesItem('Ciudad de la Paz', equatorialGuinea!)).toBe(true);
    expect(matchesItem('Malabo', equatorialGuinea!)).toBe(false);
  });
});

describe('catalog', () => {
  it('contains playable games in every category', () => {
    const categories = new Set(games.map((game) => game.category));
    expect(categories).toEqual(new Set(['geography', 'history', 'science', 'sports', 'culture']));
    expect(games.some((game) => game.category === 'culture' && game.collection === 'Actors and Movies')).toBe(true);
    expect(games.some((game) => (game.category as string) === 'entertainment')).toBe(false);
  });

  it('has stable unique game ids and non-empty answer sets', () => {
    const ids = new Set<string>();
    for (const game of games) {
      expect(ids.has(game.id)).toBe(false);
      ids.add(game.id);
      expect(game.items.length).toBeGreaterThanOrEqual(4);
      for (const item of game.items) {
        expect(item.answer).not.toHaveLength(0);
      }
    }
  }, 10000);

  it('uses the generated full country set for world geography drills', () => {
    const countries = games.find((game) => game.id === 'countries-world-atlas');
    const capitals = games.find((game) => game.id === 'capitals-world-sprint');
    const flags = games.find((game) => game.id === 'flags-world-sprint');
    expect(countries?.items.length).toBe(197);
    expect(capitals?.items.length).toBe(197);
    expect(flags?.items.length).toBe(197);
    expect(flags?.visual).toBe('image');
    expect(countries?.items.map((item) => item.answer)).toEqual(expect.arrayContaining(['Kosovo', 'Palestine', 'Taiwan']));
    expect(flags?.items.map((item) => item.answer)).toEqual(expect.arrayContaining(['Kosovo', 'Palestine', 'Taiwan']));
    expect(flags?.items.every((item) => item.imageUrl?.startsWith('https://flagcdn.com/w640/'))).toBe(true);
  });

  it('includes dropdown list games for authors, country cities, and country leaders', () => {
    const authorBooks = games.find((game) => game.id === 'author-books');
    const janeAusten = authorBooks?.variants?.find((variant) => variant.name === 'Jane Austen');
    expect(authorBooks?.variantLabel).toBe('Author');
    expect(authorBooks?.variants?.length).toBeGreaterThanOrEqual(40);
    expect(janeAusten?.items.map((item) => item.answer)).toEqual(expect.arrayContaining(['Pride and Prejudice', 'Emma']));

    const countryCities = games.find((game) => game.id === 'country-cities');
    const unitedStates = countryCities?.variants?.find((variant) => variant.name === 'United States');
    const netherlands = countryCities?.variants?.find((variant) => variant.name === 'Netherlands');
    expect(countryCities?.variantLabel).toBe('Country');
    expect(countryCities?.variants?.length).toBe(197);
    expect(unitedStates?.items.map((item) => item.answer).slice(0, 4)).toEqual(['New York City', 'Los Angeles', 'Chicago', 'Houston']);
    expect(netherlands?.items.map((item) => item.answer).slice(0, 4)).toEqual(['Amsterdam', 'Rotterdam', 'The Hague', 'Utrecht']);
    const usPopulations = unitedStates?.items.slice(0, 6).map((item) => Number(item.prompt.replace(/,/g, ''))) ?? [];
    expect(usPopulations).toEqual([...usPopulations].sort((first, second) => second - first));

    const countryLeaders = games.find((game) => game.id === 'country-leaders');
    const usPresidents = countryLeaders?.variants?.find((variant) => variant.name === 'United States - Presidents');
    const israelPrimeMinisters = countryLeaders?.variants?.find((variant) => variant.name === 'Israel - Prime Ministers');
    const ukPrimeMinisters = countryLeaders?.variants?.find((variant) => variant.name === 'United Kingdom - Prime Ministers');
    const ukMonarchs = countryLeaders?.variants?.find((variant) => variant.name === 'United Kingdom - Monarchs');
    const germanyChancellors = countryLeaders?.variants?.find((variant) => variant.name === 'Germany - Federal Chancellors');
    const canadaPrimeMinisters = countryLeaders?.variants?.find((variant) => variant.name === 'Canada - Prime Ministers');
    const leaderCountries = new Set(countryLeaders?.variants?.map((variant) => variant.name.split(' - ')[0]) ?? []);
    const churchillRows = ukPrimeMinisters?.items.filter((item) => item.answer === 'Winston Churchill') ?? [];
    const trumpRows = usPresidents?.items.filter((item) => item.answer === 'Donald Trump') ?? [];
    expect(countryLeaders?.variantLabel).toBe('Country / role');
    expect(countryLeaders?.variants?.length).toBeGreaterThanOrEqual(300);
    expect(leaderCountries.size).toBe(197);
    expect(usPresidents?.items.length).toBe(47);
    expect(usPresidents?.items.slice(0, 4).map((item) => [item.prompt, item.answer])).toEqual([
      ['1789', 'George Washington'],
      ['1797', 'John Adams'],
      ['1801', 'Thomas Jefferson'],
      ['1809', 'James Madison'],
    ]);
    expect(usPresidents?.items.at(-1)?.prompt).toBe('2025');
    expect(usPresidents?.items.at(-1)?.answer).toBe('Donald Trump');
    expect(trumpRows.length).toBe(2);
    expect(matchesItem('Washington', usPresidents!.items[0])).toBe(true);
    expect(usPresidents?.items.filter((item) => matchesItem('Bush', item)).map((item) => item.answer)).toEqual(['George H. W. Bush', 'George W. Bush']);
    expect(usPresidents?.items.filter((item) => matchesItem('Cleveland', item)).map((item) => item.answer)).toEqual(['Grover Cleveland', 'Grover Cleveland']);
    expect(buildAnswerIndex(usPresidents!.items).get(normalizeAnswer('Bush'))?.answer).toBe('George H. W. Bush');
    expect(israelPrimeMinisters?.items.slice(-2).map((item) => item.answer)).toEqual(['Yair Lapid', 'Benjamin Netanyahu']);
    expect(israelPrimeMinisters?.items.at(-1)?.answer).toBe('Benjamin Netanyahu');
    expect(ukPrimeMinisters?.items.length).toBeGreaterThanOrEqual(80);
    expect(ukPrimeMinisters?.items.slice(0, 4).map((item) => [item.prompt, item.answer])).toEqual([
      ['1721', 'Robert Walpole'],
      ['1742', 'Spencer Compton, 1st Earl of Wilmington'],
      ['1743', 'Henry Pelham'],
      ['1754', 'Thomas Pelham-Holles, 1st Duke of Newcastle-upon-Tyne'],
    ]);
    expect(ukPrimeMinisters?.items.map((item) => item.answer)).toEqual(expect.arrayContaining(['Keir Starmer', 'Margaret Thatcher', 'Winston Churchill']));
    expect(ukPrimeMinisters?.items.at(-1)?.answer).toBe('Keir Starmer');
    expect(germanyChancellors?.items.map((item) => item.answer)).toEqual(expect.arrayContaining(['Konrad Adenauer', 'Angela Merkel', 'Friedrich Merz']));
    expect(canadaPrimeMinisters?.items.slice(0, 3).map((item) => [item.prompt, item.answer])).toEqual([
      ['1867', 'John A. Macdonald'],
      ['1873', 'Alexander Mackenzie'],
      ['1878', 'John A. Macdonald'],
    ]);
    expect(ukMonarchs?.items.length).toBe(46);
    expect(ukMonarchs?.items.slice(0, 4).map((item) => [item.prompt, item.answer])).toEqual([
      ['1066', 'William I'],
      ['1087', 'William II'],
      ['1100', 'Henry I'],
      ['1135', 'Stephen'],
    ]);
    expect(ukMonarchs?.items.map((item) => item.answer)).toEqual(expect.arrayContaining(['Charles III', 'Elizabeth II', 'George VI', 'Lady Jane Grey', 'Matilda']));
    expect(matchesItem('George', ukMonarchs!.items.find((item) => item.answer === 'George VI')!)).toBe(true);
    expect(matchesItem('Charles', ukMonarchs!.items.find((item) => item.answer === 'Charles III')!)).toBe(true);
    expect(matchesItem('VI', ukMonarchs!.items.find((item) => item.answer === 'George VI')!)).toBe(false);
    expect(churchillRows.length).toBeGreaterThanOrEqual(2);
  });

  it('includes transcontinental countries in each applicable continent drill', () => {
    const europe = games.find((game) => game.id === 'countries-europe-atlas');
    const asia = games.find((game) => game.id === 'countries-asia-atlas');
    expect(europe?.items.map((item) => item.answer)).toEqual(expect.arrayContaining(['Russia', 'Türkiye']));
    expect(asia?.items.map((item) => item.answer)).toEqual(expect.arrayContaining(['Russia', 'Türkiye']));
  });

  it('adds regional flag drills from the country catalog', () => {
    const countryDrills = games.filter((game) => game.collection === 'Countries' && game.id.endsWith('-atlas'));
    for (const countryDrill of countryDrills) {
      const region = countryDrill.subcategory.toLowerCase().replace(/[^a-z0-9]+/g, '-');
      const flagDrill = games.find((game) => game.id === `flags-${region}-sprint`);
      expect(flagDrill?.items.length, countryDrill.subcategory).toBe(countryDrill.items.length);
      expect(flagDrill?.items.map((item) => item.answer)).toEqual(countryDrill.items.map((item) => item.answer));
    }
  });

  it('includes full US state map drills', () => {
    const states = games.find((game) => game.id === 'us-states-grid');
    const capitals = games.find((game) => game.id === 'us-state-capitals-map');
    expect(states?.title).toBe('US State Map');
    expect(states?.visual).toBe('map');
    expect(states?.items.length).toBe(50);
    expect(capitals?.visual).toBe('map');
    expect(capitals?.items.length).toBe(50);
    expect(states?.items.map((item) => item.answer)).toEqual(expect.arrayContaining(['California', 'Rhode Island', 'Wyoming']));
  });

  it('uses complete answer sets for complete-set games', () => {
    expect(games.some((game) => game.collection === 'US Presidents')).toBe(false);
    expect(games.find((game) => game.id === 'elements-prompt')?.items.length).toBe(118);
    expect(games.find((game) => game.id === 'elements-prompt')?.reverse?.items.length).toBe(118);
    expect(games.find((game) => game.id === 'world-cup-winners')?.items.length).toBe(22);
    expect(games.find((game) => game.id === 'olympic-hosts')?.items.length).toBe(30);
  });

  it('has science map-equivalent games for planets, elements, and anatomy', () => {
    const planetPinpoint = games.find((game) => game.id === 'planet-pinpoint');
    const periodicTable = games.find((game) => game.id === 'elements-periodic-table');
    const muscleMap = games.find((game) => game.id === 'major-muscles-body-map');
    const musclePinpoint = games.find((game) => game.id === 'major-muscles-pinpoint');
    const skeletonMap = games.find((game) => game.id === 'bones-skeleton-map');
    const bonePinpoint = games.find((game) => game.id === 'bones-pinpoint');
    const dinosaurList = games.find((game) => game.id === 'dinosaur-types-list');
    const dinosaurImages = games.find((game) => game.id === 'dinosaur-images');
    expect(planetPinpoint?.visual).toBe('solar');
    expect(planetPinpoint?.mode).toBe('prompt');
    expect(planetPinpoint?.items.length).toBe(8);
    expect(planetPinpoint?.items.every((item) => item.science?.x && item.science?.radius)).toBe(true);
    expect(periodicTable?.visual).toBe('periodic');
    expect(periodicTable?.mode).toBe('list');
    expect(periodicTable?.items.length).toBe(118);
    expect(periodicTable?.items.every((item) => item.science?.symbol && item.science?.atomicNumber && item.science?.group && item.science?.period)).toBe(true);
    expect(periodicTable?.items.every((item) => item.science?.category && item.science.category !== 'unknown')).toBe(true);
    expect(muscleMap?.visual).toBe('anatomy');
    expect(muscleMap?.mode).toBe('list');
    expect(muscleMap?.items.length).toBeGreaterThanOrEqual(40);
    expect(muscleMap?.items.map((item) => item.answer)).toEqual(expect.arrayContaining(['Pectoralis major', 'Rectus abdominis', 'Trapezius', 'Gastrocnemius']));
    expect(muscleMap?.items.every((item) => item.science?.diagram === 'muscles' && item.science.x && item.science.y)).toBe(true);
    expect(muscleMap?.items.find((item) => item.answer === 'Biceps brachii')?.prompt).toBe('upper arm, front');
    expect(muscleMap?.items.find((item) => item.answer === 'Triceps brachii')?.prompt).toBe('upper arm, back');
    expect(musclePinpoint?.visual).toBe('anatomy');
    expect(musclePinpoint?.mode).toBe('prompt');
    expect(skeletonMap?.visual).toBe('anatomy');
    expect(skeletonMap?.mode).toBe('list');
    expect(skeletonMap?.items.length).toBeGreaterThanOrEqual(40);
    expect(skeletonMap?.items.map((item) => item.answer)).toEqual(expect.arrayContaining(['Skull', 'Clavicle', 'Sternum', 'Femur', 'Tibia']));
    expect(skeletonMap?.items.every((item) => item.science?.diagram === 'skeleton' && item.science.x && item.science.y)).toBe(true);
    expect(skeletonMap?.items.find((item) => item.answer === 'Humerus')?.prompt).toBe('upper arm, front');
    expect(skeletonMap?.items.find((item) => item.answer === 'Tibia')?.prompt).toBe('shin, front');
    expect(bonePinpoint?.visual).toBe('anatomy');
    expect(bonePinpoint?.mode).toBe('prompt');
    expect(dinosaurList?.subcategory).toBe('Paleontology');
    expect(dinosaurList?.collection).toBe('Dinosaurs');
    expect(dinosaurList?.mode).toBe('list');
    expect(dinosaurList?.items.length).toBeGreaterThanOrEqual(75);
    expect(dinosaurList?.items.map((item) => item.answer)).toEqual(expect.arrayContaining(['Tyrannosaurus', 'Triceratops', 'Velociraptor', 'Stegosaurus']));
    expect(matchesItem('t rex', dinosaurList!.items.find((item) => item.answer === 'Tyrannosaurus')!)).toBe(true);
    expect(dinosaurImages?.visual).toBe('image');
    expect(dinosaurImages?.mode).toBe('prompt');
    expect(dinosaurImages?.clickReverse).toBe(true);
    expect(dinosaurImages?.items.length).toBeGreaterThanOrEqual(25);
    expect(dinosaurImages?.items.every((item) => item.imageUrl?.startsWith('https://upload.wikimedia.org/'))).toBe(true);
  });

  it('keeps country and capital pinpoint prompts limited to the highlighted location', () => {
    const pinpointGames = games.filter((game) => game.id.startsWith('countries-') && game.id.endsWith('-prompt')
      || game.id.startsWith('capitals-') && game.id.endsWith('-pinpoint')
      || game.id === 'us-state-capitals-pinpoint');

    expect(pinpointGames).toHaveLength(15);
    for (const game of pinpointGames) {
      expect(new Set(game.items.map((item) => item.prompt)), game.id).toEqual(
        new Set([game.answerLabel === 'Country' ? 'Highlighted map point' : 'Highlighted capital']),
      );
    }
    expect(games.find((game) => game.id === 'capitals-world-sprint')?.items.some((item) => item.prompt === 'France' && item.answer === 'Paris')).toBe(true);
  });

  it('does not accept the visible clue as the answer in anatomy, river, or movie quote drills', () => {
    for (const game of games.filter(({ id }) => ['major-muscles-body-map', 'major-muscles-pinpoint', 'bones-skeleton-map', 'bones-pinpoint', 'river-run', 'movie-quotes'].includes(id))) {
      for (const item of game.items) {
        const clue = game.visual === 'anatomy' ? item.prompt.split(',')[0] : item.prompt;
        expect(matchesItem(clue, item), `${game.id}: ${clue}`).toBe(false);
      }
    }
  });

  it('keeps curated trivia decks large enough to practice', () => {
    const practiceSets = [
      'mountain-climb',
      'river-run',
      'landmark-locator',
      'scientists-prompt',
      'world-cup-scorers',
      'sports-champions',
      'movie-quotes',
      'actor-images',
      'music-albums-prompt',
      'books-authors-prompt',
      'art-artists-prompt',
      'mythology',
      'ancient-empires-prompt',
      'history-years-prompt',
    ];

    for (const id of practiceSets) {
      expect(games.find((game) => game.id === id)?.items.length, id).toBeGreaterThanOrEqual(30);
    }
  });

  it('names map-filling games as maps', () => {
    const mapListGames = games.filter((game) => game.visual === 'map' && game.mode === 'list');
    for (const game of mapListGames) {
      expect(game.title).toContain('Map');
    }
  });

  it('keeps reverse drills inside their forward games', () => {
    expect(games.some((game) => game.id.endsWith('-reverse'))).toBe(false);
    expect(games.find((game) => game.id === 'us-state-capitals')?.reverse?.items.length).toBe(50);
    expect(games.find((game) => game.id === 'capitals-world-sprint')?.reverse?.items.length).toBe(197);
  });

  it('uses selectable movie and song list variants instead of ambiguous prompts', () => {
    expect(games.find((game) => game.id === 'actor-movies-prompt')).toBeUndefined();
    const actorMovies = games.find((game) => game.id === 'actor-movies');
    const artistSongs = games.find((game) => game.id === 'artist-songs');
    const artistGroups = new Set([
      'ABBA',
      'AC/DC',
      'Aerosmith',
      'Bee Gees',
      'Bon Jovi',
      'Coldplay',
      'Fleetwood Mac',
      'Guns N\' Roses',
      'Jay-Z',
      'Led Zeppelin',
      'Metallica',
      'Nirvana',
      'Pearl Jam',
      'Pink Floyd',
      'Queen',
      'Radiohead',
      'Red Hot Chili Peppers',
      'SZA',
      'The Beach Boys',
      'The Beatles',
      'The Doors',
      'The Rolling Stones',
      'The Who',
      'U2',
    ]);
    const sortKey = (name: string, lastName: boolean) => {
      const normalized = name.replace(/^the\s+/i, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
      if (!lastName) {
        return normalized;
      }
      const parts = normalized.split(/\s+/).filter(Boolean);
      const particles = new Set(['da', 'de', 'del', 'der', 'di', 'du', 'la', 'le', 'van', 'von']);
      const lastStart = parts.length >= 3 && particles.has(parts[parts.length - 2]) ? parts.length - 2 : parts.length - 1;
      return `${parts.slice(lastStart).join(' ')} ${parts.slice(0, lastStart).join(' ')}`;
    };
    const movieKey = (title: string) =>
      title
        .replace(/&/g, ' and ')
        .replace(/['’]/g, '')
        .toLowerCase()
        .replace(/\b(one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|thirteen)\b/g, (word) => {
          const numbers: Record<string, string> = {
            one: '1',
            two: '2',
            three: '3',
            four: '4',
            five: '5',
            six: '6',
            seven: '7',
            eight: '8',
            nine: '9',
            ten: '10',
            eleven: '11',
            twelve: '12',
            thirteen: '13',
          };
          return numbers[word] ?? word;
        })
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '');
    expect(actorMovies?.variantLabel).toBe('Actor');
    expect(actorMovies?.variants?.length).toBeGreaterThanOrEqual(95);
    expect(actorMovies?.variants?.find((variant) => variant.name === 'Scarlett Johansson')?.items.map((item) => item.answer)).toEqual(
      expect.arrayContaining(['Lost in Translation', 'Marriage Story', 'Black Widow']),
    );
    expect(actorMovies?.variants?.map((variant) => variant.name)).toEqual(
      expect.arrayContaining([
        'Kevin Costner',
        'Christian Bale',
        'Judi Dench',
        'Will Ferrell',
        'Mel Gibson',
        'Jeff Goldblum',
        'Frances McDormand',
        'Arnold Schwarzenegger',
        'Kevin Spacey',
        'Ben Stiller',
        'Bradley Cooper',
        'Edward Norton',
        'Robert Downey Jr.',
        'Ryan Reynolds',
        'Jake Gyllenhaal',
        'Matthew McConaughey',
        'Ben Affleck',
        'Amy Adams',
        'Reese Witherspoon',
        'Cameron Diaz',
        'Julianne Moore',
      ]),
    );
    const actorNames = actorMovies?.variants?.map((variant) => variant.name) ?? [];
    expect(actorNames).toEqual([...actorNames].sort((first, second) => sortKey(first, true).localeCompare(sortKey(second, true))));
    const tomCruiseMovies = actorMovies?.variants?.find((variant) => variant.name === 'Tom Cruise')?.items.map((item) => item.answer) ?? [];
    expect(tomCruiseMovies).toEqual(expect.arrayContaining(['Cocktail', 'The Firm']));
    expect(tomCruiseMovies.filter((answer) => answer.startsWith('Mission: Impossible')).length).toBeGreaterThanOrEqual(4);
    const tomCruise = actorMovies?.variants?.find((variant) => variant.name === 'Tom Cruise');
    const missionImpossibleFallout = tomCruise?.items.find((item) => item.answer === 'Mission: Impossible - Fallout');
    expect(missionImpossibleFallout).toBeDefined();
    expect(matchesItem('Mission Impossible Fallout', missionImpossibleFallout!)).toBe(true);
    const ocean = actorMovies?.variants?.find((variant) => variant.name === 'Julia Roberts')?.items.find((item) => item.answer === 'Ocean\'s Eleven');
    expect(ocean).toBeDefined();
    expect(matchesItem('Ocean\'s 11', ocean!)).toBe(true);
    expect(actorMovies?.variants?.find((variant) => variant.name === 'Brad Pitt')?.items.map((item) => item.answer)).toEqual(
      expect.arrayContaining(['Ocean\'s Eleven', 'Ocean\'s Twelve']),
    );
    expect(actorMovies?.variants?.find((variant) => variant.name === 'Edward Norton')?.items.map((item) => item.answer)).toEqual(
      expect.arrayContaining(['Primal Fear', 'American History X', 'Fight Club', 'The Illusionist', 'Glass Onion']),
    );
    expect(actorMovies?.variants?.find((variant) => variant.name === 'Kevin Costner')?.items.map((item) => item.answer)).toEqual(
      expect.arrayContaining(['American Flyers', 'Field of Dreams', 'Dances with Wolves', 'The Bodyguard', 'Waterworld', 'The Highwaymen']),
    );
    expect(actorMovies?.variants?.find((variant) => variant.name === 'Kevin Costner')?.items.length).toBeGreaterThanOrEqual(55);
    expect(actorMovies?.variants?.find((variant) => variant.name === 'Jeff Goldblum')?.items.map((item) => item.answer)).toEqual(
      expect.arrayContaining(['Between the Lines', 'The Fly', 'Jurassic Park', 'Independence Day', 'Thor: Ragnarok', 'Wicked: For Good']),
    );
    expect(actorMovies?.variants?.find((variant) => variant.name === 'Jeff Goldblum')?.items.length).toBeGreaterThanOrEqual(70);
    expect(actorMovies?.variants?.find((variant) => variant.name === 'Owen Wilson')?.items.map((item) => item.answer)).toEqual(
      expect.arrayContaining(['Anaconda', 'Meet the Parents', 'Behind Enemy Lines', 'No Escape', 'Haunted Mansion']),
    );
    expect(actorMovies?.variants?.find((variant) => variant.name === 'Owen Wilson')?.items.length).toBeGreaterThanOrEqual(55);
    expect(actorMovies?.variants?.find((variant) => variant.name === 'Paul Rudd')?.items.map((item) => item.answer)).toEqual(
      expect.arrayContaining(['Wet Hot American Summer', 'Forgetting Sarah Marshall', 'Ant-Man and the Wasp: Quantumania']),
    );
    expect(actorMovies?.variants?.find((variant) => variant.name === 'Paul Rudd')?.items.length).toBeGreaterThanOrEqual(55);
    expect(actorMovies?.variants?.find((variant) => variant.name === 'Bradley Cooper')?.items.map((item) => item.answer)).toEqual(
      expect.arrayContaining(['Wet Hot American Summer', 'Wedding Crashers', 'The Hangover', 'A Star Is Born', 'Maestro']),
    );
    expect(actorMovies?.variants?.find((variant) => variant.name === 'Bradley Cooper')?.items.length).toBeGreaterThanOrEqual(40);
    expect(actorMovies?.variants?.find((variant) => variant.name === 'Robert Downey Jr.')?.items.map((item) => item.answer)).toEqual(
      expect.arrayContaining(['Chaplin', 'Iron Man', 'Sherlock Holmes', 'Oppenheimer']),
    );
    expect(actorMovies?.variants?.find((variant) => variant.name === 'Ryan Reynolds')?.items.map((item) => item.answer)).toEqual(
      expect.arrayContaining(['Deadpool', 'The Proposal', 'Free Guy', 'Deadpool & Wolverine']),
    );
    expect(actorMovies?.variants?.find((variant) => variant.name === 'Mel Gibson')?.items.map((item) => item.answer)).toEqual(
      expect.arrayContaining(['Mad Max', 'Lethal Weapon', 'Braveheart', 'Signs', 'Dragged Across Concrete']),
    );
    expect(actorMovies?.variants?.find((variant) => variant.name === 'Mel Gibson')?.items.length).toBeGreaterThanOrEqual(60);
    expect(actorMovies?.variants?.find((variant) => variant.name === 'Kevin Spacey')?.items.map((item) => item.answer)).toEqual(
      expect.arrayContaining(['The Usual Suspects', 'Se7en', 'American Beauty', 'Margin Call', 'Baby Driver']),
    );
    expect(actorMovies?.variants?.find((variant) => variant.name === 'Kevin Spacey')?.items.length).toBeGreaterThanOrEqual(50);
    expect(actorMovies?.variants?.find((variant) => variant.name === 'John Travolta')?.items.map((item) => item.answer)).toEqual(
      expect.arrayContaining(['Saturday Night Fever', 'Grease', 'Blow Out', 'Pulp Fiction', 'Hairspray', 'The Fanatic']),
    );
    expect(actorMovies?.variants?.find((variant) => variant.name === 'John Travolta')?.items.length).toBeGreaterThanOrEqual(70);
    expect(actorMovies?.variants?.find((variant) => variant.name === 'Kate Winslet')?.items.length).toBeGreaterThanOrEqual(10);
    expect(artistSongs?.variantLabel).toBe('Artist');
    expect(artistSongs?.variants?.length).toBeGreaterThanOrEqual(60);
    expect(artistSongs?.variants?.find((variant) => variant.name === 'Taylor Swift')?.items.map((item) => item.answer)).toEqual(
      expect.arrayContaining(['Love Story', 'Shake It Off', 'Anti-Hero']),
    );
    expect(artistSongs?.variants?.map((variant) => variant.name)).toEqual(expect.arrayContaining(['AC/DC', 'Bob Marley', 'Pearl Jam', 'Shakira', 'SZA']));
    const artistNames = artistSongs?.variants?.map((variant) => variant.name) ?? [];
    expect(artistNames).toEqual(
      [...artistNames].sort((first, second) => sortKey(first, !artistGroups.has(first)).localeCompare(sortKey(second, !artistGroups.has(second)))),
    );
    expect(artistSongs?.variants?.find((variant) => variant.name === 'The Beatles')?.items.length).toBeGreaterThanOrEqual(40);
    expect(artistSongs?.variants?.find((variant) => variant.name === 'Beyonce')?.items.length).toBeGreaterThanOrEqual(10);
    for (const variant of [...(actorMovies?.variants ?? []), ...(artistSongs?.variants ?? [])]) {
      const years = variant.items.map((item) => Number(item.prompt));
      const answers = variant.items.map((item) => item.answer.toLowerCase());
      expect(years.every(Number.isFinite), variant.name).toBe(true);
      expect(years, variant.name).toEqual([...years].sort((first, second) => first - second));
      expect(new Set(answers).size, variant.name).toBe(answers.length);
    }
    expect(new Set(actorMovies?.variants?.map((variant) => variant.items.length)).size).toBeGreaterThan(1);
    expect(new Set(artistSongs?.variants?.map((variant) => variant.items.length)).size).toBeGreaterThan(1);
    expect(actorMovies?.variants?.every((variant) => variant.items.length >= 10)).toBe(true);
    for (const variant of actorMovies?.variants ?? []) {
      const duplicateKeys = variant.items.map((item) => `${item.prompt}-${movieKey(item.answer)}`);
      expect(new Set(duplicateKeys).size, variant.name).toBe(duplicateKeys.length);
    }
    expect(Math.max(...(actorMovies?.variants?.map((variant) => variant.items.length) ?? [0]))).toBeGreaterThan(20);
    expect(Math.max(...(artistSongs?.variants?.map((variant) => variant.items.length) ?? [0]))).toBeGreaterThanOrEqual(15);
  });

  it('does not create ambiguous reverse prompts', () => {
    for (const game of games) {
      if (!game.reverse) {
        continue;
      }

      const promptAnswers = new Map<string, Set<string>>();
      for (const item of game.reverse.items) {
        const prompt = normalizeAnswer(item.prompt);
        const answers = promptAnswers.get(prompt) ?? new Set<string>();
        answers.add(normalizeAnswer(item.answer));
        promptAnswers.set(prompt, answers);
      }

      for (const [prompt, answers] of promptAnswers) {
        expect(answers.size, `${game.id}: ${prompt}`).toBe(1);
      }
    }
  });
});

describe('routes', () => {
  it('creates and parses game paths', () => {
    expect(gamePath('countries-world-atlas')).toBe('/games/countries-world-atlas');
    expect(gamePath('countries-world-atlas', true)).toBe('/games/countries-world-atlas/reverse');
    expect(gamePath('actor-movies', false, 'will-ferrell')).toBe('/games/actor-movies/will-ferrell');
    expect(gamePath('actor-movies', true, 'will-ferrell')).toBe('/games/actor-movies/will-ferrell/reverse');
    expect(gamePath('bones-pinpoint', true)).toBe('/games/bones-pinpoint/reverse');
    expect(gamePath('countries-world-atlas', false, undefined, '/TriviaGym/')).toBe('/TriviaGym/games/countries-world-atlas');
    expect(gamePath('actor-movies', true, 'will-ferrell', '/TriviaGym/')).toBe('/TriviaGym/games/actor-movies/will-ferrell/reverse');
    expect(gameIdFromPath('/games/countries-world-atlas')).toBe('countries-world-atlas');
    expect(gameIdFromPath('/games/countries-world-atlas/reverse')).toBe('countries-world-atlas');
    expect(gameIdFromPath('/games/actor-movies/will-ferrell')).toBe('actor-movies');
    expect(gameIdFromPath('/TriviaGym/games/countries-world-atlas', '/TriviaGym/')).toBe('countries-world-atlas');
    expect(gameVariantIdFromPath('/games/actor-movies', games)).toBeUndefined();
    expect(gameVariantIdFromPath('/games/actor-movies/will-ferrell', games)).toBe('will-ferrell');
    expect(gameVariantIdFromPath('/games/actor-movies/will-ferrell/reverse', games)).toBe('will-ferrell');
    expect(gameVariantIdFromPath('/TriviaGym/games/actor-movies/will-ferrell/reverse', games, '/TriviaGym/')).toBe('will-ferrell');
    expect(gameVariantIdFromPath('/games/actor-movies/not-real', games)).toBeUndefined();
    expect(gameVariantIdFromPath('/games/country-leaders/united-states-heads-of-government', games)).toBe('united-states-presidents');
    expect(gameVariantIdFromPath('/games/country-leaders/united-kingdom-heads-of-state', games)).toBe('united-kingdom-monarchs');
    expect(isReverseGamePath('/games/countries-world-atlas/reverse')).toBe(true);
    expect(isReverseGamePath('/games/countries-world-atlas')).toBe(false);
    expect(isReverseGamePath('/games/actor-movies/will-ferrell/reverse')).toBe(true);
    expect(isReverseGamePath('/TriviaGym/games/actor-movies/will-ferrell/reverse', '/TriviaGym/')).toBe(true);
    expect(gameFromPath('/games/countries-world-atlas', games)?.title).toBe('World Country Map');
    expect(gameFromPath('/games/countries-world-atlas/reverse', games)?.title).toBe('World Country Map');
    expect(gameFromPath('/games/actor-movies/will-ferrell', games)?.id).toBe('actor-movies');
    expect(gameFromPath('/TriviaGym/games/countries-world-atlas', games, '/TriviaGym/')?.title).toBe('World Country Map');
  });

  it('creates and parses category collection paths', () => {
    expect(catalogPath('geography', 'Capital Cities', 'World')).toBe('/categories/geography/world/capital-cities');
    expect(catalogPath('science', 'Scientists and Inventions', 'People')).toBe('/categories/science/people/scientists-and-inventions');
    expect(catalogPath('science', 'Dinosaurs', 'Paleontology')).toBe('/categories/science/paleontology/dinosaurs');
    expect(catalogPath('geography', 'US States', 'North America')).toBe('/categories/geography/north-america/us-states');
    expect(catalogPath('geography', 'Countries', 'Europe', '/TriviaGym/')).toBe('/TriviaGym/categories/geography/europe/countries');
    expect(catalogRouteFromPath('/categories/geography/world/countries', games)).toEqual({
      category: 'geography',
      collection: 'Countries',
      subcategory: 'World',
    });
    expect(catalogRouteFromPath('/TriviaGym/categories/geography/europe/countries', games, '/TriviaGym/')).toEqual({
      category: 'geography',
      collection: 'Countries',
      subcategory: 'Europe',
    });
    expect(catalogRouteFromPath('/categories/geography/north-america/us-states', games)).toEqual({
      category: 'geography',
      collection: 'US States',
      subcategory: 'North America',
    });
    expect(catalogRouteFromPath('/categories/science/people/scientists-and-inventions', games)).toEqual({
      category: 'science',
      collection: 'Scientists and Inventions',
      subcategory: 'People',
    });
    expect(catalogRouteFromPath('/categories/science/scientists-and-inventions', games)).toEqual({
      category: 'science',
      collection: 'Scientists and Inventions',
      subcategory: undefined,
    });
    expect(catalogRouteFromPath('/categories/entertainment/movies/actors-and-movies', games)).toEqual({
      category: 'culture',
      collection: 'Actors and Movies',
      subcategory: 'Movies',
    });
    expect(catalogRouteFromPath('/categories/science/biology/human-body', games)).toEqual({
      category: 'science',
      collection: 'Human Body',
      subcategory: 'Biology',
    });
    expect(catalogRouteFromPath('/categories/science/paleontology/dinosaurs', games)).toEqual({
      category: 'science',
      collection: 'Dinosaurs',
      subcategory: 'Paleontology',
    });
  });

  it('only exposes category hierarchy combinations that have games', () => {
    const categoryIds = new Set(games.map((game) => game.category));
    for (const category of categoryIds) {
      const subcategories = [...new Set(games.filter((game) => game.category === category).map((game) => game.subcategory))];
      for (const subcategory of subcategories) {
        const collections = [
          ...new Set(
            games
              .filter((game) => game.category === category && game.subcategory === subcategory)
              .map((game) => game.collection),
          ),
        ];
        expect(collections.length, `${category} / ${subcategory}`).toBeGreaterThan(0);
        for (const collection of collections) {
          expect(
            games.some((game) => game.category === category && game.subcategory === subcategory && game.collection === collection),
            `${category} / ${subcategory} / ${collection}`,
          ).toBe(true);
        }
      }
    }

    expect(games.some((game) => game.category === 'science' && game.subcategory === 'Chemistry' && game.collection === 'Scientists and Inventions')).toBe(false);
  });
});
