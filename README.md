# Hearth

**Larder & Lab** is a cooking app that thinks like a friend who went to culinary school. It looks at what you've got, your budget, your day and who's coming, then tells you what to cook and why it works.

## Get it

- **Android app:** download `larder-and-lab.apk` from the [latest release](https://github.com/yedraken/Hearth/releases/latest), open it on your phone and allow "Install unknown apps". It needs Android 10 or newer, and works offline.
- **Website:** [yedraken.github.io/Hearth](https://yedraken.github.io/Hearth/), once GitHub Pages is on (see below). You can also download [`docs/index.html`](docs/index.html) and open it in any browser. The whole app is that one file.

## What it does

- **Today:** say what your day is like, what's in the fridge and what you want to spend. You get three ideas: an easy one, a new one and one that teaches you a skill.
- **Wing it:** missing an ingredient? It works out what that ingredient was doing, and tells you if your stand-in can do the job, how much to use and what could go wrong. There's also a no-recipe mode, and practice questions.
- **People over:** menus planned around vegetarians, vegans, allergies, time and budget, with one timeline for everything.
- **Recipes:** 281 dishes, each with the reasons behind the method. Share any recipe or menu as a cookbook page that opens in any browser.
- **Learn:** salt, fat, acid and heat, knife skills, techniques and a skill tree.

## Please note

Calories, prices and swap verdicts are estimates. Allergy flags cover foods that *usually* contain an allergen, so always check the pack. The recipes haven't all been cook-tested.

## Turn on the website

In this repository, open **Settings > Pages**. Under **Branch**, choose `main` and `/docs`, then **Save**. It goes live in a minute or two.

## Change it

The source is in `src/`. With [Node.js](https://nodejs.org) installed:

```
node build.js     # joins src/ into docs/index.html
npm install && npx playwright install chromium
npm test          # checks recipes, swaps, allergies and screens
```

Every push to `main` runs the checks, builds the Android app and opens it on an emulator. To publish a new APK, raise `version` in `package.json` and update `RELEASE.md`.

The APK is signed with the key in `android/debug.keystore`, so updates install over the old version and keep your data. That key is public, so only install APKs from this page. It isn't suitable for the Play Store.

Fonts: Young Serif, Source Serif 4 and Instrument Sans, under the [SIL Open Font License](src/fonts/LICENSE.txt).
