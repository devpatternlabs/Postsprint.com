/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  async redirects() {
    return [
      { source: '/login', destination: '/dashboard', permanent: false },
      { source: '/signup', destination: '/dashboard', permanent: false },
      { source: '/signin', destination: '/dashboard', permanent: false },
      { source: '/get-started', destination: '/dashboard', permanent: false },
      { source: '/app', destination: '/dashboard', permanent: false },
      { source: '/pricing', destination: '/#pricing', permanent: false },
      { source: '/features', destination: '/#features', permanent: false },
    ];
  },
};

module.exports = nextConfig;
