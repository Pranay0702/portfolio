# Pranay's Arcade

My portfolio, built as a retro arcade. Four cabinets are playable games, and four hold everything about me.

```sh
npm install
npm run dev      # start locally
npm run build    # production build in dist/
npm run lint
```

## Where things live

| To change | Edit |
| --- | --- |
| Get to know me questions and facts | `src/data/about.js` |
| Projects | `src/data/projects.js` |
| Skills | `src/data/skills.js` |
| Contact links and form address | `src/data/contact.js` |
| Pixel drawings | `src/data/sprites.js` |
| Cabinet names and colours | `src/data/machines.js` |

Every machine has its own link, such as `#/snake` or `#/projects`.

## Adding a game

Write a `createGame(sfx)` function in `src/games/` that returns `score`, `over`, `step(input)`, `draw(ctx, best)` and `bot()`, then add it to `games` in `src/data/machines.js`. `bot()` plays the cabinet while nobody else is.
