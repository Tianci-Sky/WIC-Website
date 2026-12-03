/** @type {import('next').NextConfig} */
const nextConfig = {
  // Export as static files so the first release can be hosted on Cloudflare Pages.
  output: 'export',
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
