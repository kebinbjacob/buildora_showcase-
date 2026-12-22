import path from 'node:path';
import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // This app lives inside the Buildora repo; keep Turbopack rooted here, not at the parent lockfile.
  turbopack: { root: path.join(__dirname) },
};

export default nextConfig;
