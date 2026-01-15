import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: 'export',
  trailingSlash: false, // Temporarily disable trailing slash to fix root route
  images: {
    unoptimized: true
  },
  // Add CSS optimization for better performance
  experimental: {
    optimizeCss: true
  },
  // Improve asset loading
  compiler: {
    removeConsole: false
  }
};

export default nextConfig;