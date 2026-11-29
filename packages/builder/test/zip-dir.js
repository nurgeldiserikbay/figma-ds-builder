// Архив «скачать вёрстку»: папка с кириллицей и вложенными файлами упаковывается и распаковывается без потерь.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import assert from 'node:assert/strict';
import { zipDir } from '../src/zip.js';
import { unzipFile } from '../src/unzip.js';

const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'zip-'));
const src = path.join(dir, 'html');
fs.mkdirSync(path.join(src, 'css'), { recursive: true });
fs.mkdirSync(path.join(src, 'node_modules', 'x'), { recursive: true });
fs.writeFileSync(path.join(src, 'index.html'), '<h1>Главная</h1>'.repeat(200));
fs.writeFileSync(path.join(src, 'css', 'облако.css'), 'a{}');
fs.writeFileSync(path.join(src, 'img.bin'), Buffer.from([0, 1, 2, 3, 255]));
fs.writeFileSync(path.join(src, 'node_modules', 'x', 'big.js'), 'x');
const zip = path.join(dir, 'html.zip');
fs.writeFileSync(zip, zipDir(src, 'html'));
const out = path.join(dir, 'out');
unzipFile(zip, out);
assert.equal(fs.readFileSync(path.join(out, 'html', 'index.html'), 'utf8'), '<h1>Главная</h1>'.repeat(200));
assert.equal(fs.readFileSync(path.join(out, 'html', 'css', 'облако.css'), 'utf8'), 'a{}');
assert.deepEqual([...fs.readFileSync(path.join(out, 'html', 'img.bin'))], [0, 1, 2, 3, 255]);
assert.ok(!fs.existsSync(path.join(out, 'html', 'node_modules')), 'node_modules не кладём');
console.log('Архив вёрстки: кириллица, вложенные папки, без node_modules — OK');
