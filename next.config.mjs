/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  trailingSlash: true,
  basePath: "/portfolio",
  images: {
    unoptimized: true,
    domains: ['github.com'],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'mohamed-essam97.github.io',
        port: '',
        pathname: '/portfolio/**',
      },
    ],
  },
  typescript: {
    ignoreBuildErrors: true,
  },
};

export default nextConfig;