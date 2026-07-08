import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';

const root = new URL('../', import.meta.url);
const catalogPath = new URL('src/data/catalog.ts', root);
const outputPath = new URL('src/data/actorFilmographies.generated.ts', root);
const today = '2026-06-27T00:00:00Z';
const qidOverrides = new Map([
  ['Anne Hathaway', 'Q36301'],
  ['Bruce Willis', 'Q2680'],
  ['Harrison Ford', 'Q81328'],
  ['Hugh Jackman', 'Q129591'],
  ['Jack Nicholson', 'Q39792'],
  ['Meryl Streep', 'Q873'],
  ['Robin Williams', 'Q83338'],
  ['Ryan Reynolds', 'Q192682'],
  ['Will Smith', 'Q40096'],
]);

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

function uniq(values) {
  return [...new Set(values)];
}

function extractActorNames(source) {
  const actorNames = [...source.matchAll(/actor:\s*'((?:\\'|[^'])+)'/g)].map((match) => match[1].replace(/\\'/g, "'"));
  return uniq(actorNames).sort((first, second) => first.localeCompare(second));
}

function escapeTsString(value) {
  return value.replace(/\\/g, '\\\\').replace(/'/g, "\\'");
}

function normalizeTitle(title) {
  return title
    .replace(/\s+/g, ' ')
    .replace(/\s+\(\d{4}\s+film\)$/i, '')
    .replace(/\s+\(film\)$/i, '')
    .trim();
}

function isUsableTitle(title) {
  if (!title || /^Q\d+$/.test(title)) {
    return false;
  }
  const lowered = title.toLowerCase();
  return !['unknown', 'untitled'].some((blocked) => lowered === blocked || lowered.startsWith(`${blocked} `));
}

async function wikidataJson(url, init = {}) {
  for (let attempt = 1; attempt <= 4; attempt += 1) {
    const response = await fetch(url, {
      ...init,
      headers: {
        'accept': 'application/json',
        'user-agent': 'TriviaGym actor filmography generator (local development)',
        ...(init.headers ?? {}),
      },
    });
    if (response.ok) {
      return response.json();
    }
    if (![429, 500, 502, 503, 504].includes(response.status) || attempt === 4) {
      throw new Error(`Wikidata request failed ${response.status}: ${await response.text()}`);
    }
    await sleep(attempt * 1000);
  }
  throw new Error('Wikidata request failed');
}

async function fetchActorQids(actorNames, requireActorOccupation = false) {
  const values = actorNames.map((actor) => `"${actor.replace(/\\/g, '\\\\').replace(/"/g, '\\"')}"@en`).join(' ');
  const occupationPattern = requireActorOccupation
    ? `  ?actor wdt:P106 ?occupation.
  ?occupation wdt:P279* wd:Q33999.`
    : '';
  const query = `
SELECT ?actorName ?actor WHERE {
  VALUES ?actorName { ${values} }
  ?actor rdfs:label ?actorName;
         wdt:P31 wd:Q5.
${occupationPattern}
}
ORDER BY ?actorName ?actor`;

  const url = new URL('https://query.wikidata.org/sparql');
  url.searchParams.set('query', query);
  url.searchParams.set('format', 'json');
  const json = await wikidataJson(url);
  const qids = new Map();
  for (const row of json.results?.bindings ?? []) {
    const actor = row.actorName.value;
    const qid = row.actor.value.split('/').pop();
    if (!qids.has(actor)) {
      qids.set(actor, qid);
    }
  }
  return qids;
}

async function fetchFilmBatch(batch) {
  const values = batch.map(({ qid }) => `wd:${qid}`).join(' ');
  const query = `
SELECT ?actor ?filmLabel (MIN(?release) AS ?firstRelease) WHERE {
  VALUES ?actor { ${values} }
  ?film wdt:P161 ?actor;
        wdt:P31/wdt:P279* wd:Q11424;
        wdt:P577 ?release.
  FILTER(?release <= "${today}"^^xsd:dateTime)
  FILTER NOT EXISTS { ?film wdt:P31/wdt:P279* wd:Q93204. }
  FILTER NOT EXISTS { ?film wdt:P31/wdt:P279* wd:Q24862. }
  SERVICE wikibase:label { bd:serviceParam wikibase:language "en". }
}
GROUP BY ?actor ?filmLabel
ORDER BY ?actor ?firstRelease ?filmLabel`;

  const url = new URL('https://query.wikidata.org/sparql');
  url.searchParams.set('query', query);
  url.searchParams.set('format', 'json');
  const json = await wikidataJson(url);
  return json.results?.bindings ?? [];
}

function mergeFilmRows(bindings, qidToActor) {
  const byActor = new Map();
  for (const row of bindings) {
    const qid = row.actor.value.split('/').pop();
    const actor = qidToActor.get(qid);
    const title = normalizeTitle(row.filmLabel.value);
    const year = Number(row.firstRelease.value.slice(0, 4));
    if (!actor || !Number.isFinite(year) || !isUsableTitle(title)) {
      continue;
    }
    const movies = byActor.get(actor) ?? [];
    if (!movies.some(([, candidate]) => candidate.toLowerCase() === title.toLowerCase())) {
      movies.push([year, title]);
    }
    byActor.set(actor, movies);
  }
  return byActor;
}

function renderGeneratedFile(actorMovies) {
  const blocks = [...actorMovies.entries()]
    .sort(([first], [second]) => first.localeCompare(second))
    .map(([actor, movies]) => {
      const movieLines = movies
        .sort(([firstYear, firstTitle], [secondYear, secondTitle]) => firstYear - secondYear || firstTitle.localeCompare(secondTitle))
        .map(([year, title]) => `      [${year}, '${escapeTsString(title)}'],`)
        .join('\n');
      return `  {\n    actor: '${escapeTsString(actor)}',\n    movies: [\n${movieLines}\n    ],\n  },`;
    })
    .join('\n');

  return `// Generated by scripts/generate-actor-filmographies.mjs from Wikidata film credits.\n// Includes released non-documentary, non-short films where the actor is listed as a cast member.\n\nexport const generatedActorFilmographyAuditAdditions: Array<{ actor: string; movies: Array<[number, string]> }> = [\n${blocks}\n];\n`;
}

const source = await readFile(catalogPath, 'utf8');
const actorNames = extractActorNames(source);
console.log(`Found ${actorNames.length} actors in ${path.relative(process.cwd(), catalogPath.pathname)}`);

const qids = await fetchActorQids(actorNames, true);
const missingPrimaryQids = actorNames.filter((actor) => !qids.has(actor));
if (missingPrimaryQids.length) {
  const fallbackQids = await fetchActorQids(missingPrimaryQids);
  for (const [actor, qid] of fallbackQids) {
    qids.set(actor, qid);
  }
}
for (const [actor, qid] of qidOverrides) {
  qids.set(actor, qid);
}
const missingQids = actorNames.filter((actor) => !qids.has(actor));
if (missingQids.length) {
  throw new Error(`Could not find Wikidata QIDs for: ${missingQids.join(', ')}`);
}
const actorQids = actorNames.map((actor) => ({ actor, qid: qids.get(actor) }));
for (const { actor, qid } of actorQids) {
  console.log(`${actor}: ${qid}`);
}

const qidToActor = new Map(actorQids.map(({ actor, qid }) => [qid, actor]));
const actorMovies = new Map(actorNames.map((actor) => [actor, []]));
for (let index = 0; index < actorQids.length; index += 12) {
  const batch = actorQids.slice(index, index + 12);
  const rows = await fetchFilmBatch(batch);
  const batchMovies = mergeFilmRows(rows, qidToActor);
  for (const [actor, movies] of batchMovies) {
    actorMovies.set(actor, movies);
  }
  console.log(`Fetched film credits for ${index + batch.length}/${actorQids.length}`);
  await sleep(250);
}

await writeFile(outputPath, renderGeneratedFile(actorMovies));
console.log(`Wrote ${path.relative(process.cwd(), outputPath.pathname)}`);
