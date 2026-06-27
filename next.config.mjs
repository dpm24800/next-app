/** @type {import('next').NextConfig} */
const nextConfig = {
  reactCompiler: true,
  images: {
    remotePatterns: [
      // 1. Unsplash
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
      // 2. Pexels
      {
        protocol: 'https',
        hostname: 'images.pexels.com',
      },
      // 3. Cloudinary
      {
        protocol: 'https',
        hostname: 'res.cloudinary.com',
      },
    ],
  },
};

export default nextConfig;