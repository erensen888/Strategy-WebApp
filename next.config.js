/** @type {import('next').NextConfig} */
const nextConfig = {
  // Vercel handles Next.js natively — no static export needed.
  // All lesson pages are still pre-rendered at build time via generateStaticParams (SSG).
  reactStrictMode: true,
  images: {
    unoptimized: true
  },
  experimental: {
    typedRoutes: false
  }
};

module.exports = nextConfig;
