/** @type {import('next').NextConfig} */

// Old addresses of this same project. Anything shared before the move keeps
// working and lands on the same path at the new origin.
const oldHosts = ["parigoyal.vercel.app", "pari-june-portfolio.vercel.app"];

// The previous site's routes, so links in old emails and resumes still land
// somewhere true.
const oldRoutes = [
  ["/about", "/"],
  ["/contact", "/#next"],
  ["/work", "/#winter"],
  ["/founders-office", "/"],
  ["/ai-automation", "/"],
  ["/work/deal-flow-engine", "/episodes/akro-deal-platform"],
  ["/work/content-pipeline", "/episodes/akro-deal-platform"],
  ["/work/outreach-engine", "/episodes/akro-deal-platform"],
  ["/work/lead-qualification", "/episodes/oyelabs-agents"],
  ["/work/video-automation", "/#winter"],
];

const nextConfig = {
  reactStrictMode: true,
  async redirects() {
    return [
      ...oldHosts.map((host) => ({
        source: "/:path*",
        has: [{ type: "host", value: host }],
        destination: "https://founder.zero4genz.in/:path*",
        permanent: true,
      })),
      ...oldRoutes.map(([source, destination]) => ({
        source,
        destination,
        permanent: true,
      })),
    ];
  },
};

module.exports = nextConfig;
