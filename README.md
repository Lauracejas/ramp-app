# CodeSandbox Flag Typewriter Demo

This is a minimal React app that fetches a flag string from a URL and displays it with a typewriter effect.

How it works

- The app first obtains a URL (step 2 in your instructions). For the demo this is simulated with a data: URL in `src/App.jsx`.
- The app fetches the flag text from that URL using the browser Fetch API.
- While fetching it renders "Loading...".
- After the flag is loaded it reveals the characters one by one with a 500ms delay. Each character is rendered as a list item in a `<ul>`.

Replace the simulated URL

Open `src/App.jsx` and replace the `simulatedFlagUrl` value with the real URL you obtained via your script.

Bonus: Script used to obtain the URL (example):

// fetch('https://example.com/get-flag-url').then(r => r.text()).then(console.log)
// curl -s 'https://example.com/get-flag-url'

Run locally (optional)

This project uses Parcel for the dev server. From PowerShell run:

npm install
npm start

Then open the app in your browser.
