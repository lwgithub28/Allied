/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  images: {
    unoptimized: true,
  },
  eslint: {
    // Warning: this allows production builds to succeed
    // even if there are ESLint errors
    ignoreDuringBuilds: true,
  },
};

module.exports = nextConfig;
