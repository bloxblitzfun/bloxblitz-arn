<div align="center">

# 🎮 bloxblitz-arena

**The battlefield — the Three.js voxel RTS client of Blox Blitz.**

[![Engine](https://img.shields.io/badge/Engine-Three.js-000000?style=flat-square&logo=three.js&logoColor=white)](https://threejs.org)
[![Bundler](https://img.shields.io/badge/Bundler-Vite-646CFF?style=flat-square&logo=vite&logoColor=white)](https://vitejs.dev)
[![Chain](https://img.shields.io/badge/Chain-Solana-9945FF?style=flat-square&logo=solana&logoColor=white)](https://solana.com)

[Play](https://bloxblitz.fun) · [X](https://x.com/bloxblitz_) · [Telegram](https://t.me/blox_blitz)

</div>

---

## What is this

The arena is the browser client: an isometric voxel RTS rendered with Three.js. It draws the contoured battlefield, runs A* pathfinding and fog of war, paints the HUD, and syncs profile, ladder, and marketplace state through [`bloxblitz-gateway`](../bloxblitz-gateway).

Every block, unit, and building comes from one standardized cube pipeline. The production client ships with no build step; this repo wraps it in Vite for a fast dev loop.

---

## Quick Start

```bash
npm install
npm run dev      # http://localhost:5173
```

| Script | Does |
|---|---|
| `npm run dev` | Start the Vite dev server with hot reload |
| `npm run build` | Bundle to `dist/` |
| `npm run preview` | Serve the production build locally |

---

## Structure

```
bloxblitz-arena/
├── index.html        # entry document + HUD root
├── src/
│   └── main.js       # renderer, iso camera, voxel terrain, system hooks
└── package.json      # three + vite
```

System modules (pathfinding, fog, units, HUD) plug into the hooks marked in [`src/main.js`](./src/main.js).

## Features

- Isometric orthographic camera with zoom and pan.
- 80×80 voxel terrain across 4 elevation tiers via `InstancedMesh`.
- Hooks for A* pathfinding, fog of war, cosmetics, and the DOM HUD.
- Economy sync through the typed gateway client.

## Screenshots

> _Placeholder._ Add `docs/arena-hero.png` and `docs/arena-match.png`.

## Deploy

Static output. Build with `npm run build` and serve `dist/` behind any static host or the Foundry Node process. Production routes through `game.bloxblitz.fun`.

---

<div align="center">
<sub>`$BLOX` is a utility token for cosmetics and access, not an investment. Verify the official contract address on official channels.</sub>
</div>
