import path from 'node:path';
import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // This app lives inside the Buildora repo; keep Turbopack rooted here, not at the parent lockfile.
  turbopack: { root: path.join(__dirname) },
  poweredByHeader: false,
  experimental: {
    optimizePackageImports: ['framer-motion', 'three', 'gsap'],
  },
  async headers() {
    const immutable = [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }];
    return [
      { source: '/models/:path*', headers: immutable },
      { source: '/hdri/:path*', headers: immutable },
      { source: '/draco/:path*', headers: immutable },
      { source: '/tower-portrait.webp', headers: immutable },
      { source: '/logo-mark.png', headers: immutable },
    ];
  },
};

export default nextConfig;
