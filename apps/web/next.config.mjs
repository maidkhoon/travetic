/** @type {import('next').NextConfig} */
const nextConfig = {
  transpilePackages: ['@travetic/shared', '@travetic/schemas', '@travetic/types'],
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',
      },
    ],
  },
  experimental: {
    cpus: 1,
    workerThreads: false,
  },
};

export default nextConfig;
