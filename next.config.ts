import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  /* config options here */
  turbopack: {
    root: path.resolve("."),
  },
  // Mover serverComponentsExternalPackages fuera de experimental como indica Next.js 16.2.3
  serverExternalPackages: [],
  // Optimizar para desarrollo
  logging: {
    fetches: {
      fullUrl: false,
    },
  },
  // Reducir consumo de recursos en desarrollo
  experimental: {
    optimizeCss: true,
    optimizePackageImports: ['lucide-react', '@radix-ui/react-slot'],
  },
  // Configuración para mejor rendimiento
  compiler: {
    removeConsole: process.env.NODE_ENV === 'production',
  },
  // Optimización de imágenes
  images: {
    formats: ['image/webp', 'image/avif'],
    minimumCacheTTL: 60 * 60 * 24 * 7, // 7 días
  },
};

export default nextConfig;
