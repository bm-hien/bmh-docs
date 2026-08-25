import { readFile } from 'node:fs/promises';

const dataSource = await readFile(new URL('../src/data/telegram.ts', import.meta.url), 'utf8');
const pageSource = await readFile(new URL('../src/pages/index.astro', import.meta.url), 'utf8');
const navigationSource = await readFile(new URL('../src/data/navigation.ts', import.meta.url), 'utf8');

function tuple(name) {
  const start = dataSource.indexOf(`export const ${name} = [`);
  const end = dataSource.indexOf('] as const;', start);
  if (start < 0 || end < 0) throw new Error(`Missing ${name}.`);
  return [...dataSource.slice(start, end).matchAll(/'([^']+)'/g)].map((entry) => entry[1]);
}

function assertUnique(name, values, expected) {
  if (values.length !== expected) throw new Error(`${name} must contain ${expected} entries; found ${values.length}.`);
  if (new Set(values).size !== values.length) throw new Error(`${name} contains duplicate entries.`);
}

assertUnique('telegramMethods', tuple('telegramMethods'), 185);
assertUnique('telegramUpdateTypes', tuple('telegramUpdateTypes'), 27);

const navigationPages = [...navigationSource.matchAll(/\{ id: '([^']+)', label: '[^']+', description:/g)]
  .map((entry) => entry[1]);
const documentPages = [...pageSource.matchAll(/<section class="doc-section[^"]*" id="([^"]+)"/g)]
  .map((entry) => entry[1]);
assertUnique('navigationPages', navigationPages, 17);
assertUnique('documentPages', documentPages, 17);

const missingDocuments = navigationPages.filter((page) => !documentPages.includes(page));
const missingNavigation = documentPages.filter((page) => !navigationPages.includes(page));
if (missingDocuments.length || missingNavigation.length) {
  throw new Error(`Documentation route mismatch. Missing documents: ${missingDocuments.join(', ') || 'none'}; missing navigation: ${missingNavigation.join(', ') || 'none'}.`);
}

const privatePlatformTerms = [
  'Admin console',
  'Cloud Workspace',
  'Credits & usage',
];
for (const term of privatePlatformTerms) {
  if (pageSource.toLowerCase().includes(term.toLowerCase())) {
    throw new Error(`Public documentation must not include private platform term: ${term}.`);
  }
}

console.log('Public content boundary, route integrity, and Telegram catalog checks passed.');
