/** @type {import('next').NextConfig} */
const nextConfig = {
  // Addresses from before the redesign keep working.
  async redirects() {
    return [
      { source: "/Contents/Work/:slug", destination: "/works/:slug", permanent: true },
      { source: "/Contents/Journey/Experience/:slug", destination: "/journey/experience/:slug", permanent: true },
      { source: "/Contents/Journey/Education/:slug", destination: "/journey/education/:slug", permanent: true },
      { source: "/Contents/Journey/Skill/:slug", destination: "/journey/certificates/:slug", permanent: true },
    ];
  },
};

export default nextConfig;
