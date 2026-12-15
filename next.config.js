/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */

  // Safety net: stray links to routes that don't exist land on the real page.
  async redirects() {
    return [
      { source: "/contact-us", destination: "/contact", permanent: true },
    ];
  },

  async headers() {
    return [
      {
        // Applies to every route.
        source: "/:path*",
        headers: [
          // Prevents the site from being embedded in a foreign <iframe>
          // (clickjacking protection).
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          // Stops browsers from MIME-sniffing a response away from its
          // declared Content-Type.
          { key: "X-Content-Type-Options", value: "nosniff" },
          // Don't leak the full referring URL (with query params) to
          // third-party destinations.
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          // Force HTTPS for a year, including subdomains.
          {
            key: "Strict-Transport-Security",
            value: "max-age=31536000; includeSubDomains",
          },
          // Deny access to browser APIs this site never uses.
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
          // The whole site is behind a password gate — keep it out of
          // search indexes while it's not meant to be publicly crawled.
          { key: "X-Robots-Tag", value: "noindex, nofollow" },
        ],
      },
      {
        // Staging (*.vercel.app) must not be indexed by Google. The custom
        // domain doesn't match, so the live site stays indexable.
        source: "/:path*",
        has: [{ type: "host", value: ".*\\.vercel\\.app" }],
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
    ];
  },
};

module.exports = nextConfig;
