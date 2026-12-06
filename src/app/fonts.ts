import localFont from 'next/font/local'

const serif = localFont({
  src: '../assets/fonts/InstrumentSerif-Italic-Subset.woff2',
  variable: '--font-instrument',
  weight: '400',
  style: 'italic',
  display: 'swap',
  adjustFontFallback: 'Times New Roman',
})

const geist = localFont({
  src: '../assets/fonts/Geist-Subset.woff2',
  variable: '--font-geist',
  weight: '400 600',
  display: 'swap',
  adjustFontFallback: 'Arial',
})

export const fontVariables = `${serif.variable} ${geist.variable}`
