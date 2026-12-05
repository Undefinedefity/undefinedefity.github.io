import { constants } from 'node:fs';
import { copyFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { slugPattern } from './content.mjs';

const [slug, lang = 'zh'] = process.argv.slice(2);
if (!slugPattern.test(slug || '') || !['zh', 'en'].includes(lang)) {
  console.error('Usage: npm run new:project -- project-slug [zh|en]');
  process.exit(1);
}
const destination = fileURLToPath(new URL('../content/projects/' + slug + '.' + lang + '.md', import.meta.url));
try {
  await copyFile(new URL('../content/project-template.md', import.meta.url), destination, constants.COPYFILE_EXCL);
  console.log('Created ' + destination);
} catch (error) {
  if (error.code !== 'EEXIST') throw error;
  console.error('This project and language already exist: ' + destination);
  process.exitCode = 1;
}
