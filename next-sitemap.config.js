// next-sitemap.config.js
module.exports = {
  siteUrl: "https://finfloh.com",
  generateRobotsTxt: true,
  sitemapSize: 1000,

  exclude: [
    "/demo-request-successful",
    "/free-trial-successful",
    "/homePage-pricing",
    "/testing",
    "/journal-entries",
    "/roi-report-requested",
    "/refer",
    "/quote-request-successful",
    "/free-credit-score-request-successful",
    "/free-credit-score",
    "/awards",
    "/cookie-policy",
    "/lp/*",
    "/product-hunt/*",
  ],

  transform: async (config, path) => {
    // Drop time entirely, use only date (YYYY-MM-DD) - safest for SEO sitemaps
    const lastmod = new Date().toISOString().split("T")[0];

    // Give homepage priority 1
    if (path === "/") {
      return {
        loc: path,
        changefreq: "monthly",
        priority: "1.0",
        lastmod: lastmod,
      };
    }

    // Default for all other pages
    return {
      loc: path,
      changefreq: "monthly",
      priority: "0.8",
      lastmod: lastmod,
    };
  },

  additionalPaths: async (config) => {
    const paths = [];
    let page = 1;
    let totalPages = 1;

    do {
      const res = await fetch(
        `https://blogfinflohcom.wpcomstaging.com/wp-json/wp/v2/posts?per_page=100&page=${page}&_fields=slug,modified`,
      );
      if (!res.ok) throw new Error(`Sitemap: WordPress returned ${res.status}`);
      totalPages = Number(res.headers.get("x-wp-totalpages"));

      (await res.json()).forEach((post) => {
        paths.push({
          loc: `/blog/${post.slug}`,
          changefreq: "weekly",
          priority: 0.65,
          lastmod: post.modified.split("T")[0],
        });
      });

      page++;
    } while (page <= totalPages);

    return paths;
  },
};
