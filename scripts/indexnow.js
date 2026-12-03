/**
 * IndexNow Instant Submitter for Jeevana Bandham
 * Submits all pages from public/sitemap.xml (or provided URLs) to Bing, Yandex, Seznam, and IndexNow endpoints.
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const key = "c7a8b9e0f1d24c5b8a9e0f1d2c3b4a5d";
const host = "www.jeevanabandham.online";
const keyLocation = `https://${host}/${key}.txt`;

function getUrlsFromSitemap() {
  const sitemapPath = path.resolve(__dirname, '../public/sitemap.xml');
  if (fs.existsSync(sitemapPath)) {
    const xml = fs.readFileSync(sitemapPath, 'utf-8');
    const urls = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map(m => m[1].trim());
    if (urls.length > 0) return urls;
  }
  return [
    `https://${host}/`,
    `https://${host}/blog`,
    `https://${host}/support`,
    `https://${host}/pre-marriage`,
    `https://${host}/child-protection`,
    `https://${host}/vasus-story`
  ];
}

export async function submitIndexNow(urls = getUrlsFromSitemap()) {
  const payload = {
    host,
    key,
    keyLocation,
    urlList: urls
  };

  try {
    const res = await fetch("https://api.indexnow.org/indexnow", {
      method: "POST",
      headers: { "Content-Type": "application/json; charset=utf-8" },
      body: JSON.stringify(payload)
    });
    console.log(`[IndexNow] Submission response status: ${res.status} (${res.statusText})`);
    console.log(`[IndexNow] Submitted ${urls.length} URLs to search engine indexers.`);
    return res.status;
  } catch (err) {
    console.error("[IndexNow] Submission failed:", err.message);
    return null;
  }
}

if (process.argv[1] && process.argv[1].endsWith("indexnow.js")) {
  submitIndexNow();
}
