# Translations

Text domain: `blockshifter`. Bundled files live in `languages/` and ship in the
WP.org package (`bin/build-wporg-package.sh` copies the folder).

WordPress.org language packs (translate.wordpress.org) take precedence over the
bundled files: a translation only lasts once it is also submitted and approved
there. The `.po` below can be imported on translate.wordpress.org as-is.

## Regenerate after changing strings

Requires WP-CLI. Run `npm run build` first: the JS strings are extracted from
`build/`, and the JSON file names are the md5 of the built script path
(`build/index.js`, `build/frontend/carousel-init.js`).

```sh
wp i18n make-pot . languages/blockshifter.pot --slug=blockshifter --domain=blockshifter \
  --exclude=src,tests,node_modules,vendor,.wp-core-src,dist,docs,bin
wp i18n update-po languages/blockshifter.pot languages/blockshifter-fr_FR.po
# translate the new entries in blockshifter-fr_FR.po, then:
wp i18n make-mo languages/blockshifter-fr_FR.po languages
wp i18n make-json languages/blockshifter-fr_FR.po --no-purge
```
