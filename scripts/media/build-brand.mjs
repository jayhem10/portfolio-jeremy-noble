import path from 'node:path'
import sharp from 'sharp'

const glyphs = (text, font, color, fontfile) => sharp({
  text: { text: '<span foreground="' + color + '">' + text + '</span>', font, fontfile, rgba: true },
}).png().toBuffer()

const art = await sharp('src/assets/media/nebula.webp').resize(610).png().toBuffer()
const given = await glyphs('Jérémy', 'Helvetica 140', '#f5f5fb')
const family = await glyphs('Noble', 'Instrument Serif Italic 164', '#b5b6ff',
  path.resolve('src/assets/fonts/InstrumentSerif-Italic-Subset.woff2'))

for (const [lang, label] of [['fr', 'Développeur full stack senior'], ['en', 'Senior full stack developer']]) {
  const role = await glyphs(label, 'Helvetica 28', '#dddff5')
  await sharp({ create: { width: 1200, height: 630, channels: 4, background: '#080910' } })
    .composite([
      { input: art, left: 580, top: 10, blend: 'screen' },
      { input: role, left: 67, top: 106 },
      { input: given, left: 60, top: 177 },
      { input: family, left: 145, top: 324 },
    ]).png().toFile('public/media/og-noble-' + lang + '.png')
}
await sharp('src/app/icon.svg', { density: 600 }).resize(180, 180).png().toFile('src/app/apple-icon.png')
