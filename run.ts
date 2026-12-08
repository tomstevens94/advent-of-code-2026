import { existsSync, readdirSync, statSync } from 'fs';
import { join, resolve } from 'path';

const fail = (message: string): never => {
  console.error(message);
  process.exit(1);
};

const day = process.argv[2] ?? fail('Usage: yarn start <day>');
const dir = resolve(day);

if (!existsSync(dir) || !statSync(dir).isDirectory()) {
  fail(`No folder called "${day}"`);
}

const tsFiles = readdirSync(dir).filter(file => file.endsWith('.ts'));

if (tsFiles.length !== 1) {
  fail(`Expected exactly 1 .ts file in "${day}", found ${tsFiles.length}: ${tsFiles.join(', ') || 'none'}`);
}

if (tsFiles[0] !== `${day}.ts`) {
  fail(`Expected "${day}/${day}.ts", found "${day}/${tsFiles[0]}"`);
}

require(join(dir, tsFiles[0]));
