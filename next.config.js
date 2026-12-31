/** @type {import("next").NextConfig} */
const nextConfig = {
  // next/image 최적화 서버의 알려진 취약점을 피하기 위해 끕니다.
  images: { unoptimized: true },
};

module.exports = nextConfig;
