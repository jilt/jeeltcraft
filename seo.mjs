// Titles, descriptions and share cards for search engines and social sites.
// Edit the texts below, then run `node seo.mjs`. It rewrites index.html and makes ai.html, web3.html, agents.html and contact.html.
import { readFileSync, writeFileSync } from 'node:fs';
const SITE = 'https://jeeltcraft.com', NAME = 'jeeltcraft';
const PAGES = {
  index: { path: '/', img: 'home', title: 'Creative developer for AI, games and DeFi | jeeltcraft', desc: 'Laura Camellini is a creative developer in Italy. Explore ComfyUI workflows, custom nodes, DeFi apps and on-chain games in an interactive 3D town.', alt: 'A floating neon town with a billboard menu' },
  ai: { path: '/ai', title: 'ComfyUI workflows and custom nodes | jeeltcraft', desc: 'ComfyUI workflows for game art and video, the ArchForge custom node and the DroidCore LoRA, by a creative developer. Open the graphs or commission your own.', alt: 'The violet AI flows tower' },
  web3: { path: '/web3', title: 'DeFi apps and GameFi projects | jeeltcraft', desc: 'DeFi and GameFi by a creative developer: HooKeeper on Uniswap v4, GameVault on ZKsync, VespR on NEAR Protocol and Mezo Dash for Bitcoin.', alt: 'The indigo Web3 station' },
  agents: { path: '/agents', title: 'Trustless AI agents: talk, slides, game | jeeltcraft', desc: 'Trustless AI agents and privacy by architecture: the e-privacy XXXIX talk and slides on ERC-8004 and IronClaw, and VespR, a game that builds an agent.', alt: 'An astronaut floating beside the Web3 station' },
  contact: { path: '/contact', title: 'Hire a creative developer | jeeltcraft', desc: 'Commission ComfyUI workflows, custom nodes, LoRA training, DeFi apps or games from creative developer Laura Camellini. Write a brief in two minutes.', alt: 'The amber contact shop' },
};
const SAME = ['https://www.linkedin.com/in/jeeltcraft', 'https://github.com/jilt', 'https://huggingface.co/jeeltcraft', 'https://civitai.com/user/jilt', 'https://jilt.itch.io/', 'https://ko-fi.com/jeeltcraft', 'https://x.com/jeeltcraft', 'https://instagram.com/jeeltcraft', 'https://nestedneons.tumblr.com/'];
const e = s => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const src = readFileSync('index.html', 'utf8');
for (const [id, p] of Object.entries(PAGES)) {
  const url = SITE + p.path, img = `${SITE}/share/${p.img || id}.jpg`;
  const person = { '@type': 'Person', '@id': SITE + '/#laura', name: 'Laura Camellini', alternateName: ['jeeltcraft', 'jilt'], jobTitle: 'Creative developer', url: SITE + '/', image: SITE + '/assets/logo.png', homeLocation: { '@type': 'Country', name: 'Italy' }, knowsAbout: ['Creative development', 'ComfyUI', 'LoRA training', 'three.js', 'DeFi', 'GameFi', 'Smart contracts', 'AI agents', 'NEAR Protocol'], sameAs: SAME };
  const graph = [person, { '@type': 'WebSite', '@id': SITE + '/#site', name: NAME, url: SITE + '/', inLanguage: 'en', publisher: { '@id': SITE + '/#laura' } }, { '@type': id === 'index' ? 'ProfilePage' : id === 'contact' ? 'ContactPage' : 'CollectionPage', '@id': url, url, name: p.title, description: p.desc, primaryImageOfPage: img, isPartOf: { '@id': SITE + '/#site' }, [id === 'index' ? 'mainEntity' : 'about']: { '@id': SITE + '/#laura' } }];
  const head = `<!-- seo -->
<title>${e(p.title)}</title>
<meta name="description" content="${e(p.desc)}">
<meta name="author" content="Laura Camellini">
<meta name="robots" content="index,follow,max-image-preview:large">
<link rel="canonical" href="${url}">
<meta property="og:type" content="${id === 'index' ? 'profile' : 'website'}">
<meta property="og:site_name" content="${NAME}">
<meta property="og:url" content="${url}">
<meta property="og:title" content="${e(p.title)}">
<meta property="og:description" content="${e(p.desc)}">
<meta property="og:image" content="${img}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${e(p.alt)}">
<meta property="og:locale" content="en_GB">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:site" content="@jeeltcraft">
<meta name="twitter:creator" content="@jeeltcraft">
<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c')}</script>
<!-- /seo -->`;
  const out = src.replace(/<!-- seo -->[\s\S]*?<!-- \/seo -->/, () => head).replace(/<html lang="en"[^>]*>/, `<html lang="en"${id === 'index' ? '' : ` data-start="${id}"`}>`);
  writeFileSync(id + '.html', out);
  console.log(id.padEnd(8), 'title', p.title.length, 'description', p.desc.length);
}
writeFileSync('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${[...Object.values(PAGES).map(p => p.path), '/slides/en', '/slides/it'].map(p => `  <url><loc>${SITE + p}</loc></url>`).join('\n')}\n</urlset>\n`);
writeFileSync('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);
