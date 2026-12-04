/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'standalone',
  poweredByHeader: false,
  // nodemailer is a Node-only CJS lib — keep it external to the server bundle
  // (Turbopack cannot resolve it when bundled into the API route graph).
  serverExternalPackages: ['nodemailer'],
};

module.exports = nextConfig;
