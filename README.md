# Random Color Palette Generator

A small, browser-based React app that generates a random color and displays its
uppercase HEX value. Click the value to copy it to the clipboard.

![Random Color Palette Generator screenshot](screenshots/hex-generator.png)

## Features

- Generates a random six-digit HEX color, such as `#4B3610`.
- Displays the color in a large swatch alongside its HEX value.
- Click the HEX value, or focus it and press **Enter** or **Space**, to copy it.
- Shows a success or failure hint after a copy attempt, then returns to the
  default hint after 1.5 seconds.
- Uses the browser Clipboard API. Clipboard access requires a secure context;
  `localhost` is supported for local development.
- Cleans up the hint-reset timer when the component unmounts.
- Centers the interface in the viewport and transitions the swatch color when
  generating a new value.

The app runs entirely in the browser; it has no backend or persistent storage.

## Tech stack

- React and React DOM `^19.3.1`
- Vite `^8.4.0` for local development and production builds
- JavaScript with JSX
- Plain CSS

## Requirements

- Node.js and npm

## Run locally

From the project directory, install dependencies and start the Vite development
server:

```bash
npm install
npm run dev
```

Open the local URL printed by Vite, usually `http://localhost:5173`. Press
**Ctrl+C** in the terminal to stop the server.

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the local Vite development server. |
| `npm run build` | Create an optimized production build in `dist/`. |
| `npm run preview` | Serve the production build locally for a preview. Run `npm run build` first. |

## Project structure

```text
.
├── index.html
├── package.json
├── package-lock.json
├── screenshots/
│   └── hex-generator.png
└── src/
    ├── App.jsx
    ├── index.css
    ├── main.jsx
    └── components/
        ├── HexGenerator.css
        └── HexGenerator.jsx
```

- `index.html` provides the page metadata and React mount element.
- `src/main.jsx` imports global styles and mounts the app inside React
  `StrictMode`.
- `src/App.jsx` is the top-level app component.
- `src/components/HexGenerator.jsx` contains the color-generation state,
  clipboard interaction, keyboard handling, and hint timer.
- `src/components/HexGenerator.css` contains the generator's component styles.
- `src/index.css` contains global base styles.
- `screenshots/hex-generator.png` is the screenshot shown above.

## How color generation works

The generator picks an integer from `0` up to (but not including) `0x1000000`,
converts it to hexadecimal, pads it to six characters, and uppercases it. The
result is prefixed with `#` and used both as the displayed value and as the
swatch background color.
