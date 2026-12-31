# Pranay Shakya, portfolio

My portfolio: one page drawn as an 8-bit night world. You scroll from the sky over Kathmandu down through the ground, past my work, to four playable games at the bottom.

**[Visit the live site](https://pranay-shakya.vercel.app/)**

![The top of the page: a moonlit 8-bit Kathmandu with the Boudhanath stupa and snowy mountains](docs/sky.jpg)

| Projects | Games |
| --- | --- |
| ![The projects section, drawn as a lantern-lit mine](docs/projects.jpg) | ![Four arcade cabinets at the bottom of the page](docs/games.jpg) |

Built with React and Vite. The scenery and games are drawn in code on HTML canvas.

## Run it locally

```sh
npm install
npm run dev      # start locally
npm run build    # production build in dist/
npm run lint
```

## Where things live

| To change | Edit |
| --- | --- |
| Intro, facts and About me | `src/data/about.js` |
| Resume, banking work and education (each hidden while empty) | `src/data/career.js` |
| Projects | `src/data/projects.js`, with screenshots in `public/projects/` |
| Skills | `src/data/skills.js` |
| Contact links and form address | `src/data/contact.js` |
| Pixel drawings | `src/data/sprites.js` |
| Cabinet names and colours | `src/data/machines.js` |

Every section and game has its own link, such as `#projects` or `#/snake`.

## Adding a game

Write a `createGame(sfx)` function in `src/games/` that returns `score`, `over`, `step(input)`, `draw(ctx, best)` and `bot()`, then add it to `machines` in `src/data/machines.js`. `bot()` plays the cabinet while nobody else is.
