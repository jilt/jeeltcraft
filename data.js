export const MODEL = { url: 'assets/city.glb', size: 2513372 };
// Everything the site shows lives here. Edit this file to add a workflow, a project or a service.
export const KOFI = { commissions: 'https://ko-fi.com/jeeltcraft/commissions', tiers: 'https://ko-fi.com/jeeltcraft/tiers', home: 'https://ko-fi.com/jeeltcraft' };
export const LUMINOUS = { api: 'https://jeeltcraft-luminous.hf.space', page: 'https://huggingface.co/spaces/jeeltcraft/Luminous', maxTokens: 400, temperature: 0.2 };

const sea = id => `https://www.seaart.ai/workFlowAppDetail/${id}?u_code=PILFOELI`;
export const WORKS = [
  { id: 'archforge', title: 'ArchForge', kind: ['node', 'game', 'arch'], isNode: true, before: 'assets/archforge-before.jpg', after: 'assets/archforge-after.jpg', alt: 'Sci-fi towers under a huge moon', wide: true,
    give: 'A sketch, a clay render, a viewport grab or a concept image', get: 'A finished, upscaled render with the same layout',
    text: 'One custom node in place of a spaghetti dish. It runs on your own GPU or NPU with minimal power consumption, and can straighten the perspective for architecture. My most starred Free and open source repo.',
    code: 'https://github.com/jilt/ArchForge', graph: 'workflows/archforge-moss-turbo.json', service: 'node' },
  { id: 'cyborg', title: 'Cyborg Virtual Influencer Walking Portrait', kind: ['video'], custom: true, clip: 'assets/ghost-in-the-glow.mp4', img: 'assets/ghost-in-the-glow.jpg', alt: 'Portrait video of GhostInTheGlow, a cyborg with black pigtails and a floral skirt, on a pink background',
    give: 'A persona idea, or reference images of your character', get: 'An animated portrait video of your cyborg walking towards the camera',
    text: 'A virtual influencer with her own face, outfit and city, brought to life in a walking shot for social media. Follow mine on TikTok to see the style.',
    brief: 'A cyborg virtual influencer, animated walking portrait video', extra: ['@GhostInTheGlow on TikTok', 'https://www.tiktok.com/@GhostInTheGlow'], service: 'commission' },
  { id: 'villa', title: 'Modern Heritage Villa', kind: ['arch'], custom: true, graph: 'workflows/villa-flow.json', wide: true,
    give: 'A sketch, a plan, a 3D viewport or photos of the site', get: 'A set of architectural visuals of your villa in one consistent style',
    text: 'A custom flow for architecture that joins traditional stone and arches with clean modern volumes. Made around your design, your materials and your light.',
    brief: 'An architectural visualisation flow, like Modern Heritage Villa', service: 'commission' },
  { id: 'walk', title: 'Walking Cycle Character Sheet', kind: ['game'], img: 'assets/walk-cycle.jpg', alt: 'A robot shown in nine steps of a walk cycle', wide: true,
    give: 'One character image and a short description', get: 'Two versions of a side-view walk cycle',
    text: 'Keeps the character consistent from step to step, so you need fewer attempts to get a usable sprite sheet.',
    run: sea('cvir3bte878c738th9tg'), service: 'commission' },
  { id: 'rabbit', title: 'Follow the White Rabbit', kind: ['video'], img: 'assets/white-rabbit.jpg', alt: 'Neon tunnel garden with cherry trees under a glowing dome', wide: true,
    get: 'One high-resolution still and one 16:9 cinematic clip',
    text: 'An underground sci-fi shelter where a cyborg rabbit lives in a neon city.', run: sea('d0kaghde878c73eurqug'), service: 'commission' },
  { id: 'utopia', title: 'Scifi Utopia Video', kind: ['video'], img: 'assets/scifi-utopia.jpg', alt: 'Overgrown megacity at night under a purple moon',
    get: 'High-resolution stills and video', text: 'A retro megacity at night with a vaporwave taste.', run: sea('d033bule878c739pcjrg'), service: 'commission' },
  { id: 'mecha', title: 'Cute Mecha Animal Video', kind: ['video'], clip: 'assets/mecha-rabbit.mp4', img: 'assets/mecha-rabbit-poster.jpg', alt: 'Animated white robot rabbit in a technical-poster style',
    get: 'An animated mecha animal', text: 'Robot animals in the inked, technical-poster style shown here.', run: sea('cv5l3mle878c7384mu00'), service: 'silver' },
  { id: 'pixel', title: 'Pixel Art Game Generator', kind: ['game'], img: 'assets/gamevault-level.jpg', alt: 'Neon pixel-art city level with platforms',
    give: 'A collision map drawn in Tiled', get: 'Level backgrounds and recoloured sprites, saved under the file names the game loads',
    text: 'Paints a side-scroller level to fit the platforms you already laid out. It made all the art in GameVault.',
    run: sea('cvfvn2te878c73f6e09g'), graph: 'workflows/pixel-art-game-generator.json', extra: ['Play GameVault', 'https://jilt.github.io/GameVault/'], service: 'gold' },
];

