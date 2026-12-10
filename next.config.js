/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'vasudevarao.com',
      },
      {
        protocol: 'https',
        hostname: 'www.vasudevarao.com',
      },
    ],
  },
};

module.exports = nextConfig;
