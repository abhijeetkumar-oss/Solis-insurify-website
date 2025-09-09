// next.config.js
/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "solis-agents.s3.amazonaws.com",
      },
    ],
  },
};

module.exports = nextConfig;