import { readFile, writeFile } from 'node:fs/promises';

const root = new URL('../', import.meta.url);
const geographyPath = new URL('src/data/geography.generated.ts', root);
const outputPath = new URL('src/data/listGames.generated.ts', root);

const countryQidOverrides = new Map([
  ['Kosovo', 'Q1246'],
  ['Netherlands', 'Q55'],
  ['Palestine', 'Q219060'],
  ['Taiwan', 'Q865'],
]);

const usPresidentTerms = [
  [1789, 'George Washington'],
  [1797, 'John Adams'],
  [1801, 'Thomas Jefferson'],
  [1809, 'James Madison'],
  [1817, 'James Monroe'],
  [1825, 'John Quincy Adams'],
  [1829, 'Andrew Jackson'],
  [1837, 'Martin Van Buren'],
  [1841, 'William Henry Harrison'],
  [1841, 'John Tyler'],
  [1845, 'James K. Polk'],
  [1849, 'Zachary Taylor'],
  [1850, 'Millard Fillmore'],
  [1853, 'Franklin Pierce'],
  [1857, 'James Buchanan'],
  [1861, 'Abraham Lincoln'],
  [1865, 'Andrew Johnson'],
  [1869, 'Ulysses S. Grant'],
  [1877, 'Rutherford B. Hayes'],
  [1881, 'James A. Garfield'],
  [1881, 'Chester A. Arthur'],
  [1885, 'Grover Cleveland'],
  [1889, 'Benjamin Harrison'],
  [1893, 'Grover Cleveland'],
  [1897, 'William McKinley'],
  [1901, 'Theodore Roosevelt'],
  [1909, 'William Howard Taft'],
  [1913, 'Woodrow Wilson'],
  [1921, 'Warren G. Harding'],
  [1923, 'Calvin Coolidge'],
  [1929, 'Herbert Hoover'],
  [1933, 'Franklin D. Roosevelt'],
  [1945, 'Harry S. Truman'],
  [1953, 'Dwight D. Eisenhower'],
  [1961, 'John F. Kennedy'],
  [1963, 'Lyndon B. Johnson'],
  [1969, 'Richard Nixon'],
  [1974, 'Gerald Ford'],
  [1977, 'Jimmy Carter'],
  [1981, 'Ronald Reagan'],
  [1989, 'George H. W. Bush'],
  [1993, 'Bill Clinton'],
  [2001, 'George W. Bush'],
  [2009, 'Barack Obama'],
  [2017, 'Donald Trump'],
  [2021, 'Joe Biden'],
  [2025, 'Donald Trump'],
];

const ukMonarchTerms = [
  [1066, 'William I'],
  [1087, 'William II'],
  [1100, 'Henry I'],
  [1135, 'Stephen'],
  [1141, 'Matilda'],
  [1154, 'Henry II'],
  [1189, 'Richard I'],
  [1199, 'John'],
  [1216, 'Henry III'],
  [1272, 'Edward I'],
  [1307, 'Edward II'],
  [1327, 'Edward III'],
  [1377, 'Richard II'],
  [1399, 'Henry IV'],
  [1413, 'Henry V'],
  [1422, 'Henry VI'],
  [1461, 'Edward IV'],
  [1470, 'Henry VI'],
  [1471, 'Edward IV'],
  [1483, 'Edward V'],
  [1483, 'Richard III'],
  [1485, 'Henry VII'],
  [1509, 'Henry VIII'],
  [1547, 'Edward VI'],
  [1553, 'Lady Jane Grey'],
  [1553, 'Mary I'],
  [1558, 'Elizabeth I'],
  [1603, 'James I'],
  [1625, 'Charles I'],
  [1660, 'Charles II'],
  [1685, 'James II'],
  [1689, 'William III'],
  [1689, 'Mary II'],
  [1702, 'Anne'],
  [1714, 'George I'],
  [1727, 'George II'],
  [1760, 'George III'],
  [1820, 'George IV'],
  [1830, 'William IV'],
  [1837, 'Victoria'],
  [1901, 'Edward VII'],
  [1910, 'George V'],
  [1936, 'Edward VIII'],
  [1936, 'George VI'],
  [1952, 'Elizabeth II'],
  [2022, 'Charles III'],
];

