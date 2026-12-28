# Hearth

A cooking app that thinks like a friend who went to culinary school. It looks at what you've got, your budget, your day and who's coming, then tells you what to cook and why it works.

## Get it

- **Android app:** download `hearth.apk` from the [latest release](https://github.com/yedraken/Hearth/releases/latest), open it on your phone and allow "Install unknown apps". It needs Android 10 or newer, and works offline. It uses the internet for videos, for AI if you add it, and sometimes for listening in hands-free mode.
- **Website:** [yedraken.github.io/Hearth](https://yedraken.github.io/Hearth/), once GitHub Pages is on (see below). You can also download [`docs/index.html`](docs/index.html) and open it in any browser. The whole app is that one file.

## What it does

- **Ask:** say what's in and how you feel, like "knackered, sausages, half a cabbage, no oven", or plan a party with "8 for Christmas dinner, 2 vegetarians, one nut allergy, £70". It understands moods, dislikes, leftovers, bad spelling and follow-ups. The built-in offline cook answers straight away. AI is an optional extra.
- **Today:** say what your day is like, what's in the fridge and what you want to spend. You get three ideas: an easy one, a new one and one that teaches you a skill.
- **Wing it:** missing an ingredient? It works out what that ingredient was doing, and tells you if your stand-in can do the job, how much to use and what could go wrong. There's also a no-recipe mode, and practice questions.
- **Plan:** one dated plan for dinners, big cooks, parties and packed lunches. Start with "decide for me", your favourites, what's in, or less cooking, for one to seven nights from any day. Shortlist recipes as you browse, and build the week around them. Swaps show what changes: time, cost, and what you no longer need to buy. The shopping follows the plan.
- **Hosting:** pick the occasion, remember your guests and what they can't eat, and say how many ovens and rings you've got. Change any dish, see how busy the last hour gets, and follow a list of what to do two days before, the night before and on the day.
- **Recipes:** 600 dishes, each with the reasons behind the method. All of them tell you what to look for, and how to fix what goes wrong. Times include the chopping and heating up. 83 of the fancier ones show you how to plate them, stage by stage. YouTube videos and searches sit beside the recipe and the tricky steps. Share any recipe or menu as a cookbook page that opens in any browser.
- **It learns how you cook:** cook mode times each step, and recipe times shift to your speed. Three short kitchen tests set your oven temperatures, water times and best shelf. Recipes get shorter as you learn them, until you're cooking from memory.
- **All at once:** one screen that runs several dishes together, with a timer for each. It tells you what to start and when, and moves everything if you fall behind.
- **Cook once, eat differently:** choose a big cook and what it turns into, or start from one of 35 plans. There's meal prep for the fridge and freezer, parts to have ready, and ideas for whatever's left over.
- **Air fryer:** 39 recipes written for one, and separate air fryer steps for 17 more. Tell it your size and type, and the temperatures, times and batches fit. With two drawers, both dishes finish together.
- **Import a recipe:** share a link to the Android app, or paste text, or open a photo, PDF, Word file or an export from another recipe app. It converts the units, works out heat, timers and what each step needs, and shows you anything doubtful next to the original before it saves. AI can read handwriting and tidy up, and its answer is checked against the original. On the website, browsers don't let one page open another, so you paste the page instead of its link.
- **Cook mode:** one step at a time, with timers that ring even when the Android app is closed. Go hands-free, and it reads aloud and listens for "next", "repeat" or "set a timer".
- **My kitchen:** list what's in, and it suggests dinners from the food going off first. After each cook it asks one question, and adjusts that recipe for next time. Your notes, photos, own recipes and backup live here too.
- **Learn:** twelve paths, such as eggs or your first dinner party, that you follow through real dinners. Eight introductions to cuisines, a dozen kitchen experiments, over 250 "what would you do?" questions, and a studio for perfecting your own dish. There's also a 41-lesson professional course, from stocks and jus to butchery, pastry, plating and running a service. Each lesson has the reasoning, worked methods with amounts and timings, tables, videos, faults and fixes, and a drill. Formulas scale to any amount. Tap **Ask** on any lesson, technique, recipe or step to ask a question about it, and save the answer to your notes. There are also ten five-minute tastings to train your palate, basics, knife skills, drawings, a plating guide, an equipment guide to 127 pieces of kit with pros, cons and side-by-side tables, and a technique library.

## Adding AI

Tap **Add AI** on the Today page, pick a provider, paste your key and tap **Connect**. The app loads that provider's current models for you to choose from. You can use DeepSeek, Mistral, Kimi, OpenAI, Gemini, Claude, Qwen, Groq, OpenRouter, or any service that copies OpenAI's format.

- On Android, your key is encrypted on the phone and kept out of Google's automatic backup. In a browser, it's saved unencrypted in that browser. It's sent to the provider you picked and nowhere else, and it's left out of exports and backups. Never put a key in this repository.
- The provider receives your question, your last few questions and answers, the text of the page you're asking about, and what the app knows about your kitchen, day, budget, diet and allergies. Your notes aren't sent. When you import a recipe, it gets that recipe and nothing about you. If you ask it to change one, it also gets your allergies and where you shop. A photo is only sent if you use "Is it done?" or import from a photo, shrunk and without its location. You pay them for use.
- The app checks each answer: it drops recipes that don't exist or clash with your allergies, and hides made-up dishes that mention those foods. It can still miss things.
- Some providers block requests from web pages. If one fails on the website, use the Android app.

## Your data

Everything you add stays on your device, unless you back it up or use AI. In the Claude version it's saved with the page. **My kitchen > Backup** makes one file that works in the app, on the website and in the Claude version. It never contains your AI key. The file isn't encrypted, so treat it like any private document.

The Android app can also save a copy to Downloads every week. Turn that on in the same place.

On Android, your phone's own Google backup may also keep a copy of your notes and settings, but not your key.

The Android app asks for two things when you first need them: notifications, for timers, and the microphone, for hands-free. Dish photos use your phone's own camera app. Printed recipes are read on the phone with Google's ML Kit, and the photo isn't uploaded. ML Kit does send Google some [technical data](https://developers.google.com/ml-kit/android-data-disclosure), such as your phone's model and how fast it ran. If you use AI to read a photo, the photo goes to the provider you picked. When you import a link, the app opens that page like a browser would, without cookies. Hearth only listens while hands-free is on and the app is open. Your phone's speech service turns speech into text, and may send it to its maker, such as Google.

## Please note

Calories, prices and swap verdicts are estimates. Allergy flags cover foods that *usually* contain an allergen, so always check the pack. The recipes haven't all been cook-tested, and none of the 140 added in 4.0 have been yet. Videos were chosen from YouTube by title, not watched through, and may be removed by their owners. They open in YouTube, and YouTube loads nothing until you tap one.

## Turn on the website

In this repository, open **Settings > Pages**. Under **Branch**, choose `main` and `/docs`, then **Save**. It goes live in a minute or two.

## Change it

The app used to be called Larder & Lab. Its internal Android ID is still `com.larderlab.app`, so updates install over older copies and keep your data.

The source is in `src/`. With [Node.js](https://nodejs.org) installed:

```
node build.js     # joins src/ into docs/index.html
npm install && npx playwright install chromium
npm test          # checks recipes, swaps, allergies and screens
```

Every push to `main` runs the checks, builds the Android app and opens it on an emulator. To publish a new APK, raise `version` in `package.json` and update `RELEASE.md`.

The APK is signed with the key in `android/debug.keystore`, so updates install over the old version and keep your data. That key is public, so only install APKs from this page. It isn't suitable for the Play Store.

Fonts: Young Serif, Source Serif 4 and Instrument Sans, under the [SIL Open Font License](src/fonts/LICENSE.txt).
