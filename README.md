# jeeltcraft.com, 3D portfolio

A static site: no build step. Upload this folder to Vercel (Framework preset: Other), or serve it with `npx serve`.

- `data.js`: all workflows, projects, services and links. Start here to edit content.
- `scene.js`: the town, billboard menu, building signs, colours (`PAINT`) and camera stops (`STOPS`).
- `graph.js`: the ComfyUI graph viewer. It reads any workflow saved with ComfyUI's normal Save.
- `chat.js`: the Luminous chat.
- `slides/`: the e-privacy deck in English and Italian, taken from the Vue pages. Each also opens on its own at `/slides/en.html` and `/slides/it.html`. Old links to `#eprivacy` and `#eprivacy-en` still work and open the Agents section.
- HooKeeper's explainer plays from Google Drive when a visitor presses play. Keep the file shared with "anyone with the link". To swap it, change `video` in `data.js`.
- `workflows/`: `pixel-art-game-generator.json` is the graph from jilt/GameVault. `droidcore-boss-intro.json` and `menu-loop.json` have not been run yet and are no longer shown on the site. `villa-flow.json` is the boss graph relabelled as a preview for the villa card; it has not been run, and its LoRA file name is a placeholder. File names must match the models you have installed.

## Search and social

`seo.mjs` holds every title, description and share card. Edit it and run `node seo.mjs`; run it again after any change to `index.html`, because `ai.html`, `web3.html`, `agents.html` and `contact.html` are copies of it with their own metadata. It also writes `sitemap.xml` and `robots.txt`. Share images are in `share/` (1200 x 630).

Share `jeeltcraft.com/ai`, `/web3`, `/agents` or `/contact` to get that section's own preview card.

## Turn on the live chat

The Space's `app.py` shows no CORS setup, so browsers will block calls from jeeltcraft.com. In `app.py`, right after the FastAPI app `api` is created, add:

```python
from fastapi.middleware.cors import CORSMiddleware

api.add_middleware(
    CORSMiddleware,
    allow_origins=["https://jeeltcraft.com", "https://www.jeeltcraft.com"],
    allow_methods=["GET", "POST"],
    allow_headers=["content-type"],
)
```

For testing on your own machine, add your local address to `allow_origins` too.

## Credits

3D model: "Cyberpunk low poly Environment" by Tomas Anglim, CC BY 4.0, recoloured with new signs. The credit on the Contact page must stay. three.js r170, MIT.