const authorBookLists = [
  ['Jane Austen', [[1811, 'Sense and Sensibility'], [1813, 'Pride and Prejudice'], [1814, 'Mansfield Park'], [1815, 'Emma'], [1818, 'Northanger Abbey'], [1818, 'Persuasion']]],
  ['Charles Dickens', [[1836, 'The Pickwick Papers'], [1838, 'Oliver Twist'], [1843, 'A Christmas Carol'], [1849, 'David Copperfield'], [1853, 'Bleak House'], [1854, 'Hard Times'], [1859, 'A Tale of Two Cities'], [1861, 'Great Expectations']]],
  ['William Shakespeare', [[1595, 'Romeo and Juliet'], [1596, 'A Midsummer Night\'s Dream'], [1599, 'Julius Caesar'], [1600, 'Hamlet'], [1603, 'Othello'], [1606, 'King Lear'], [1606, 'Macbeth'], [1611, 'The Tempest']]],
  ['Leo Tolstoy', [[1852, 'Childhood'], [1854, 'Boyhood'], [1856, 'Youth'], [1869, 'War and Peace'], [1878, 'Anna Karenina'], [1886, 'The Death of Ivan Ilyich'], [1899, 'Resurrection'], [1911, 'Hadji Murat']]],
  ['Fyodor Dostoevsky', [[1846, 'Poor Folk'], [1864, 'Notes from Underground'], [1866, 'Crime and Punishment'], [1869, 'The Idiot'], [1872, 'Demons'], [1880, 'The Brothers Karamazov']]],
  ['Mark Twain', [[1869, 'The Innocents Abroad'], [1876, 'The Adventures of Tom Sawyer'], [1881, 'The Prince and the Pauper'], [1883, 'Life on the Mississippi'], [1884, 'Adventures of Huckleberry Finn'], [1889, 'A Connecticut Yankee in King Arthur\'s Court']]],
  ['Ernest Hemingway', [[1926, 'The Sun Also Rises'], [1929, 'A Farewell to Arms'], [1937, 'To Have and Have Not'], [1940, 'For Whom the Bell Tolls'], [1952, 'The Old Man and the Sea'], [1964, 'A Moveable Feast']]],
  ['F. Scott Fitzgerald', [[1920, 'This Side of Paradise'], [1922, 'The Beautiful and Damned'], [1925, 'The Great Gatsby'], [1934, 'Tender Is the Night'], [1941, 'The Last Tycoon']]],
  ['Virginia Woolf', [[1915, 'The Voyage Out'], [1922, 'Jacob\'s Room'], [1925, 'Mrs Dalloway'], [1927, 'To the Lighthouse'], [1928, 'Orlando'], [1931, 'The Waves'], [1937, 'The Years']]],
  ['George Orwell', [[1933, 'Down and Out in Paris and London'], [1934, 'Burmese Days'], [1937, 'The Road to Wigan Pier'], [1938, 'Homage to Catalonia'], [1945, 'Animal Farm'], [1949, 'Nineteen Eighty-Four']]],
  ['Agatha Christie', [[1920, 'The Mysterious Affair at Styles'], [1926, 'The Murder of Roger Ackroyd'], [1934, 'Murder on the Orient Express'], [1937, 'Death on the Nile'], [1939, 'And Then There Were None'], [1952, 'The Mousetrap'], [1957, '4.50 from Paddington']]],
  ['J. R. R. Tolkien', [[1937, 'The Hobbit'], [1954, 'The Fellowship of the Ring'], [1954, 'The Two Towers'], [1955, 'The Return of the King'], [1977, 'The Silmarillion'], [1980, 'Unfinished Tales']]],
  ['C. S. Lewis', [[1938, 'Out of the Silent Planet'], [1942, 'The Screwtape Letters'], [1950, 'The Lion, the Witch and the Wardrobe'], [1951, 'Prince Caspian'], [1952, 'The Voyage of the Dawn Treader'], [1956, 'The Last Battle'], [1956, 'Till We Have Faces']]],
  ['J. K. Rowling', [[1997, 'Harry Potter and the Philosopher\'s Stone'], [1998, 'Harry Potter and the Chamber of Secrets'], [1999, 'Harry Potter and the Prisoner of Azkaban'], [2000, 'Harry Potter and the Goblet of Fire'], [2003, 'Harry Potter and the Order of the Phoenix'], [2005, 'Harry Potter and the Half-Blood Prince'], [2007, 'Harry Potter and the Deathly Hallows']]],
  ['Stephen King', [[1974, 'Carrie'], [1975, 'Salem\'s Lot'], [1977, 'The Shining'], [1978, 'The Stand'], [1983, 'Pet Sematary'], [1986, 'It'], [1987, 'Misery'], [1996, 'The Green Mile'], [2009, 'Under the Dome'], [2011, '11/22/63']]],
  ['Toni Morrison', [[1970, 'The Bluest Eye'], [1973, 'Sula'], [1977, 'Song of Solomon'], [1981, 'Tar Baby'], [1987, 'Beloved'], [1992, 'Jazz'], [1997, 'Paradise'], [2008, 'A Mercy']]],
  ['Gabriel Garcia Marquez', [[1955, 'Leaf Storm'], [1961, 'No One Writes to the Colonel'], [1967, 'One Hundred Years of Solitude'], [1975, 'The Autumn of the Patriarch'], [1985, 'Love in the Time of Cholera'], [2004, 'Memories of My Melancholy Whores']]],
  ['Haruki Murakami', [[1979, 'Hear the Wind Sing'], [1982, 'A Wild Sheep Chase'], [1987, 'Norwegian Wood'], [1994, 'The Wind-Up Bird Chronicle'], [2002, 'Kafka on the Shore'], [2009, '1Q84'], [2013, 'Colorless Tsukuru Tazaki and His Years of Pilgrimage'], [2017, 'Killing Commendatore']]],
  ['Ursula K. Le Guin', [[1966, 'Rocannon\'s World'], [1968, 'A Wizard of Earthsea'], [1969, 'The Left Hand of Darkness'], [1971, 'The Lathe of Heaven'], [1974, 'The Dispossessed'], [1990, 'Tehanu'], [2000, 'The Telling']]],
  ['Isaac Asimov', [[1950, 'I, Robot'], [1951, 'Foundation'], [1952, 'Foundation and Empire'], [1953, 'Second Foundation'], [1954, 'The Caves of Steel'], [1957, 'The Naked Sun'], [1982, 'Foundation\'s Edge']]],
  ['Arthur C. Clarke', [[1953, 'Childhood\'s End'], [1956, 'The City and the Stars'], [1961, 'A Fall of Moondust'], [1968, '2001: A Space Odyssey'], [1973, 'Rendezvous with Rama'], [1979, 'The Fountains of Paradise'], [1982, '2010: Odyssey Two']]],
  ['Mary Shelley', [[1818, 'Frankenstein'], [1823, 'Valperga'], [1826, 'The Last Man'], [1830, 'The Fortunes of Perkin Warbeck'], [1835, 'Lodore'], [1837, 'Falkner']]],
  ['H. G. Wells', [[1895, 'The Time Machine'], [1896, 'The Island of Doctor Moreau'], [1897, 'The Invisible Man'], [1898, 'The War of the Worlds'], [1901, 'The First Men in the Moon'], [1905, 'A Modern Utopia'], [1914, 'The World Set Free']]],
  ['Jules Verne', [[1864, 'Journey to the Center of the Earth'], [1865, 'From the Earth to the Moon'], [1870, 'Twenty Thousand Leagues Under the Seas'], [1873, 'Around the World in Eighty Days'], [1874, 'The Mysterious Island'], [1886, 'Robur the Conqueror']]],
  ['Homer', [[-750, 'The Iliad'], [-725, 'The Odyssey']]],
  ['Dante Alighieri', [[1294, 'La Vita Nuova'], [1320, 'The Divine Comedy'], [1320, 'Inferno'], [1320, 'Purgatorio'], [1320, 'Paradiso']]],
  ['Miguel de Cervantes', [[1605, 'Don Quixote Part I'], [1613, 'Exemplary Novels'], [1615, 'Don Quixote Part II'], [1617, 'Persiles and Sigismunda']]],
  ['Victor Hugo', [[1831, 'The Hunchback of Notre-Dame'], [1862, 'Les Miserables'], [1866, 'Toilers of the Sea'], [1869, 'The Man Who Laughs'], [1874, 'Ninety-Three']]],
  ['Alexandre Dumas', [[1844, 'The Three Musketeers'], [1844, 'The Count of Monte Cristo'], [1845, 'Twenty Years After'], [1847, 'The Vicomte of Bragelonne'], [1848, 'The Black Tulip']]],
  ['Herman Melville', [[1846, 'Typee'], [1847, 'Omoo'], [1849, 'Mardi'], [1850, 'White-Jacket'], [1851, 'Moby-Dick'], [1853, 'Bartleby, the Scrivener'], [1857, 'The Confidence-Man'], [1924, 'Billy Budd']]],
  ['Emily Bronte', [[1847, 'Wuthering Heights']]],
  ['Charlotte Bronte', [[1847, 'Jane Eyre'], [1849, 'Shirley'], [1853, 'Villette'], [1857, 'The Professor']]],
  ['George Eliot', [[1859, 'Adam Bede'], [1860, 'The Mill on the Floss'], [1861, 'Silas Marner'], [1866, 'Felix Holt, the Radical'], [1871, 'Middlemarch'], [1876, 'Daniel Deronda']]],
  ['Oscar Wilde', [[1888, 'The Happy Prince and Other Tales'], [1890, 'The Picture of Dorian Gray'], [1895, 'The Importance of Being Earnest'], [1895, 'An Ideal Husband'], [1898, 'The Ballad of Reading Gaol']]],
  ['Franz Kafka', [[1915, 'The Metamorphosis'], [1925, 'The Trial'], [1926, 'The Castle'], [1927, 'Amerika'], [1919, 'In the Penal Colony']]],
  ['Albert Camus', [[1942, 'The Stranger'], [1942, 'The Myth of Sisyphus'], [1947, 'The Plague'], [1951, 'The Rebel'], [1956, 'The Fall']]],
  ['Kurt Vonnegut', [[1952, 'Player Piano'], [1959, 'The Sirens of Titan'], [1963, 'Cat\'s Cradle'], [1969, 'Slaughterhouse-Five'], [1973, 'Breakfast of Champions'], [1985, 'Galapagos']]],
  ['Ray Bradbury', [[1950, 'The Martian Chronicles'], [1951, 'The Illustrated Man'], [1953, 'Fahrenheit 451'], [1957, 'Dandelion Wine'], [1962, 'Something Wicked This Way Comes'], [1985, 'The Toynbee Convector']]],
  ['Margaret Atwood', [[1969, 'The Edible Woman'], [1972, 'Surfacing'], [1985, 'The Handmaid\'s Tale'], [1996, 'Alias Grace'], [2000, 'The Blind Assassin'], [2003, 'Oryx and Crake'], [2019, 'The Testaments']]],
  ['Chinua Achebe', [[1958, 'Things Fall Apart'], [1960, 'No Longer at Ease'], [1964, 'Arrow of God'], [1966, 'A Man of the People'], [1987, 'Anthills of the Savannah']]],
  ['Salman Rushdie', [[1981, 'Midnight\'s Children'], [1983, 'Shame'], [1988, 'The Satanic Verses'], [1995, 'The Moor\'s Last Sigh'], [1999, 'The Ground Beneath Her Feet'], [2005, 'Shalimar the Clown'], [2019, 'Quichotte']]],
  ['Kazuo Ishiguro', [[1982, 'A Pale View of Hills'], [1986, 'An Artist of the Floating World'], [1989, 'The Remains of the Day'], [1995, 'The Unconsoled'], [2005, 'Never Let Me Go'], [2015, 'The Buried Giant'], [2021, 'Klara and the Sun']]],
];

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

