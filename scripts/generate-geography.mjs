import countries from 'world-countries';
import { writeFile } from 'node:fs/promises';

function unique(values) {
  return [...new Set(values.filter(Boolean))];
}

function continentFor(country) {
  if (country.region === 'Americas') {
    return country.subregion === 'South America' ? 'South America' : 'North America';
  }
  return country.region;
}

const sporcleExtraCountryCodes = new Set(['PSE', 'TWN']);
const continentOverrides = {
  AZE: ['Asia', 'Europe'],
  CYP: ['Europe', 'Asia'],
  EGY: ['Africa', 'Asia'],
  GEO: ['Asia', 'Europe'],
  KAZ: ['Asia', 'Europe'],
  RUS: ['Europe', 'Asia'],
  TUR: ['Asia', 'Europe'],
  XKX: ['Europe'],
};

const manualCountries = [
  {
    area: 10887,
    capital: ['Pristina'],
    capitalInfo: { latlng: [42.6667, 21.1667] },
    cca2: 'XK',
    cca3: 'XKX',
    ccn3: undefined,
    independent: true,
    latlng: [42.6026, 20.903],
    name: {
      common: 'Kosovo',
      official: 'Republic of Kosovo',
    },
    altSpellings: ['XK', 'Republic of Kosovo', 'Kosova'],
    region: 'Europe',
    subregion: 'Southern Europe',
    unMember: false,
  },
];

const countryDataOverrides = {
  GNQ: {
    capital: ['Ciudad de la Paz'],
    capitalInfo: { latlng: [1.59, 10.8225] },
  },
};

function cleanName(value) {
  return value?.replace(/\s*\([^)]*\)\s*/g, ' ').replace(/\s+/g, ' ').trim();
}

function saintAliases(name) {
  if (!name.startsWith('Saint ')) {
    return [];
  }
  const stName = name.replace(/^Saint\b/, 'St');
  const stDotName = name.replace(/^Saint\b/, 'St.');
  const shortName = name.split(' and ')[0];
  const stShortName = shortName.replace(/^Saint\b/, 'St');
  const stDotShortName = shortName.replace(/^Saint\b/, 'St.');
  return [stName, stDotName, shortName, stShortName, stDotShortName];
}

function curatedCountryAliases(country) {
  const aliases = [];
  aliases.push(...saintAliases(country.name.common));
  if (country.cca3 === 'USA') {
    aliases.push('US', 'USA', 'America');
  }
  if (country.cca3 === 'GBR') {
    aliases.push('UK', 'Great Britain', 'Britain');
  }
  if (country.cca3 === 'ARE') {
    aliases.push('UAE');
  }
  if (country.cca3 === 'COD') {
    aliases.push('DRC', 'Congo Kinshasa');
  }
  if (country.cca3 === 'COG') {
    aliases.push('Congo Brazzaville');
  }
  if (country.cca3 === 'CHN') {
    aliases.push('China');
  }
  if (country.cca3 === 'MMR') {
    aliases.push('Burma');
  }
  if (country.cca3 === 'MKD') {
    aliases.push('Macedonia');
  }
  if (country.cca3 === 'SWZ') {
    aliases.push('Swaziland');
  }
  return aliases;
}

function isGeneratedCodeAlias(alias, curatedAliases) {
  return /^[A-Z]{2,3}$/.test(alias) && !curatedAliases.includes(alias);
}

function normalizedAlias(value) {
  return cleanName(value)
    ?.normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()
    .replace(/\s+/g, ' ');
}

function isWeakGeneratedAlias(alias, country, curatedAliases) {
  if (curatedAliases.includes(alias)) {
    return false;
  }
  const normalized = normalizedAlias(alias);
  const normalizedCommon = normalizedAlias(country.name.common);
  if (!normalized || normalized === normalizedCommon) {
    return false;
  }
  return !normalized.includes(' ');
}

function labelOffset(country) {
  return { dx: 8, dy: -7 };
}

function mapPoint(country, point) {
  if (!point) {
    return undefined;
  }
  const [lat, lon] = point;
  if (country.cca3 === 'WSM') {
    return { lat, lon: 190 };
  }
  if (country.cca3 === 'TON') {
    return { lat, lon: 188 };
  }
  return { lat, lon };
}

function applyCountryDataOverride(country) {
  return {
    ...country,
    ...(countryDataOverrides[country.cca3] ?? {}),
  };
}

function countriesForGame() {
  return [...countries, ...manualCountries]
    .filter((country) => country.independent || country.unMember || sporcleExtraCountryCodes.has(country.cca3))
    .filter((country) => continentFor(country) && continentFor(country) !== 'Antarctica')
    .map(applyCountryDataOverride);
}

function continentsFor(country) {
  return continentOverrides[country.cca3] ?? [continentFor(country)];
}

const records = countriesForGame()
  .map((country) => {
    const continents = continentsFor(country);
    const continent = continents[0];
    const capitals = unique(country.capital ?? []);
    const curatedAliases = curatedCountryAliases(country);
    const countryAliases = unique([
      country.name?.common,
      country.name?.official,
      ...(country.altSpellings ?? []),
      cleanName(country.name?.official),
      ...curatedAliases,
    ])
      .filter((alias) => alias !== country.name?.common)
      .filter((alias) => !isGeneratedCodeAlias(alias, curatedAliases))
      .filter((alias) => !isWeakGeneratedAlias(alias, country, curatedAliases));
    return {
      name: country.name.common,
      officialName: country.name.official,
      cca2: country.cca2,
      cca3: country.cca3,
      numericCode: country.ccn3 ? String(country.ccn3).padStart(3, '0') : undefined,
      continent,
      continents,
      capitals,
      area: country.area,
      featureName: country.name.common,
      countryAliases,
      countryLatLng: country.latlng?.length === 2 ? mapPoint(country, country.latlng) : undefined,
      labelOffset: labelOffset(country),
      capitalLatLng:
        country.capitalInfo?.latlng?.length === 2
          ? mapPoint(country, country.capitalInfo.latlng)
          : country.latlng?.length === 2
            ? mapPoint(country, country.latlng)
            : undefined,
    };
  })
  .sort((a, b) => a.name.localeCompare(b.name));

const contents = `// Generated by scripts/generate-geography.mjs from REST Countries.\n` +
  `// Do not edit by hand.\n\n` +
  `export type GeographyCountry = {\n` +
  `  name: string;\n` +
  `  officialName: string;\n` +
  `  cca2: string;\n` +
  `  cca3: string;\n` +
  `  numericCode?: string;\n` +
  `  continent: 'Africa' | 'Asia' | 'Europe' | 'North America' | 'South America' | 'Oceania';\n` +
  `  continents: ReadonlyArray<'Africa' | 'Asia' | 'Europe' | 'North America' | 'South America' | 'Oceania'>;\n` +
  `  capitals: string[];\n` +
  `  area: number;\n` +
  `  featureName: string;\n` +
  `  countryAliases: string[];\n` +
  `  countryLatLng?: { lat: number; lon: number };\n` +
  `  labelOffset: { dx: number; dy: number };\n` +
  `  capitalLatLng?: { lat: number; lon: number };\n` +
  `};\n\n` +
  `export const geographyCountries: readonly GeographyCountry[] = ${JSON.stringify(records, null, 2)};\n`;

await writeFile('src/data/geography.generated.ts', contents);
console.log(`Wrote ${records.length} countries`);