export const SERVICES = {
  node: { name: 'Create a ComfyUI custom node', price: 'Open', per: 'price', text: 'A node built for your task, the way I built ArchForge. Tell me what it should do and we settle the price before I start.', url: KOFI.commissions, cta: 'Ask on Ko-fi' },
  commission: { name: 'Commission', price: '€20', per: 'and up', text: 'One print ready piece or one workflow, made to your brief.', url: KOFI.commissions, cta: 'Open commissions' },
  silver: { name: 'Silver', price: '€30', per: 'a month', text: 'One LoRA training request each month, plus Discord and exclusive content.', url: KOFI.tiers, cta: 'Join Silver' },
  gold: { name: 'Gold', price: '€50', per: 'a month', text: 'A custom ComfyUI workflow each month, plus Discord and exclusive content.', url: KOFI.tiers, cta: 'Join Gold' },
  gm: { name: 'GM', price: '€5', per: 'a month', text: 'Four mobile wallpapers a month, plus Discord.', url: KOFI.tiers, cta: 'Join GM' },
};

export const DROID = {
  base: 'w4rr10r', groups: {
    Body: ['cyborg', 'cybernetic head implants', 'robot joints'],
    Pose: ['action pose', 'kneeling', 'vertical kick'],
    Weapon: ['holding weapon', 'sword', 'rifle', 'sniper rifle', 'gatling gun'],
    Format: ['magazine cover'],
  },
};

export const WEB3 = [
  { title: 'HooKeeper', tag: 'DeFi', chain: 'Uniswap v4 on Base, with NEAR', img: 'assets/hookeeper-video.jpg', alt: 'HooKeeper explainer: a pool’s liquidity curve with spot price and average drifting apart',
    video: '1801LfW30nIbSjOHLv3N1DwbmMDlNXrZs', // Google Drive file id, shared with "anyone with the link"
    text: 'A Uniswap v4 hook that turns price gaps into income for liquidity providers. When a pool drifts from its 30-minute average, a coordinator on NEAR closes the gap and returns the profit to the pool.',
    facts: ['Rewards follow Nezlobin’s directional fee law', 'Bigger moves earn a bigger share, up to 10%', 'Create or register a pool from the app'], links: [['Open HooKeeper', 'https://hookeeper.vercel.app/']] },
  { title: 'VespR', tag: 'GameFi', chain: 'NEAR Protocol', img: 'assets/vespr-cover.jpg', alt: 'A spider robot welding a glass habitat onto an asteroid',
    text: 'A survival game where a spider robot turns an asteroid into a colony. Each building step also builds a real trustless agent, which requests cross-chain quotes through NEAR Intents.',
    facts: ['ERC-8004 agent identity', 'NEAR Intents 1Click API', 'Free to play in the browser'], links: [['Play on itch.io', 'https://jilt.itch.io/vespr']] },
  { title: 'Mezo Dash', tag: 'DeFi', chain: 'Mezo, Bitcoin EVM', img: 'assets/mezo.jpg', alt: 'Terminal-style dashboard for managing troves',
    text: 'A terminal for MUSD troves on Mezo. It lists which positions can be redeemed or liquidated, and explains the difference on the same screen.',
    facts: ['Redeemable at 110 to 150% collateral', 'Liquidatable below 110%', 'Open, refresh and redeem from one panel'], links: [['Open the app', 'https://mezo-redemption-tool.vercel.app/']] },
  { title: 'GameVault', tag: 'GameFi', chain: 'ZKsync', sprite: true, img: 'assets/gamevault-level.jpg', alt: 'GameVault level with the running robot',
    text: 'A platformer whose finish line is a liquidity pool. Play fast, earn tokens, deposit them and hold shares of the vault.',
    facts: ['Prize project, ALEPH hackathon 2025', 'Vault, AMM and pot contracts in Solidity', 'All art from the ComfyUI generator'], links: [['Play it', 'https://jilt.github.io/GameVault/'], ['Read the code', 'https://github.com/jilt/GameVault']] },
];
export const TALK = {
  watch: 'https://www.youtube.com/watch?v=mSvtSs3Bzl8&t=4210s', programme: 'https://e-privacy.winstonsmith.org/e-privacy-XXXIX-programma.html',
  pdf: { en: 'https://urna.winstonsmith.org/materiali/2026we/atti/ep2026ae_08_camellini_english_slides_correct_layout.pdf', it: 'https://urna.winstonsmith.org/materiali/2026we/atti/ep2026ae_07_camellini_nuove_slide_layout_corretto.pdf' },
};
export const LINKS = [['LinkedIn', 'https://www.linkedin.com/in/jeeltcraft'], ['Ko-fi', KOFI.home], ['GitHub', 'https://github.com/jilt'], ['Hugging Face', 'https://huggingface.co/jeeltcraft'], ['Civitai', 'https://civitai.com/user/jilt'], ['itch.io', 'https://jilt.itch.io/'], ['X', 'https://x.com/jeeltcraft'], ['Instagram', 'https://instagram.com/jeeltcraft'], ['Tumblr', 'https://nestedneons.tumblr.com/']];
