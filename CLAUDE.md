# CLAUDE.md

Guidance for Claude Code when working in this repository.

## What this is

A WebXR (VR headset) psychology experiment. Participants build four LEGO-like models in a Babylon.js scene by following pictures, then choose a target time and bonus for the second half. The "ogen" (עוגן, anchor) groups differ in the anchor shown when choosing. On-screen text is in Hebrew by default (with some English step messages); `?lang=English` or `?lang=German` switches it.

## Git and deployment

- Remote: `https://github.com/NimrodH/lego_ogen` (**public**). The only branch is `master`; there is no `develop` branch.
- GitHub Pages serves the root of `master` at https://nimrodh.github.io/lego_ogen/. **Every push to `master` goes live** to experiment participants, so ask before pushing.
- Never commit secrets or participant data.
- The folder is inside OneDrive. If git behaves oddly (lock files, "conflicted copy" files), suspect OneDrive sync.

## Running

No build step, package manager, linter or tests. Plain scripts share the global scope, and Babylon.js loads from its CDN (`preview.babylonjs.com`, unpinned), so internet access is needed.

- VS Code: launch configuration "Open index.html" (uses an absolute path).
- Desktop testing: use ID `666` (ogenLow) or `667` (ogenHigh). They shorten the build to 6 steps and disable instruction enforcement.
- **There is no test backend.** A local run, including 666/667, reads from and writes to the live AWS tables. `initUser` overwrites the existing record for that experiment ID + participant ID, so never test with a real participant's IDs.

## Code map

Script order matters: `i18n.js`, `lego1.js`, `students.js`, `messages.js`, then the inline script in `index.html`.

- `index.html`: scene setup, camera, block menu, XR, and HTTP helpers (`getData`, `postData`, `postDataFuncURL`).
- `lego1.js`: shared globals, API URLs, models and blocks, connect/delete/rotate/color actions, worlds (skybox), near menu, recording and rebuilding models.
- `students.js`: `Session` (group, step order, move validation, logging, part timing) and `saveUserAction`.
- `i18n.js`: all UI phrases (`UI_TEXT` with `he`, `en`, `de`), `t(key, params)`, the `?lang=` parsing (`currentLang`), and `fitFontSize`/`shrinkFactor`, which shrink only translated text that is too wide.
- `messages.js`: `Messages` (the green instruction screen and its state machine), `FbMessages` (one-line feedback with picture), `Timer`.
- `textures/`: skyboxes, and step pictures named `<model><step>.JPG` (case matters on GitHub Pages).
- `server_backup/`: copies of the AWS Lambdas this app uses, the table structures and the API mapping templates (see its README). Pushing does **not** deploy them; after a change in AWS, update the copy.

## How it works

- `Messages.screenDone()` switches on `currentScreen`; `show<Screen>()` enters a screen and `done<Screen>()` reads its input and cleans up.
- Group comes from the ID in the `Session` constructor: even is `ogenLow`, odd is `ogenHigh`. Typing `record` or `takePics` as the ID, with experiment ID `777` (`AUTHORING_EXPERIMENT_ID` in `messages.js`), enters an authoring mode. Groups A to E are from earlier experiments.
- Models: M1 car, M2 chair, M3 dog, M4 man. `modelName` is "car"; `modelTitle` is "M1". M1 and M2 are in world W1, M3 and M4 in W2.
- `Session.modelInConnectedStage` lists which model each correct step belongs to. At its halfway point (22 of 44) `endPart1` stops the build, the time/bonus screens run, and `initPart2()` continues the same list. `initExamA`/`initExamB` are from the earlier flow.
- `initPart2()` calls `reportConnect()` with no argument and relies on the `endPart1` early return. It sets `part = "examB"` afterwards, so part 2 is logged as `examB`.
- Connections match spheres by name: menu blocks are `b5`, `b3`, `b2`, `c1` and spheres are `p<offset>`. The base block of a model has `blockNum` 0. Recorded steps depend on these names.
- Colors are compared by object identity with the shared constants; always use those constants, not new `Color3` objects.
- Clicks are logged through a `reportClick` window event handled by `Session`. Connects are logged separately in `reportConnect`.

## Backend (AWS, us-east-1)

URLs are constants in `lego1.js`:

- `tableURL`: recorded model steps (`lego_recordModel`). Saving (`POST /model`) is blocked in AWS and the API has request limits: see "Protection" in `server_backup/README.md`.
- `usersURL`: action log (`lego_users`); the stored user is `dbUserId + part`. A new field needs a line in the `POST /users` mapping template too, then a stage redeploy.
- `coupleURL`: Lambda function URL for the per-participant record (group, times, bonus choice), matching `server_backup/lambdas/initUser.py`. Its table key is `ID` + `startAutoColor`, currently always `"NO"` on the client.
- `Session.dbUserId` (`<experimentId>_<userId>`, e.g. `12_831`) is the ID in both tables' keys, so participant IDs can repeat across experiments. Every write must use it; use `userId` only for client logic (group, 666/667). Older records have the plain participant ID.
- `experimentId` (typed on the first screen with the participant ID) is saved in `lego_couples` and every `lego_users` item. The Lambdas omit it when it is missing or empty, so old clients still work.

The POST helpers do not await `fetch`, so awaiting them does not mean the data was saved.

## Conventions

- Keep the plain-script style; do not add frameworks or a build step unless asked.
- UI text goes through `t()`: add a new phrase to all three languages in `UI_TEXT`. The Hebrew entries are the original texts, byte for byte (`${" "}` keeps trailing spaces); do not reword them. Logged values (`CORRECT`, `WRONG: ...`, screen and part names) are not translated.
- Save files as UTF-8 (Hebrew text) and leave the Hebrew wording, line breaks and spacing as they are unless asked: they position text on the VR screen.
- The experiment flow and logged field names affect research data. Do not change them as part of a cleanup.
