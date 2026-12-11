/** @type {import('next').NextConfig} */
<<<<<<< HEAD
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  async redirects() {
    // Apex domain -> canonical www (matches metadataBase / sitemap).
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "vasudevarao.com" }],
        destination: "https://www.vasudevarao.com/:path*",
        permanent: true
      }
    ];
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" }
        ]
      }
    ];
  }
};
=======
const nextConfig = { reactStrictMode: true };
>>>>>>> 6edfaa59647d4e4a8276285e5fbdd67a2e5e39df
export default nextConfig;
