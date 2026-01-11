import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    remotePatterns: [
      new URL('https://www.themoviedb.org/t/p/**'),
      new URL('https://dummyimage.com/**'),
    ],
  }
};

export default nextConfig;