function escapeTsString(value) {
  return value.replace(/\\/g, '\\\\').replace(/'/g, "\\'");
}

function slug(value) {
  return value.trim().toLowerCase().replace(/&/g, ' and ').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
}

function parseCountries(source) {
  const startMarker = 'export const geographyCountries: readonly GeographyCountry[] = ';
  const start = source.indexOf(startMarker);
  if (start === -1) {
    throw new Error('Could not find geographyCountries export');
  }
  const arrayStart = source.indexOf('[', start + startMarker.length);
  const endMarker = '\n];';
  const arrayEnd = source.lastIndexOf(endMarker);
  return JSON.parse(source.slice(arrayStart, arrayEnd + 2));
}

async function sparql(query) {
  for (let attempt = 1; attempt <= 8; attempt += 1) {
    const url = new URL('https://query.wikidata.org/sparql');
    url.searchParams.set('query', query);
    url.searchParams.set('format', 'json');
    const response = await fetch(url, {
      headers: {
        accept: 'application/json',
        'user-agent': 'TriviaGym list game generator (local development)',
      },
    });
    if (response.ok) {
      return response.json();
    }
    if (![429, 500, 502, 503, 504].includes(response.status) || attempt === 8) {
      throw new Error(`SPARQL failed ${response.status}: ${await response.text()}`);
    }
    await sleep(response.status === 429 ? attempt * 5000 : attempt * 1500);
  }
  throw new Error('SPARQL failed');
}

async function fetchCountryQids(countries) {
  const values = countries.map((country) => `"${country.cca3}"`).join(' ');
  const query = `
SELECT ?cca3 ?country WHERE {
  VALUES ?cca3 { ${values} }
  ?country wdt:P298 ?cca3.
}`;
  const json = await sparql(query);
  const byCode = new Map();
  for (const row of json.results.bindings) {
    byCode.set(row.cca3.value, row.country.value.split('/').pop());
  }
  for (const country of countries) {
    const override = countryQidOverrides.get(country.name);
    if (override) {
      byCode.set(country.cca3, override);
    }
  }
  return byCode;
}

async function fetchCitiesForCountry(qid) {
  const query = `
SELECT ?cityLabel ?population WHERE {
  VALUES ?placeType { wd:Q515 wd:Q1549591 wd:Q5119 wd:Q3957 wd:Q486972 wd:Q15284 wd:Q13218391 }
  ?city wdt:P17 wd:${qid};
        wdt:P1082 ?population;
        wdt:P31 ?placeType.
  SERVICE wikibase:label { bd:serviceParam wikibase:language "en". }
}
ORDER BY DESC(?population) ?cityLabel
LIMIT 120`;
  const json = await sparql(query);
  const cities = [];
  for (const row of json.results.bindings) {
    const population = Number(row.population.value);
    const city = row.cityLabel.value;
    if (!Number.isFinite(population) || /^Q\d+$/.test(city) || /\b(metropolitan|metro|urban)\s+area\b/i.test(city)) {
      continue;
    }
    if (cities.length < 30 && !cities.some(([, candidate]) => candidate.toLowerCase() === city.toLowerCase())) {
      cities.push([population, city]);
    }
  }
  return cities;
}

async function fetchLeaderBatch(qids) {
  const values = qids.map((qid) => `wd:${qid}`).join(' ');
  const query = `
SELECT ?country ?role ?leader ?leaderName ?start ?end WHERE {
  VALUES ?country { ${values} }
  {
    ?country p:P35 ?statement.
    ?statement ps:P35 ?leader.
    BIND("state" AS ?role)
  }
  UNION
  {
    ?country p:P6 ?statement.
    ?statement ps:P6 ?leader.
    BIND("government" AS ?role)
  }
  OPTIONAL { ?statement pq:P580 ?start. }
  OPTIONAL { ?statement pq:P582 ?end. }
  OPTIONAL { ?leader rdfs:label ?englishLabel FILTER(LANG(?englishLabel) = "en") }
  OPTIONAL { ?article schema:about ?leader; schema:isPartOf <https://en.wikipedia.org/>; schema:name ?articleName. }
  SERVICE wikibase:label {
    bd:serviceParam wikibase:language "en".
    ?leader rdfs:label ?fallbackLabel.
  }
  BIND(COALESCE(?englishLabel, ?articleName, ?fallbackLabel) AS ?leaderName)
}
ORDER BY ?country ?role ?start ?leaderName`;
  const json = await sparql(query);
  const byCountryRole = new Map();
  for (const row of json.results.bindings) {
    const qid = row.country.value.split('/').pop();
    const role = row.role.value;
    const leader = row.leaderName.value;
    if (!leader || /^Q\d+$/.test(leader)) {
      continue;
    }
    const startDate = row.start?.value ?? row.end?.value ?? '0001-01-01T00:00:00Z';
    const year = Number(startDate.slice(0, 4));
    if (!Number.isFinite(year)) {
      continue;
    }
    const key = `${qid}|${role}`;
    const list = byCountryRole.get(key) ?? [];
    list.push([year, leader, startDate.slice(0, 10)]);
    byCountryRole.set(key, list);
  }
  return byCountryRole;
}

async function fetchOfficeBatch(qids) {
  const values = qids.map((qid) => `wd:${qid}`).join(' ');
  const query = `
SELECT ?country ?role ?office ?officeLabel WHERE {
  VALUES ?country { ${values} }
  {
    ?country wdt:P1906 ?office.
    BIND("state" AS ?role)
  }
  UNION
  {
    ?country wdt:P1313 ?office.
    BIND("government" AS ?role)
  }
  SERVICE wikibase:label { bd:serviceParam wikibase:language "en". }
}`;
  const json = await sparql(query);
  const byCountryRole = new Map();
  for (const row of json.results.bindings) {
    const qid = row.country.value.split('/').pop();
    const role = row.role.value;
    const officeQid = row.office.value.split('/').pop();
    const title = officeTitle(row.officeLabel.value);
    if (title && officeQid) {
      byCountryRole.set(`${qid}|${role}`, { title, officeQid });
    }
  }
  return byCountryRole;
}

async function fetchOfficeHolderBatch(officeQids) {
  const values = officeQids.map((qid) => `wd:${qid}`).join(' ');
  const query = `
SELECT ?office ?leader ?leaderName ?start WHERE {
  VALUES ?office { ${values} }
  ?leader p:P39 ?statement;
          wdt:P31 wd:Q5.
  ?statement ps:P39 ?office;
             pq:P580 ?start;
             wikibase:rank ?rank.
  FILTER(?rank != wikibase:DeprecatedRank)
  OPTIONAL { ?leader rdfs:label ?englishLabel FILTER(LANG(?englishLabel) = "en") }
  OPTIONAL { ?article schema:about ?leader; schema:isPartOf <https://en.wikipedia.org/>; schema:name ?articleName. }
  SERVICE wikibase:label {
    bd:serviceParam wikibase:language "en".
    ?leader rdfs:label ?fallbackLabel.
  }
  BIND(COALESCE(?englishLabel, ?articleName, ?fallbackLabel) AS ?leaderName)
}
ORDER BY ?office ?start ?leaderName`;
  const json = await sparql(query);
  const byOffice = new Map();
  for (const row of json.results.bindings) {
    const officeQid = row.office.value.split('/').pop();
    const leader = row.leaderName.value;
    if (!leader || /^Q\d+$/.test(leader)) {
      continue;
    }
    const startDate = row.start.value;
    const year = Number(startDate.slice(0, 4));
    if (!Number.isFinite(year)) {
      continue;
    }
    const list = byOffice.get(officeQid) ?? [];
    list.push([year, leader, startDate.slice(0, 10)]);
    byOffice.set(officeQid, list);
  }
  return byOffice;
}

async function fetchLeaders(qids) {
  const byCountryRole = new Map();
  for (let index = 0; index < qids.length; index += 20) {
    const batch = qids.slice(index, index + 20);
    const result = await fetchLeaderBatch(batch);
    for (const [key, leaders] of result) {
      byCountryRole.set(key, [...(byCountryRole.get(key) ?? []), ...leaders]);
    }
    console.log(`Fetched leaders for ${Math.min(index + batch.length, qids.length)}/${qids.length}`);
    await sleep(300);
  }
  return byCountryRole;
}

async function fetchOffices(qids) {
  const byCountryRole = new Map();
  for (let index = 0; index < qids.length; index += 50) {
    const batch = qids.slice(index, index + 50);
    const result = await fetchOfficeBatch(batch);
    for (const [key, office] of result) {
      byCountryRole.set(key, office);
    }
    console.log(`Fetched offices for ${Math.min(index + batch.length, qids.length)}/${qids.length}`);
    await sleep(200);
  }
  return byCountryRole;
}

async function fetchOfficeHolders(officeQids) {
  const byOffice = new Map();
  const uniqueOfficeQids = [...new Set(officeQids)];
  for (let index = 0; index < uniqueOfficeQids.length; index += 20) {
    const batch = uniqueOfficeQids.slice(index, index + 20);
    const result = await fetchOfficeHolderBatch(batch);
    for (const [key, leaders] of result) {
      byOffice.set(key, [...(byOffice.get(key) ?? []), ...leaders]);
    }
    console.log(`Fetched office holders for ${Math.min(index + batch.length, uniqueOfficeQids.length)}/${uniqueOfficeQids.length}`);
    await sleep(300);
  }
  return byOffice;
}

async function mapWithConcurrency(items, concurrency, mapper) {
  const results = new Array(items.length);
  let nextIndex = 0;
  const workers = Array.from({ length: Math.min(concurrency, items.length) }, async () => {
    while (nextIndex < items.length) {
      const index = nextIndex;
      nextIndex += 1;
      results[index] = await mapper(items[index], index);
    }
  });
  await Promise.all(workers);
  return results;
}

function pluralizeTitle(title) {
  const words = title.split(' ');
  const last = words.at(-1);
  if (!last) {
    return title;
  }
  const irregular = new Map([
    ['chancellor', 'chancellors'],
    ['emir', 'emirs'],
    ['king', 'kings'],
    ['monarch', 'monarchs'],
    ['president', 'presidents'],
    ['prince', 'princes'],
    ['queen', 'queens'],
    ['sultan', 'sultans'],
  ]);
  const lowerLast = last.toLowerCase();
  const plural = last.endsWith('s') ? last : irregular.get(lowerLast) ?? (/[xz]$|[cs]h$/i.test(last) ? `${last}es` : last.endsWith('y') ? `${last.slice(0, -1)}ies` : `${last}s`);
  return [...words.slice(0, -1), plural].join(' ');
}

function titleCase(value) {
  const lowercaseWords = new Set(['and', 'of', 'the']);
  return value
    .split(/\s+/)
    .filter(Boolean)
    .map((word, index) => {
      const lower = word.toLowerCase();
      if (index > 0 && lowercaseWords.has(lower)) {
        return lower;
      }
      return `${lower.charAt(0).toUpperCase()}${lower.slice(1)}`;
    })
    .join(' ');
}

function officeTitle(label) {
  const base = label
    .replace(/\s*\([^)]*\)\s*/g, ' ')
    .replace(/\s+of\s+.+$/i, '')
    .replace(/\s+for\s+.+$/i, '')
    .replace(/^the\s+/i, '')
    .trim();
  if (!base) {
    return undefined;
  }
  return titleCase(pluralizeTitle(titleCase(base)));
}

