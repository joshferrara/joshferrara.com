# joshferrara.com

## Launch and URL compatibility

Follow the [domain switch and rollback checklist](docs/launch.md). Run
`npm run build` and then `npm run check:launch` to check the built Worker.
Pass `-- ../joshferrara.github.com` to the second command to include the
original GitHub Pages tree.

## Travel map

For new Swarm exports, remembered trips, and other check-ins, follow the
[travel history import guide](docs/travel-history.md). It covers private review,
open place matching, and rebuilding the static map file. Keep raw exports and
the private history outside this repository.

## Astro starter reference

```sh
npm create astro@latest -- --template minimal
```

## 🚀 Project Structure

Inside of your Astro project, you'll see the following folders and files:

```text
/
├── public/
├── src/
│   └── pages/
│       └── index.astro
└── package.json
```

Astro looks for `.astro` or `.md` files in the `src/pages/` directory. Each page is exposed as a route based on its file name.

There's nothing special about `src/components/`, but that's where we like to put any Astro/React/Vue/Svelte/Preact components.

Any static assets, like images, can be placed in the `public/` directory.

## 🧞 Commands

All commands are run from the root of the project, from a terminal:

| Command                   | Action                                           |
| :------------------------ | :----------------------------------------------- |
| `npm install`             | Installs dependencies                            |
| `npm run dev`             | Starts local dev server at `localhost:4321`      |
| `npm run build`           | Build your production site to `./dist/`          |
| `npm run preview`         | Preview your build locally, before deploying     |
| `npm run astro ...`       | Run CLI commands like `astro add`, `astro check` |
| `npm run astro -- --help` | Get help using the Astro CLI                     |

## 👀 Want to learn more?

Feel free to check [our documentation](https://docs.astro.build) or jump into our [Discord server](https://astro.build/chat).
