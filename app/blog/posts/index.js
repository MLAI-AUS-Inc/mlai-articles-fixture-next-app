import { readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';

const directory = path.join(process.cwd(), 'app/blog/posts');

export const posts = readdirSync(directory)
  .filter(file => file.endsWith('.json'))
  .map(file => JSON.parse(readFileSync(path.join(directory, file), 'utf8')))
  .sort((a, b) => b.date.localeCompare(a.date));
