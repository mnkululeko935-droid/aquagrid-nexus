
/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  output: "export",
  trailingSlash: true,
  basePath: "/municipal-connect",
  images: {
    unoptimized: true
  }
};

export default nextConfig;
