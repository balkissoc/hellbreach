# HELLBREACH v0.3.1 — The Outbreak

Original desktop-first, single-player 3D browser FPS using Babylon.js, TypeScript and Vite. Procedurally generated geometry, textures and sound effects; no Doom assets or third-party art.

## Play

Find the red keycard in the northern eastern chamber. Return to the southern middle chamber and open the red containment gate. Defeat the Warden and reach the green extraction beacon. Explore the southern western chamber for a hidden door and plasma weapon. Press E while facing a nearby door. The supply plinths require a jump.

| Control | Action |
| --- | --- |
| WASD | Move / strafe |
| Mouse | Aim (pointer lock) |
| Left mouse or F | Fire / hold for repeated fire |
| Space | Jump |
| Shift | Sprint |
| Ctrl or C | Crouch |
| E | Interact with doors and concealed walls |
| R | Reload |
| 1 / 2 / 3 | Pistol / shotgun / plasma (after acquisition) |
| M | Minimap |
| Esc | Release pointer lock and pause |

## Run locally

Install Node.js 22. In a terminal from the project root:

```sh
npm install
npm test
npm run dev
```

Open the local URL printed by Vite. For a production build, run `npm run build` and `npm run preview`. Use a modern desktop browser with WebGL and allow mouse capture. Opening index.html directly is not supported.

## Publish on GitHub Pages

1. Create a public repository named `hellbreach` in your GitHub account (no README initialization necessary).
2. Extract this archive. From the project folder, run the commands below (replace USERNAME with your GitHub login), or publish the folder with GitHub Desktop. Ensure hidden `.github/workflows/pages.yml` is included. Do not upload the ZIP itself as the only repository file.

```sh
git init -b main
git add .
git commit -m "HELLBREACH v0.2 - The Outbreak"
git remote add origin https://github.com/USERNAME/hellbreach.git
git push -u origin main
```

3. In the repository, open **Settings → Pages → Build and deployment → Source → GitHub Actions**.
4. In **Actions**, select **Build, test and deploy HELLBREACH**, then run the workflow (or rerun the initial failed deployment after enabling Pages). The workflow installs dependencies, runs core and firing regression tests, type-checks and bundles the project, and deploys `dist/` when the build passes.
5. Open the website URL shown by the successful deployment. For a standard project site, the expected URL is `https://USERNAME.github.io/hellbreach/`.

The dependency lockfile was not generated because the authoring environment had no npm network access. After the first successful install, commit `package-lock.json` and change the workflow installation step to `npm ci` for repeatable builds. Direct dependency versions are pinned in package.json.

## Architecture

- `src/level.ts`: data-only level schema, map, cell collision and navigation. Future level editor can author this schema.
- `src/model.ts`: weapon specs, inventory, difficulty, damage, and serialisable input/snapshot contracts.
- `src/world.ts`: Babylon scene geometry, procedural textures, pickups, doors and original enemy models.
- `src/main.ts`: first-person camera, movement, game state, combat, enemy AI, boss phases, interaction and HUD.
- `src/input.ts`: keyboard, mouse and pointer-lock input.
- `src/audio.ts`: synthesised original sounds.
- `tests/game.test.ts`: data and simulation unit tests.

## v0.3 combat and presentation update

Queued mouse/keyboard trigger preserves quick taps, supports hold-to-fire, and clears on pause or lost focus. Added shot tracers, hit confirmation, recoil, enemy limb animation and improved wall panels. Browser gameplay still requires manual verification.

## v0.3.1 startup reliability

The production HTML embeds the compiled JS and CSS, preventing stale or missing hashed assets from leaving a dead menu. The start button is enabled only after the first rendered frame. If pointer lock is unavailable, right-drag or arrow keys aim; F and left click still fire. CI includes a browser smoke test for startup and firing before publication and against the public site after publication.

## Scope and validation

This is a first vertical slice, not a complete commercial game. It contains one mission, six main chamber regions, a concealed chamber, three standard enemy types and a three-phase boss, three weapons, three difficulty settings and extraction. It has true 3D camera aiming, collision, simple gravity/jumping and elevated supply platforms, but no full rigid-body physics, stacked floors, destructible environments, mobile controls, account system, persistent saves, multiplayer server, 3D level editor or multi-level campaign yet. Input/snapshot contracts and level data are extension points, not a finished network architecture. An authoritative server will require separating the remaining simulation from rendering and validating input on the server.

The pure TypeScript unit tests can run without Babylon.js. Full dependency installation, Babylon type checking, Vite bundling, browser playtesting, gameplay balance and GitHub Pages deployment must be verified in an environment with npm and browser access. Review the Actions logs before treating this build as release-ready.
