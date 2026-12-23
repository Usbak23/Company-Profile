/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    formats: ['image/avif', 'image/webp'],
  },
  compress: true,

  // English is the unprefixed default (/about); Indonesian is /id/about.
  // Both render from app/[lang]; these rules hide the /en segment.
  async redirects() {
    return [
      { source: '/en', destination: '/', permanent: true },
      { source: '/en/:path*', destination: '/:path*', permanent: true },
    ];
  },
  async rewrites() {
    return {
      // afterFiles: runs after real files and static routes (robots.txt, /_next, /screenshots)
      // but before dynamic routes, so /about reaches /en/about instead of [lang]=about.
      afterFiles: [
        { source: '/', destination: '/en' },
        { source: '/:path((?!id(?:/|$)|en(?:/|$)|og/).*)', destination: '/en/:path' },
      ],
    };
  },
};

export default nextConfig;
