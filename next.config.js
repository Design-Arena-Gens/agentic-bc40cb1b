/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  experimental: {
    typedRoutes: true,
    serverActions: {
      allowedOrigins: ["https://agentic-bc40cb1b.vercel.app"]
    }
  }
};

module.exports = nextConfig;
