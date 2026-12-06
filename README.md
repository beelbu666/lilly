# Lilly

A fullscreen bouquet of pink lilies rendered with WebGL points and fine animated lines. Move your pointer to gently turn the flowers. A quiet clock in the bottom-left corner always shows Nepal time (`Asia/Kathmandu`, UTC+05:45). Double-click the artwork for fullscreen; press Escape to exit. There are no visible controls or credits. Motion stops when the browser requests reduced motion.

**Live:** https://lilly.princethapa1.com.np

## Run locally

No dependencies or build step. From this directory:

```sh
python3 -m http.server 4173 --bind 127.0.0.1
```

Then open http://127.0.0.1:4173. A browser with WebGL support is required.

## Deploy

Import this repository into Vercel with framework preset **Other**, no build command, and output directory `.`. Pushes to `main` deploy to production once the GitHub connection is enabled.

## Credits

Adapted from [Lily Point-Lines](https://neetz.site/lily/), credited there to [@art.diaryy._](https://www.instagram.com/art.diaryy._/). The procedural flower geometry and shader artwork come from that reference. This version adds a soft pink palette, a Nepal-time clock, fullscreen viewing, reduced-motion behavior, metadata, and deployment configuration. Attribution is retained here and in source comments. No license is asserted over the original artwork.
