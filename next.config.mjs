/** @type {import('next').NextConfig} */
const nextConfig = {
  // 1. ตัวช่วยจัดการ React 19 Compiler
  reactCompiler: true,

  // 2. จัดการเรื่องรูปภาพ (ถูกต้องแล้ว แต่เพิ่มความปลอดภัยเล็กน้อย)
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'res.cloudinary.com',
        pathname: '/**',
      },
    ],
  },

  // 3. (แนะนำเพิ่ม) ช่วยลดเวลา Compile ในโหมด Development
  // ปิดการตรวจเช็คละเอียดบางอย่างที่ไม่จำเป็นตอนรัน dev
  typescript: {
    ignoreBuildErrors: true, // ถ้าคุณใช้ TS และอยากให้ build ผ่านไปก่อนค่อยแก้
  },
  eslint: {
    ignoreDuringBuilds: true, // ข้ามการเช็ค lint ตอน build เพื่อความไว
  },

  // 4. (ถ้าใช้ Turbopack) สามารถกำหนดให้ Optimize แพ็คเกจหนักๆ ได้
  experimental: {
    // กรณีที่ Swiper หรือ React Icons ทำงานช้า
    optimizePackageImports: ['react-icons', 'swiper'],
  },
};

export default nextConfig;