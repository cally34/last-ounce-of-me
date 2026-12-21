# Your love letter website

## Customize (top of script.js)
- **Greeting and buttons:** edit `site`.
- **Letters:** edit `letters`. Copy a `{ ... },` block to add one. Add `typewriter: true` for the typing effect. Don't use a backtick inside a message.

## Songs
1. Put MP3 files in `music/` and square images in `images/album-covers/`.
2. Add a line to `playlist` with title, artist, cover and audio. Names must match exactly, including capitals.
No cover image? A drawn record appears instead.

## Run it on your computer
Double-click `index.html`. Or, in this folder, run `python -m http.server` and open http://localhost:8000

## Share it
- **Netlify (easiest):** go to app.netlify.com/drop, drag the whole `love-letter` folder in, and sign up (free) to keep the link.
- **GitHub Pages:** create a public repository, upload the folder's contents, then Settings > Pages > Deploy from a branch > main.

Anyone with the link can read the letters, and a public GitHub repository also shows them in the code. Netlify is the more private choice.
