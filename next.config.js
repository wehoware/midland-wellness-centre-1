/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  outputFileTracingRoot: './',
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'wehoware-saas-storage.s3.ca-central-1.amazonaws.com',
        pathname: '/**',
      },
    ],
  },
  async redirects() {
    // Short service slugs were live briefly before the CMS came online;
    // the canonical slugs are the CMS ones (also used by the local fallback,
    // so these targets exist in every build regardless of API state).
    const shortSlugs = [
      'physiotherapy',
      'massage-therapy',
      'electrotherapy',
      'kinesio-taping',
      'orthotics',
      'chiropractic-adjustments',
    ];
    return shortSlugs.map((slug) => ({
      source: `/services/${slug}`,
      destination: `/services/${slug}-in-scarborough`,
      permanent: true,
    }));
  },
};

module.exports = nextConfig;
