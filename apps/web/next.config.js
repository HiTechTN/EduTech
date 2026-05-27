/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'standalone',
  experimental: {
    optimizePackageImports: ['@donbosco/ui', 'lucide-react'],
  },
  images: {
    remotePatterns: [
      { protocol: 'http', hostname: 'minio', port: '9000' },
      { protocol: 'http', hostname: 'localhost', port: '9000' },
    ],
  },
};

module.exports = nextConfig;
