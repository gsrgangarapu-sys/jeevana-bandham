import { createFileRoute } from "@tanstack/react-router";
import { ALL_BLOG_ARTICLES } from "@/data/blogArticles";
import { stories } from "@/data/stories";

const BASE_URL = "https://www.jeevanabandham.online";

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async () => {
        const today = new Date().toISOString().split("T")[0];
        const coreEntries = [
          { path: "/", priority: "1.0", changefreq: "daily", lastmod: today },
          { path: "/blog", priority: "0.95", changefreq: "daily", lastmod: today },
          { path: "/pre-marriage", priority: "0.9", changefreq: "weekly", lastmod: "2026-12-03" },
          { path: "/child-protection", priority: "0.9", changefreq: "weekly", lastmod: "2026-12-03" },
          { path: "/support", priority: "0.9", changefreq: "weekly", lastmod: "2026-12-03" },
          { path: "/vasus-story", priority: "0.85", changefreq: "monthly", lastmod: "2026-12-03" },
        ];

        const storyEntries = stories.map((s) => ({
          path: `/stories/${s.id}`,
          priority: "0.8",
          changefreq: "monthly",
          lastmod: "2026-12-03",
        }));

        const blogEntries = ALL_BLOG_ARTICLES.map((article) => ({
          path: `/blog/${article.slug}`,
          priority: "0.85",
          changefreq: "weekly",
          lastmod: article.updatedDate || today,
        }));

        const allEntries = [...coreEntries, ...storyEntries, ...blogEntries];

        const urls = allEntries.map(
          (e) =>
            `  <url>\n    <loc>${BASE_URL}${e.path}</loc>\n    <lastmod>${e.lastmod}</lastmod>\n    <changefreq>${e.changefreq}</changefreq>\n    <priority>${e.priority}</priority>\n  </url>`,
        );

        const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>`;

        return new Response(xml, {
          headers: {
            "Content-Type": "application/xml; charset=utf-8",
            "Cache-Control": "public, max-age=3600, stale-while-revalidate=86400",
          },
        });
      },
    },
  },
});
