import type { NextConfig } from 'next'

const immutable = [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }]

// Script and style sources stay open: a nonce-based CSP would disable static rendering.
const security = [
  { key: 'Content-Security-Policy', value: "frame-ancestors 'none'; object-src 'none'; base-uri 'self'; form-action 'none'" },
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), browsing-topics=()' },
]

const nextConfig: NextConfig = {
  reactStrictMode: true,
  devIndicators: false,
  poweredByHeader: false,
  experimental: {
    globalNotFound: true,
  },
  images: {
    formats: ['image/avif', 'image/webp'],
    qualities: [72],
    deviceSizes: [640, 750, 828, 1080, 1280, 1600],
    imageSizes: [320, 480],
  },
  async headers() {
    return [
      { source: '/:path*', headers: security },
      { source: '/media/:path*', headers: immutable },
    ]
  },
}

export default nextConfig
