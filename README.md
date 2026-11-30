- [Run the published version (production)](https://nimrodh.github.io/lego_ogen/)
- Development version: not set up yet (there is no `develop` branch)

# lego_ogen

A Babylon.js WebXR experiment in which participants build LEGO-like models in VR.

## Participant IDs and groups

A valid participant ID contains digits only (`0`-`9`), with no spaces, letters, minus sign or decimal point. There is no length limit. The last digit sets the group:

| Group | ID template | Pattern | Examples |
|---|---|---|---|
| `ogenLow` | Digits only, even number (last digit 0, 2, 4, 6 or 8) | `^[0-9]*[02468]$` | 100, 830 |
| `ogenHigh` | Digits only, odd number (last digit 1, 3, 5, 7 or 9) | `^[0-9]*[13579]$` | 101, 831 |

Any other entry shows an error on the green screen and the participant cannot continue, except the special entries below. IDs are not checked against a list of participants. Use each ID once: starting the experiment with an ID that was already used overwrites that participant's record.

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
| `record` | Record a new model (researchers only, needs a physical keyboard). Saving writes to the live model table |
| `takePics` | Prepare step pictures (researchers only, needs a physical keyboard). Currently not working |

Test runs also write to the live database. `record` and `takePics` are case-sensitive.
