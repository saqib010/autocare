// Re-downloads the photography (Unsplash licence) into public/images.
// Run: node scripts/fetch-images.mjs
import { writeFile, mkdir } from 'node:fs/promises';
const list = {
  // name: [unsplash photo id, width, height]
  'hero': ['1702146713858-8e7d1cc29fe8', 0, 0],
  'svc-general': ['1625047509248-ec889cbff17f', 800, 560],
  'svc-diagnostics': ['1727893380169-4dda123e19f7', 800, 560],
  'svc-engine': ['1619642751034-765dfdf7c58e', 800, 560],
  'svc-brakes': ['1613214150384-14921ff659b2', 800, 560],
  'svc-suspension': ['1760836395763-25ea44ae8145', 800, 560],
  'svc-transmission': ['1693291539335-0a289dead8e2', 800, 560],
  'svc-oil': ['1642075223291-f9ec545889fa', 800, 560],
  'svc-ac': ['1587121892719-1711ec9cc798', 800, 560],
  'svc-battery': ['1765211003026-f7666ea3a948', 800, 560],
  'svc-electrical': ['1795165317596-ebadd73937c3', 800, 560],
  'svc-alignment': ['1645445522156-9ac06bc7a767', 800, 560],
  'svc-paint': ['1676035291793-645c307e5a4e', 800, 560],
  'svc-detailing': ['1708805282706-f44730b7e527', 800, 560],
  'svc-inspection': ['1643701079732-3b1c7a797e3d', 800, 560],
  'about-team': ['1615906655593-ad0386982a0f', 1000, 1100],
  'about-floor': ['1676018366904-c083ed678e60', 800, 600],
  'why': ['1643700973089-baa86a1ab9ee', 1000, 1200],
  'project-corolla': ['1747511578112-3d21e8b3d5d7', 1100, 825],
  'project-civic': ['1702146713858-8e7d1cc29fe8', 1100, 825],
  'project-swift': ['1760317890314-e964ffd7e6a6', 1100, 825],
  'project-fortuner': ['1694532438941-06bb0d95dae5', 1100, 825],
  'project-city': ['1632605185825-fd583793fa73', 1100, 825],
  'project-yaris': ['1487754180451-c456f719a1fc', 1100, 825],
  'project-sportage': ['1625047509252-ab38fb5c7343', 1100, 825],
  'project-tucson': ['1708805282676-0c15476eb8a2', 1100, 825],
  'team-manager': ['1645564977352-10a805bbdc1b', 600, 720],
  'team-senior': ['1783323260513-fb1857ac515c', 600, 720],
  'team-engine': ['1532601026355-709a58040664', 600, 720],
  'team-electrical': ['1687462970787-61d953508926', 600, 720],
  'team-diagnostic': ['1677938438599-a55528c41b2c', 600, 720],
  'slide-engine': ['1615906655593-ad0386982a0f', 1400, 1400],
  'slide-paint': ['1632605185825-fd583793fa73', 1400, 1400],
  'slide-detail': ['1708805282706-f44730b7e527', 1400, 1400],
  'slide-wheel': ['1645445522156-9ac06bc7a767', 1400, 1400],
  'tools': ['1623160850502-9bd1bfeec545', 1600, 800],
};
list.hero = ['1771340012319-0b4fca008b54', 1400, 1500];
await mkdir('public/images', { recursive: true });
const get = async (url, file) => {
  const r = await fetch(url);
  if (!r.ok) throw new Error(`${file}: ${r.status}`);
  await writeFile(`public/images/${file}`, Buffer.from(await r.arrayBuffer()));
};
for (const [name, [id, w, h]] of Object.entries(list)) {
  const base = `https://images.unsplash.com/photo-${id}?fit=crop&crop=faces,entropy&fm=webp&q=68`;
  await get(`${base}&w=${w}&h=${h}`, `${name}.webp`);
  await get(`${base}&w=${Math.round(w * 0.6)}&h=${Math.round(h * 0.6)}`, `${name}-sm.webp`);
}
await get('https://images.unsplash.com/photo-1771340012319-0b4fca008b54?fit=crop&crop=entropy&fm=jpg&q=72&w=1200&h=630', 'og-image.jpg');
await writeFile('public/images/CREDITS.txt', 'Photography from Unsplash (https://unsplash.com/license).\n\n' + Object.entries(list).map(([n, [id]]) => `${n}: https://images.unsplash.com/photo-${id}`).join('\n') + '\n');
console.log('done');
