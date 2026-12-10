import { writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

const baseUrl = 'https://technicaldrawers.co.ke';
const apiUrl = (process.env.VITE_API_URL || 'https://technical-drawers-backend.onrender.com').replace(/\/+$/, '');

const staticPages = [
    '/', '/products', '/about', '/contact', '/blog',
    '/blog/calculator-guide', '/blog/drawing-kit', '/blog/engineering-tools',
    '/blog/lab-coat-guide', '/blog/life-sciences', '/blog/set-squares', '/blog/urban-planning',
];

const response = await fetch(`${apiUrl}/api/products`);
if (!response.ok) throw new Error(`Products API returned ${response.status}`);
const payload = await response.json();
const products = Array.isArray(payload) ? payload : payload.data || [];

const categories = [...new Set(products.map((product) => product.category).filter(Boolean))];
const today = new Date().toISOString().slice(0, 10);
const escapeXml = (value) => String(value).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const urls = [
    ...staticPages.map((path) => ({ loc: `${baseUrl}${path}`, lastmod: today })),
    ...categories.map((category) => ({
        loc: `${baseUrl}/products?category=${encodeURIComponent(category)}`,
        lastmod: today,
    })),
    ...products.filter((product) => product._id).map((product) => ({
        loc: `${baseUrl}/product/${encodeURIComponent(product._id)}`,
        lastmod: String(product.updatedAt || today).slice(0, 10),
    })),
];

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((url) => `  <url>
    <loc>${escapeXml(url.loc)}</loc>
    <lastmod>${url.lastmod}</lastmod>
  </url>`).join('\n')}
</urlset>`;

writeFileSync(resolve(process.cwd(), 'public/sitemap.xml'), sitemap);
console.log(`Sitemap generated with ${urls.length} URLs.`);
