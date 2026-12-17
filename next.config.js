/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    // Photos and logos uploaded in Sanity Studio.
    remotePatterns: [{ protocol: "https", hostname: "cdn.sanity.io", pathname: "/images/977sgffl/**" }],
  },
};

module.exports = nextConfig;
