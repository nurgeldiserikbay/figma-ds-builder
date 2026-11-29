// Где что лежит в папке сборки. Сверху — то, что нужно человеку и в проект: html/ react/ vue/, design-system/,
// report.html, AGENTS.md, анализ макета. Служебное (папки экранов с эталоном и снимками, общие картинки, шрифты и
// токены для них, выгрузка плагина .package, превью screens/) — в _проверка/: по нему идут сверка, check и ИИ.
import fs from 'node:fs';
import path from 'node:path';

export const WORK = '_проверка';

/** Папка служебных ресурсов сборки (assets, tokens.css, fonts.css); у сборок до 0.3.50 — сама папка сборки. */
export function resDir(siteDir) {
  const w = path.join(siteDir, WORK);
  return fs.existsSync(path.join(w, 'tokens.css')) ? w : siteDir;
}

/** Сохранённая выгрузка плагина: _проверка/.package, у старых сборок — .package. */
export function packageDir(buildDir) {
  const w = path.join(buildDir, WORK, '.package');
  return fs.existsSync(path.join(w, 'manifest.json')) || !fs.existsSync(path.join(buildDir, '.package', 'manifest.json')) ? w : path.join(buildDir, '.package');
}
