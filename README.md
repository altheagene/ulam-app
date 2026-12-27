# Ulam

Add the ingredients you have to a woven bayong and get dishes you can cook today. *Ulam* is the Filipino word for the main dish eaten with rice.

## What it does

- Suggests up to three dishes from cuisines around the world, in a cookbook you flip through.
- Shows a real photo of a dish, with credit to the photographer, only when it matches the recipe. The AI checks each photo, so a recipe without shrimp shouldn't show shrimp. If nothing matches, there is no photo.
- Works on desktop and phones.

## Built with

- **Page:** React, Vite and plain CSS
- **Server:** Node.js and Express
- **Recipes:** a Mistral model through [OpenRouter](https://openrouter.ai)
- **Photos:** Wikipedia and Wikimedia Commons

## How it works

The page sends the ingredients to a small server. The server checks them, picks up to three dishes that fit from its own menu (`server/menu.js`), has the AI write the recipes, checks photos against them and sends everything back. If nothing on the menu fits, the AI suggests dishes instead. The server exists so the OpenRouter key never reaches the browser.

To protect the key's credit, each visitor can make 10 requests every 10 minutes, and everyone together can request 100 a day. These counts reset when the server restarts.

## Run it on your computer

You need Node.js 22.9 or newer and an [OpenRouter key](https://openrouter.ai/keys).

1. Run `npm install`.
2. Copy `server/.env.example` to `server/.env` and add your key.
3. Run `npm run server` in one terminal.
4. Run `npm run dev` in another, then open the address it shows.

| Command | What it does |
|---|---|
| `npm test` | Runs the tests. They use a pretend AI, so they're free. |
| `npm run lint` | Checks the code for mistakes. |
| `npm run build` | Builds the page into `dist`. |
| `npm start` | Runs the built page and the server together, as Render does. |

## Folders

```
public/      Browser tab icon
server/      Recipe requests, dish photos and limits
src/         The page
  components/
tests/       Automated tests
render.yaml  Hosting settings
```

## Put it online

The app runs as one Render web service.

1. In Render, choose **New > Blueprint** and pick this repository. Render reads `render.yaml`.
2. Enter your `OPENROUTER_API_KEY` when asked.
3. To monitor it, point UptimeRobot at `/api/health`, which never uses AI credit.

## Credits

Ulam began as the Chef Claude project in Scrimba's React course. The design, illustrations, server and dish photos were added afterwards, with help from AI tools.
