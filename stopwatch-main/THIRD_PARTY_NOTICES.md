# Third-party notices

## Runtime dependencies

The stopwatch application bundles no third-party JavaScript or CSS libraries.
It uses browser-native HTML, CSS, JavaScript, and SVG.

## Optional web fonts

The page requests **DM Mono** and **Manrope** from Google Fonts. These are
served by Google Fonts at runtime and are not bundled in this repository.
If the fonts cannot be reached, the interface falls back to locally available
monospace and system sans-serif fonts. Review the font licenses and Google
Fonts terms before self-hosting or redistributing font files.

## GitHub Actions

The deployment workflow references the following GitHub-maintained actions:

- `actions/checkout`
- `actions/configure-pages`
- `actions/upload-pages-artifact`
- `actions/deploy-pages`

They are used by GitHub Actions during deployment and are not part of the
client-side website bundle. Their respective licenses and terms apply.
