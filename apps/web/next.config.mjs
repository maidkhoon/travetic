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
};

export default nextConfig;
