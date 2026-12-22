- [Run the published version (production)](https://nimrodh.github.io/lego_ogen/)
- Development version: not set up yet (there is no `develop` branch)

# lego_ogen

A Babylon.js WebXR experiment in which participants build LEGO-like models in VR.

## Language

The on-screen text is in Hebrew by default. Add the `lang` URL parameter to choose another language:

| Language | Link |
|---|---|
| Hebrew (default) | https://nimrodh.github.io/lego_ogen/ or `?lang=Hebrew` |
| English | https://nimrodh.github.io/lego_ogen/?lang=English |
| German | https://nimrodh.github.io/lego_ogen/?lang=German |

The value is not case-sensitive, and `he`, `en`, `de` and `Deutsch` also work. Any other value falls back to Hebrew. In English and German the bonus is shown in euros (same amounts), and a text that is too wide for its area is shown in a smaller font. The 3D button labels (`add`, `delete`, `red`, ...) stay in English in all languages. The language is not saved with the participant's data.

All UI phrases are in `i18n.js` (`UI_TEXT`), one block per language.

## Participant IDs and groups

A valid participant ID contains digits only (`0`-`9`), with no spaces, letters, minus sign or decimal point. There is no length limit. The last digit sets the group:

| Group | ID template | Pattern | Examples |
|---|---|---|---|
| `ogenLow` | Digits only, even number (last digit 0, 2, 4, 6 or 8) | `^[0-9]*[02468]$` | 100, 830 |
| `ogenHigh` | Digits only, odd number (last digit 1, 3, 5, 7 or 9) | `^[0-9]*[13579]$` | 101, 831 |

Any other entry shows an error on the green screen and the participant cannot continue, except the special entries below. IDs are not checked against a list of participants. Use each participant ID once per experiment ID: starting again with the same pair overwrites that participant's record. The same participant ID can be used under different experiment IDs.

## What each group does

Both groups build the same models, in the same order, in two parts of 22 steps. M1 (car) and M2 (chair) are in one world, M3 (dog) and M4 (man) in another. Between the parts, participants choose the time in which they think they can finish part 2. The groups differ only in the anchor ("ogen") presented for that choice:

| | `ogenLow` (even) | `ogenHigh` (odd) |
|---|---|---|
| Anchor time | 15 minutes | 5 minutes |
| Anchor bonus | 10 NIS | 50 NIS |
| How other times are described | Each minute less than 15 adds 4 NIS | Each minute more than 5 subtracts 4 NIS |
| Initially selected on the scale | 15 minutes, 10 NIS | 5 minutes, 50 NIS |

The scale is the same for both groups:

| Minutes | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Bonus (NIS) | 50 | 46 | 42 | 38 | 34 | 30 | 26 | 22 | 18 | 14 | 10 |

Participants are told that the bonus follows the time they chose, even if they finish sooner, and that there is no bonus if they finish later. The program does not stop part 2 when the chosen time passes and does not calculate the final bonus; the last screen shows the chosen time and the actual time.

## Special entries

| Entry | Use |
|---|---|
| `666` | Test run in `ogenLow`: 6 steps in total (3 per part), and instructions can be skipped |
| `667` | Test run in `ogenHigh`: same shortening as `666` |
| `record` | Record a new model (researchers only, needs a physical keyboard). Works only with experiment ID `777`. Saving writes to the live model table |
| `takePics` | Prepare step pictures (researchers only, needs a physical keyboard). Works only with experiment ID `777`. Currently not working |

Test runs also write to the live database. `record` and `takePics` are case-sensitive, and with any experiment ID other than `777` they show the same error as an invalid ID.

## Backend: AWS Lambda and DynamoDB

Everything runs in AWS region `us-east-1`. The client calls three endpoints, whose URLs are constants at the top of `lego1.js`. Each endpoint runs one Lambda function, and each function reads or writes one DynamoDB table. There is no separate test backend: test runs (`666`, `667`) and `record` use the same tables as real participants.

| Client constant | Endpoint | Lambda function | DynamoDB table | Used for |
|---|---|---|---|---|
| `usersURL` | API Gateway REST API `logorest` (`9ewp86ps3e`), stage `development`, `POST /users` | `lego_users_data` (Node.js) | `lego_users` | Action log: one item per click or connect |
| `coupleURL` | Lambda function URL (no auth, CORS) | `initUser` (Python) | `lego_couples` | One record per participant: group, part times, chosen time and bonus |
| `tableURL` | `logorest`, `GET /model` | `lego_api2db` (Node.js) | `lego_recordModel` | Load all recorded model steps when the scene starts |
| `tableURL` | `logorest`, `POST /model` | `lego_recordModel` (Node.js) | `lego_recordModel` | Save a recorded model (`record` mode only) |

The `/users` and `/model` routes use non-proxy Lambda integrations: the client sends the fields as URL query parameters (`postData`/`getData` in `index.html`), and API Gateway passes them to the function as the event. `coupleURL` gets a JSON body (`postDataFuncURL`). None of the POST helpers await `fetch`, so the client does not know whether a write succeeded.

### Tables

| Table | Partition key | Sort key | Content |
|---|---|---|---|
| `lego_users` | `user` (S) | `actionId` (S) | Action log. `user` is `<experimentId>_<participant ID>` followed by the part (for example `12_831examB`); `actionId` is a running number per session. Other attributes: `ActionType`, `ActionDetails`, `block`, `group`, `part`, `model`, `step`, `time`, `experimentId`. Written by `saveUserAction` in `students.js` |
| `lego_couples` | `ID` (S) | `startAutoColor` (S) | Participant record. `ID` is `<experimentId>_<participant ID>` (for example `12_831`). `startAutoColor` is always `"NO"` in this experiment (other values are from an earlier one). Other attributes: `group`, `experimentId`, `part1Time`, `part2Time`, `selectedTime`, `selectedBonus` |
| `lego_recordModel` | `step` (S) | `modelName` (S) | Model recipes: per block, `type`, `color`, `srcPoint`, `destBlock`, `destPoint`, `rotation`. Read once at start-up with `myStep=ALL` |

`experimentId` is typed by the participant next to the participant ID on the first screen (the experiment manager gives both). It is written only when the client sends it, so records from older clients, and from before this field existed, have no `experimentId`. The `POST /users` mapping template passes it as `experimentId`; `lego_users_data` also adds it to `lego_user_results` items when present.

The experiment ID is part of the key values because DynamoDB cannot change the key of an existing table. The client builds the combined ID in one place, `Session.dbUserId` in `students.js`. Records from before this change have only the participant ID (`831`, `831examB`).

The name `lego_couples` comes from an earlier version of the experiment, in which participants worked in pairs.

### What `initUser` does

The function URL takes a JSON body with `action`, `userId` and optionally `startAutoColor` (default `"NO"`):

- `action: "initUser"` (from `Session.initUser`) puts a new item with `ID`, `startAutoColor` and `group`. **It overwrites any existing item with the same ID**, which is why each participant ID must be used only once per experiment ID.
- Any other `action` updates the existing item, setting every other body field as an attribute. The client uses `update1Time` (`part1Time`), `update2Time` (`part2Time`) and `autoColorClick` (`selectedTime`, `selectedBonus`, sent when the participant confirms the time and bonus). The `action` value itself is not stored.

### Lambda sources in this repository

The folder `server's lambdas/` holds copies of Lambda sources. They are not deployed by pushing; changes must be made in the AWS console (or deployed separately). The deployed code may differ from these copies.

| File | Deployed function | Status |
|---|---|---|
| `init_user.py` | `initUser` | In use (`coupleURL`) |
| `lego_user_data.mjs` | `lego_users_data` | In use (`POST /users`) |
| `lego_API2DB.js` | `lego_api2db` | In use (`GET /model`) |
| `lego_recordModel.mjs` | `lego_recordModel` | In use (`POST /model`) |
| `lego_users.mjs` | `lego_users` | Not connected to any route; same purpose as `lego_users_data` |
| `lego_getCouple.py` | `lego_getCouple` | Not called by this client (`GET /couple` on `logorest`, reads `lego_couples`) |
| `lego_update_time.mjs`, `lego_send_message.*`, `lego_connect.mjs`, `lego_disconnect.py`, `lego_reConnect.py`, `lego_ping.py` | `lego_update_time`, `lego_send_message`, `logo_connect`, `lego_disconnect`, `lego_reConnect`, `lego_ping` | From the earlier pairs version, which used the WebSocket API `lego_Couples` (`8j2tm9v9f1`). Not called by this client |

The AWS account also holds tables and functions of other projects (`cs_*`, `CSTP*` and others) and older lego tables (`lego_user_results`, `modelStep`, `modelStagesTable`). This experiment does not use them.
