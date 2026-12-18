// Package the built page as a self-contained offline demo.
import { readFileSync as read, writeFileSync as write } from 'node:fs'
const data = (file) =>
  'data:image/' +
  (file.endsWith('.svg') ? 'svg+xml' : 'webp') +
  ';base64,' +
  read('docs/assets/' + file).toString('base64')
let html = read('docs/index.html', 'utf8').replace('./assets/img9.svg', data('img9.svg'))
let css = read('docs/assets/index.css', 'utf8').replace(
  /url\(\.\/([^()]+)\)/g,
  (_, p) => 'url(' + data(p) + ')',
)
let js = read('docs/app.js', 'utf8')
  .replace(/new URL\("assets\/([^"]+)",import.meta.url\).href/g, (_, p) => JSON.stringify(data(p)))
  .replaceAll('</script', '<\\/script')
html = html
  .replace(/<link rel="stylesheet".*?>/, () => '<style>' + css + '</style>')
  .replace(/<script .*?<\/script>/, () => '<script type="module">' + js + '</script>')
write('Campus-Lost-Found.html', html)