function roleFallback(role) {
  return role === 'state' ? 'Heads of State' : 'Heads of Government';
}

function mergeLeaderRows(rows) {
  const seen = new Set();
  return rows
    .sort(([firstYear, firstLeader, firstDate], [secondYear, secondLeader, secondDate]) => {
      const firstSortDate = firstDate ?? String(firstYear);
      const secondSortDate = secondDate ?? String(secondYear);
      return firstSortDate.localeCompare(secondSortDate) || firstLeader.localeCompare(secondLeader);
    })
    .filter(([year, leader, startDate]) => {
      const key = `${startDate ?? year}|${leader.toLowerCase()}`;
      if (seen.has(key)) {
        return false;
      }
      seen.add(key);
      return true;
    });
}

function ensureCityFallback(country, cities) {
  const list = [...cities];
  for (const capital of country.capitals) {
    if (!list.some(([, city]) => city.toLowerCase() === capital.toLowerCase())) {
      list.push([0, capital]);
    }
  }
  return list;
}

function renderBookLists() {
  return authorBookLists
    .sort(([first], [second]) => first.localeCompare(second))
    .map(([name, books]) => `  {\n    name: '${escapeTsString(name)}',\n    books: [\n${books
      .sort(([firstYear, firstTitle], [secondYear, secondTitle]) => firstYear - secondYear || firstTitle.localeCompare(secondTitle))
      .map(([year, title]) => `      [${year}, '${escapeTsString(title)}'],`)
      .join('\n')}\n    ],\n  },`)
    .join('\n');
}

