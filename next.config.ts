/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export', // Enable static export
  images: {
    unoptimized: true, // Required for static export with images
  },
  // Disable server-side features for static export
  trailingSlash: true, // Optional: adds trailing slashes to URLs
}

module.exports = nextConfig