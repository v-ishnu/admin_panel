/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  experimental: {
    appDir: true,
    allowedDevOrigins: ['http://localhost:4000', 'https://tm-savera.onrender.com'],
  },
}

export default nextConfig