function renderCityLists(countryCityLists) {
  return countryCityLists
    .map(({ country, cities }) => `  {\n    country: '${escapeTsString(country)}',\n    cities: [\n${cities.map(([population, city]) => `      [${population}, '${escapeTsString(city)}'],`).join('\n')}\n    ],\n  },`)
    .join('\n');
}

function renderLeaderLists(countryLeaderLists) {
  return countryLeaderLists
    .map(({ id, name, country, role, leaders }) => `  {\n    id: '${escapeTsString(id)}',\n    name: '${escapeTsString(name)}',\n    country: '${escapeTsString(country)}',\n    role: '${escapeTsString(role)}',\n    leaders: [\n${leaders.map(([year, leader, detail]) => `      [${year}, '${escapeTsString(leader)}', '${escapeTsString(detail ?? String(year))}'],`).join('\n')}\n    ],\n  },`)
    .join('\n');
}

const geographySource = await readFile(geographyPath, 'utf8');
const countries = parseCountries(geographySource).sort((first, second) => first.name.localeCompare(second.name));
const qidsByCode = await fetchCountryQids(countries);
const countryQids = countries
  .map((country) => ({ country, qid: qidsByCode.get(country.cca3) }))
  .filter((entry) => entry.qid);

console.log(`Countries with Wikidata QIDs: ${countryQids.length}/${countries.length}`);

