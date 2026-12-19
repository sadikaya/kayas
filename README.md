# kayas.dk

Landing page for the KAYAS family crest. Plain HTML and CSS, no build step.

Everything that gets served is in `public/`.

Preview locally:

    python3 -m http.server 8931 -d public

Then open http://localhost:8931.

Deploy to Cloudflare with `cf deploy public`. The forwarding from www.kayas.dk is a redirect rule on the domain in Cloudflare, not part of this repo.
