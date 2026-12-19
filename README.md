# kayas.dk

Landing page for the Kaya family crest. Plain HTML and CSS, no build step.

Everything that gets served is in `public/`.

Preview locally:

    python3 -m http.server 8931 -d public

Then open http://localhost:8931.

The site is meant to be hosted as static assets on Cloudflare Workers.

The typeface is Alegreya, under the licence in `public/alegreya-license.txt`.