const cityByQid = new Map();
let cityFetchCount = 0;
await mapWithConcurrency(countryQids, 4, async ({ qid }) => {
  const cities = await fetchCitiesForCountry(qid);
  cityByQid.set(qid, cities);
  cityFetchCount += 1;
  console.log(`Fetched cities for ${cityFetchCount}/${countryQids.length}`);
});

const qids = countryQids.map(({ qid }) => qid);
const leadersByCountryRole = await fetchLeaders(qids);
const officesByCountryRole = await fetchOffices(qids);
const leadersByOffice = await fetchOfficeHolders([...officesByCountryRole.values()].map(({ officeQid }) => officeQid));
const countryCityLists = countries.map((country) => {
  const qid = qidsByCode.get(country.cca3);
  return {
    country: country.name,
    cities: ensureCityFallback(country, qid ? cityByQid.get(qid) ?? [] : []),
  };
});

const countryLeaderLists = [];
for (const { country, qid } of countryQids) {
  const byTitle = new Map();
  for (const role of ['state', 'government']) {
    const countryRoleLeaders = leadersByCountryRole.get(`${qid}|${role}`) ?? [];
    const office = officesByCountryRole.get(`${qid}|${role}`);
    const officeLeaders = office?.officeQid ? leadersByOffice.get(office.officeQid) ?? [] : [];
    const leaders = officeLeaders.length >= Math.max(4, countryRoleLeaders.length) ? officeLeaders : countryRoleLeaders;
    if (!leaders.length) {
      continue;
    }
    const roleTitle = office?.title ?? roleFallback(role);
    byTitle.set(roleTitle, [...(byTitle.get(roleTitle) ?? []), ...leaders]);
  }
  if (country.name === 'United States') {
    byTitle.set('Presidents', usPresidentTerms.map(([year, leader]) => [year, leader, String(year)]));
  }
  if (country.name === 'United Kingdom') {
    byTitle.set('Monarchs', ukMonarchTerms.map(([year, leader]) => [year, leader, String(year)]));
  }
  for (const [roleTitle, leaders] of byTitle) {
    const uniqueTrackName = `${country.name} - ${roleTitle}`;
    countryLeaderLists.push({
      id: `${slug(country.name)}-${slug(roleTitle)}`,
      name: uniqueTrackName,
      country: country.name,
      role: roleTitle,
      leaders: mergeLeaderRows(leaders).map(([year, leader]) => [year, leader, String(year)]),
    });
  }
}

const output = `// Generated list-game data. Run scripts/generate-list-games.mjs to refresh country cities and leaders.\n\nexport type GeneratedBookList = {\n  name: string;\n  books: Array<[number, string]>;\n};\n\nexport type GeneratedCountryCityList = {\n  country: string;\n  cities: Array<[number, string]>;\n};\n\nexport type GeneratedCountryLeaderList = {\n  id: string;\n  name: string;\n  country: string;\n  role: string;\n  leaders: Array<[number, string, string?]>;\n};\n\nexport const generatedAuthorBookLists: GeneratedBookList[] = [\n${renderBookLists()}\n];\n\nexport const generatedCountryCityLists: GeneratedCountryCityList[] = [\n${renderCityLists(countryCityLists)}\n];\n\nexport const generatedCountryLeaderLists: GeneratedCountryLeaderList[] = [\n${renderLeaderLists(countryLeaderLists)}\n];\n`;

await writeFile(outputPath, output);
console.log(`Wrote ${outputPath.pathname}`);
console.log(`City variants: ${countryCityLists.length}`);
console.log(`Leader variants: ${countryLeaderLists.length}`);
