/** @type {import('next').NextConfig} */
const nextConfig = {
  // Export as static files so the first release can be hosted on Cloudflare Pages.
  output: 'export',
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  // Build in a single process: worker child processes with piped stdio are blocked
  // by the local sandbox (EPERM). turbopack.root also avoids the home-dir warning.
  turbopack: {
    root: process.cwd(),
  },
  experimental: {
    cpus: 1,
  },
};

export default nextConfig;
