// Genera los íconos PNG del PWA a partir de public/favicon.svg (requiere rsvg-convert).
// Si cambia el dibujo, conviene subir la versión del nombre acá y en vite.config.ts:
// Android decide si actualiza el ícono de la app instalada mirando la URL.
import { execFileSync } from 'node:child_process'
import { readFileSync, writeFileSync, mkdtempSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

const png = (src, size, out) => execFileSync('rsvg-convert', ['-w', size, '-h', size, '-o', out, src])

png('public/favicon.svg', '192', 'public/icon-v2-192.png')
png('public/favicon.svg', '512', 'public/icon-v2-512.png')

// Maskable / Apple: sin esquinas redondeadas. El sol y las hojas ya entran en la zona segura.
const full = readFileSync('public/favicon.svg', 'utf8').replace(' rx="15"', '')
const tmp = join(mkdtempSync(join(tmpdir(), 'rg-')), 'full.svg')
writeFileSync(tmp, full)
png(tmp, '512', 'public/icon-v2-maskable-512.png')
png(tmp, '180', 'public/apple-touch-icon.png')
console.log('íconos generados')
