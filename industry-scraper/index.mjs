import Scraper from './scrape.mjs';
import parse from './parse.mjs';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { verticals, activities } from './constants.mjs';

async function init() {
  const scrape = new Scraper();
  await scrape.login();
  const categories = await scrape.categories();
  return parse(categories.data);
}

function writeToFile(filename, data) {
  fs.writeFileSync(filename, data);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const [_, __, arg] = process.argv; // eslint-disable-line no-unused-vars

  let output = null;
  if (arg === 'dummy') {
    const reader = fs.readFileSync('./data/dummy.json');
    const data = JSON.parse(reader);

    output = parse(data);
  } else {
    output = await init();
  }

  writeToFile('./data/site/industries.json', JSON.stringify(output));
  writeToFile('./data/site/verticals.json', JSON.stringify(verticals));
  writeToFile('./data/site/activities.json', JSON.stringify(activities));
}
