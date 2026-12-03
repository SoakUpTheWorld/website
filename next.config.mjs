/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,

  // The seasonal page moved from /holiday to /holidays; keep any old links working.
  async redirects() {
    return [
      { source: "/holiday", destination: "/holidays", permanent: true },
      { source: "/holiday/:slug", destination: "/holidays/:slug", permanent: true },
    ];
  },
};

export default nextConfig;
