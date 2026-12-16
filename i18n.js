"use strict"
///contains: all the UI phrases, in Hebrew (default), English and German.
/// the language comes from the URL parameter "lang", e.g. index.html?lang=English
/// usage: t("key") or t("key", { step: 3 }) for phrases with {placeholders}
///
/// Hebrew entries are the original texts: keep their wording, line breaks and spaces
/// (${" "} keeps a space at the end of a line, where editors would trim it)
/// (they position the text on the VR screen). A new phrase needs all three languages.

const DEFAULT_LANGUAGE = "he";

///returns "he", "en" or "de". Anything unknown falls back to Hebrew.
function getLanguage() {
    const param = (new URLSearchParams(window.location.search).get("lang") || "").trim().toLowerCase();
    const aliases = {
        "hebrew": "he", "he": "he", "iw": "he", "עברית": "he",
        "english": "en", "en": "en",
        "german": "de", "deutsch": "de", "de": "de"
    };
    return aliases[param] || DEFAULT_LANGUAGE;
}

const currentLang = getLanguage();
document.documentElement.lang = currentLang;

const UI_TEXT = {
    he: {
        ///buttons
        continueButton: "המשך",
        approveOkButton: "כן, המשך",
        approveChangeButton: "לחזור לשינוי",

        ///green instruction screen (Messages)
        initialText: "במסך זה יופיעו הנחיות" + "\n" +
            "מאחוריך מספר לבנים לבניית המודל" + "\n" +
            "[אחרי שראינו את האבנים יש להקליק על כפתור [המשך" + "\n" +
            "הקלקה פרושה להצביע עם הקרן על הכפתור וללחוץ על ההדק",
        editIdText: "יש ללחוץ (להקליק) בתוך כל אחד מהשדות השחורים" + "\n" +
            "ולהזין בו את המספר שקיבלת ממנהל הניסוי" + "\n" + "" + "\n" +
            "לסיום לחצ/י המשך",
        participantIdLabel: "מספר משתתף",
        experimentIdLabel: "מספר ניסוי",
        invalidId: "המספר שהוזן שגוי. יש לנסות שוב",
        modelNameText: "שם המודל",
        selectBlockText: "ניתן לבחור את אחת מאבני הבניין שמאחוריך" + "\n" + "על ידי לחיצה (הקלקה) על אחת מן הבליטות" + "\n" + " המופיעות על גבי האבן" + "\n" + " לחיצה תצבע את הבליטה בצבע צהוב" + "\n" + "" + "\n" + "נא בחר/י את האבן הארוכה ביותר" + "\n" + " ואז לחצ/י על המשך",
        colorButtonsText: "מעל אבני הבניין, מופיע לוח עם כפתורים שונים" + "\n" + " שישמשו אותך לאורך הניסוי" + "\n" + "" + "\n" + "נא לחצ/י על כפתור" + "\n" + " לבחירת צבע אדום לאבן" + "\n" + " [red] ",
        rotateButtonsText: "" + "\n" + " לרשותך גם כפתורים לסיבוב האבן" + "\n" + "" + "\n" + "הכפתורים יפעלו על האבן שנבחרה:" + "\n" + "" + "\n" + " סובב/י את האבן למצב עומד על ידי בחירת כפתור מתאים " + "\n" + "  אבן שוכבת אופקית [ / ]" + "\n" + "אבן עומדת [ | ]" + "\n" + "אבן שוכבת אנכית [ -- ] ",
        modelScreenText: "משמאלך בסיס למודל" + "\n" + "" + "\n" +
            "בחר/י את המודל" + "\n" + " M1 " + "\n" +
            "על ידי לחיצה (הקלקה) על הבליטה שבו" + "\n" +
            " כך שהיא תיצבע בצבע צהוב" + "\n" + "" + "\n" +
            "לאחר מכן לחצ/י המשך",
        trainingScreenText: "לפני הוספת אבן למודל יש לבחור בליטה במודל" + "\n" + " ובליטה בחלק המתחבר כך שיצבעו בצבע צהוב" + "\n" + " לאחר מכן יש ללחוץ על כפתור [>>]. לאחר " + "\n" + "לחיצה על כפתור זה, האבן תוצמד למודל" + "\n" + " והנקודות שנבחרו יתלכדו" + "\n" + "" + "\n" + "להסרת האבן האחרונה שנוספה למודל " + "\n" + "יש ללחוץ על כפתור [<<].כעת " + "\n" + "חבר/י מספר אבנים למודל על פי הנחיות המנחה",
        connectText: "כעת תדרשו לבצע משימה ראשונה מתוך שתיים" + "\n" + "\n" +
            "מימינך ומשמאלך בסיסים לשני מודלים" + "\n" +
            "שני מודלים נוספים יוצגו לפניך בהמשך" + "\n" +
            "התחל לבנות את המודלים בהתאם" + "\n" +
            "להסברים שיופיעו מעל אבני הבניין. בהצלחה",
        part2_ogenHigh_1: `




סיימתם את המשימה הראשונה. כעת תדרשו לבצע משימה שנייה ואחרונה

אשר תהייה באותה רמת קושי כמו המשימה הראשונה

עליכם לסיים את המשימה בתוך 5 דקות

אם תסיימו את המשימה בתוך 5 דקות תקבלו בונוס של 50 ש"ח
`,
        part2_ogenHigh_2: `
${"        "}



אתם יכולים לנסות לסיים את המשימה תוך 5 דקות או לבחור זמן אחר
שבו לדעתכם תוכלו לסיים את המשימה
שימו לב
תוכלו לבחור זמן ארוך יותר, אך כל דקה יותר מ 5 דקות${" "}
תקטין את הבונוס ב 4 ש"ח

אם לא תסיימו בזמן שתבחרו - לא תקבלו בונוס כלל
אם תסיימו בזמן שבחרתם או לפני, תקבלו בונוס לפי הזמן שבחרתם
גם אם סיימתם מהר יותר`,
        part2_ogenLow_1: `




סיימתם את המשימה הראשונה. כעת תדרשו לבצע משימה שנייה ואחרונה

אשר תהייה באותה רמת קושי כמו המשימה הראשונה

עליכם לסיים את המשימה בתוך 15 דקות

אם תסיימו את המשימה בתוך 15 דקות תקבלו בונוס של 10 ש"ח
`,
        part2_ogenLow_2: `




אתם יכולים לנסות לסיים את המשימה תוך 15 דקות או לבחור זמן אחר
שבו לדעתכם תוכלו לסיים את המשימה
שימו לב
תוכלו להגדיל את הבונוס שלכם אם תבחרו זמן קצר מ 15 דקות${" "}
כל דקה פחות מ 15 דקות תגדיל את הבונוס ב 4 ש"ח

אם לא תסיימו בזמן שתבחרו - לא תקבלו בונוס כלל
אם תסיימו בזמן שבחרתם או לפני, תקבלו בונוס לפי הזמן שבחרתם
גם אם סיימתם מהר יותר

`,
        bonusRowLabel: 'בונוס בש"ח',
        timeRowLabel: "זמן בדקות",
        selectTimeText: `



בחרו את הזמן שבו לדעתכם תוכלו לסיים את המשימה

גובה הבונוס עבור כל זמן מופיע מעל הסקאלה
יש להצביע עם הקרן על האיקס עם הזמן והבונוס הנבחרים
איקס בצבע אדום יסמן את הזמן שבחרתם

הקלק כדי לבחור אותם ואז הקלק המשך
`,
        approveText: `
            בחרתם זמן של {time} דקות אם תסיימו בזמן תקבלו בונוס של {bonus} ש"ח
            אם לא תעמדו בזמן - לא תקבלו בונוס
            לאשור לחצו המשך${" "}
`,
        startBuilding: "התחל בבנייה",
        lastScreenText: "הזמן אותו בחרת: " + "{selectedTime}" + " דקות" + "\n" +
            "הזמן בו ביצעת את השלב: " + "{partTime}" + "\n\n" +
            "תודה רבה. הורד את המשקפיים והחזר אותן לנסיין",
        ///screens of the earlier flow (still in the code)
        startPart2Seller: "העסקה התבצעה, ירדו לך " + "\n" +
            "" + "{timeAdded}" + "" + "\n" +
            "דקות מזמן המבחן לצורך חישוב הבונוס. " + "\n" +
            "כעת ימשיכו 22 הצעדים הבאים" + "\n" +
            "לחץ המשך כדי להתחיל",
        startPart2Buyer: "העסקה התבצעה, התווספו לך " + "\n" + "{timeAdded}" + "\n" +
            "דקות לזמן המבחן לצורך חישוב הבונוס" + "\n" +
            "כעת ימשיכו 22 הצעדים הבאים" + "\n" +
            "לחץ המשך כדי להתחיל",
        startPart2NoDeal: "העסקה לא התבצעה. כעת ימשיכו 22 הצעדים הבאים" + "\n" +
            "לחץ המשך כדי להתחיל",
        examAText: "בשלב הבא יש לבנות מודל במינימום זמן" + "\n" + "מי שיסיים את הבנייה בשלב זה ובשלב" + "\n" + "הבא בזמן המהיר ביותר, יקבל בונוס" + "\n" + "נא לחצ/י המשך ואז הסתובב/י והתחל/י בבנייה",
        examBText: "הגעת לשלב האחרון בו יש לבנות שני מודלים במינימום זמן" + "\n" + "מי שיסיים את הבנייה של השלב הזה והשלב" + "\n" + " הקודם בזמן הקצר ביותר יקבל בונוס" + "\n" + "נא לחצ/י המשך ואז הסתובב/י והתחל/י בבנייה",

        ///labels in the scene
        blocksMenuLabel: "תפריט אבני בניין",

        ///one-line feedback messages (FbMessages)
        waitForConnect: "לא ניתן להקליק עד שיושלם חיבור האבן הקודמת",
        deleteWrongFirst: "יש למחוק קודם את האבן השגויה",
        finishedPart1: "סיימת את השלב הראשון. התבונן/י במסך הירוק מאחוריך להוראות",
        finishedExamA: "סיימת את שלב הרצה 1 מתוך 2. התבונן/י במסך הירוק מאחוריך להוראות",
        finishedExperiment: "סיימת את הניסוי. התבונן/י במסך הירוק מאחוריך לפרידה",
        wrongMove: "{step}" + " מהלך שגוי. הורד את האבן [<<] ונסה שוב",
        noMoreSteps: "no more steps",
        ///these step messages were in English in the original Hebrew version
        doStep1: "Please do step 1 in Model " + "{model}" + ", following the above picture",
        nextStepSameModel: "Very good. Please do next step " + "{step}" + " in this Model (" + "{model}" + ")",
        nextStepOtherModel: "Very good. Please do step " + "{step}" + " in Model " + "{model}" + " (located in other place)",
        redoStepSameModel: "Please do again step " + "{step}" + " in this Model (" + "{model}" + ")",
        redoStepOtherModel: "Please do again step " + "{step}" + " in Model (" + "{model}" + ")"
    },

    en: {
        continueButton: "Continue",
        approveOkButton: "Yes, continue",
        approveChangeButton: "Go back and change",

        initialText: "Instructions will appear on this screen" + "\n" +
            "Behind you are several blocks for building the model" + "\n" +
            "After looking at the blocks, click the [Continue] button" + "\n" +
            "Clicking means pointing the beam at the button and pressing the trigger",
        editIdText: "Click inside each of the black fields" + "\n" +
            "and enter the number you received from the experimenter" + "\n" + "\n" +
            "When done, click Continue",
        participantIdLabel: "Participant No.",
        experimentIdLabel: "Experiment No.",
        invalidId: "The number entered is wrong. Please try again",
        modelNameText: "Model name",
        selectBlockText: "You can select one of the building blocks behind you" + "\n" +
            "by clicking on one of the studs" + "\n" +
            "on top of the block" + "\n" +
            "Clicking colors the stud yellow" + "\n" + "\n" +
            "Please select the longest block" + "\n" +
            "and then click Continue",
        colorButtonsText: "Above the building blocks there is a panel with buttons" + "\n" +
            "that you will use during the experiment" + "\n" + "\n" +
            "Please click the button" + "\n" +
            "that colors the block red" + "\n" +
            " [red] ",
        rotateButtonsText: "\n" +
            "You also have buttons for rotating the block" + "\n" + "\n" +
            "The buttons act on the selected block:" + "\n" + "\n" +
            "Rotate the block to a standing position with the right button" + "\n" +
            "[ / ] block lying horizontally" + "\n" +
            "[ | ] block standing" + "\n" +
            "[ -- ] block lying vertically",
        modelScreenText: "On your left is a base for a model" + "\n" + "\n" +
            "Select the model" + "\n" + " M1 " + "\n" +
            "by clicking on its stud" + "\n" +
            "so that it turns yellow" + "\n" + "\n" +
            "Then click Continue",
        trainingScreenText: "Before adding a block to the model, select a stud on the model" + "\n" +
            "and a stud on the new block, so that both turn yellow" + "\n" +
            "Then click the [add < <] button. After" + "\n" +
            "clicking this button, the block attaches to the model" + "\n" +
            "and the selected points meet" + "\n" + "\n" +
            "To remove the last block added to the model" + "\n" +
            "click the [delete > >] button. Now" + "\n" +
            "connect a few blocks to the model as the instructor tells you",
        connectText: "Now you will do the first of two tasks" + "\n" + "\n" +
            "On your right and left are bases for two models" + "\n" +
            "Two more models will be shown to you later" + "\n" +
            "Start building the models according to" + "\n" +
            "the instructions shown above the building blocks. Good luck",
        part2_ogenHigh_1: `




You have finished the first task. Now you will do a second and last task

which has the same level of difficulty as the first task

You have to finish the task within 5 minutes

If you finish the task within 5 minutes you will get a bonus of 50 €
`,
        part2_ogenHigh_2: `




You can try to finish the task within 5 minutes or choose another time
in which you think you can finish the task
Please note
You can choose a longer time, but every minute over 5 minutes
reduces the bonus by 4 €

If you do not finish in the time you choose - you get no bonus at all
If you finish in the time you chose or earlier, you get the bonus
for the time you chose, even if you finished faster`,
        part2_ogenLow_1: `




You have finished the first task. Now you will do a second and last task

which has the same level of difficulty as the first task

You have to finish the task within 15 minutes

If you finish the task within 15 minutes you will get a bonus of 10 €
`,
        part2_ogenLow_2: `




You can try to finish the task within 15 minutes or choose another time
in which you think you can finish the task
Please note
You can increase your bonus by choosing a time shorter than 15 minutes
Every minute less than 15 minutes increases the bonus by 4 €

If you do not finish in the time you choose - you get no bonus at all
If you finish in the time you chose or earlier, you get the bonus
for the time you chose, even if you finished faster

`,
        bonusRowLabel: "Bonus in €",
        timeRowLabel: "Time (min)",
        selectTimeText: `



Choose the time in which you think you can finish the task

The bonus for each time is shown above the scale
Point the beam at the X with the time and bonus you want
A red X marks the time you chose

Click to choose them and then click Continue
`,
        approveText: `
You chose a time of {time} minutes
If you finish in time you will get a bonus of {bonus} €
If you do not finish in time - you will get no bonus
To confirm, click Yes, continue
`,
        startBuilding: "Start building",
        lastScreenText: "The time you chose: {selectedTime} minutes" + "\n" +
            "The time you took for this stage: {partTime}" + "\n\n" +
            "Thank you very much. Please take off the headset and return it to the experimenter",
        startPart2Seller: "The deal was made. " + "\n" +
            "{timeAdded}" + "\n" +
            "minutes were taken off your test time for the bonus calculation." + "\n" +
            "The next 22 steps will now continue" + "\n" +
            "Click Continue to start",
        startPart2Buyer: "The deal was made. You were given " + "\n" + "{timeAdded}" + "\n" +
            "more minutes of test time for the bonus calculation" + "\n" +
            "The next 22 steps will now continue" + "\n" +
            "Click Continue to start",
        startPart2NoDeal: "The deal was not made. The next 22 steps will now continue" + "\n" +
            "Click Continue to start",
        examAText: "In the next stage, build a model in the shortest time" + "\n" +
            "Whoever finishes building in this stage and the next" + "\n" +
            "stage in the fastest time gets a bonus" + "\n" +
            "Please click Continue, then turn around and start building",
        examBText: "This is the last stage, where you build two models in the shortest time" + "\n" +
            "Whoever finishes building in this stage and the" + "\n" +
            "previous stage in the shortest time gets a bonus" + "\n" +
            "Please click Continue, then turn around and start building",

        blocksMenuLabel: "Building blocks menu",

        waitForConnect: "You cannot click until the previous block is connected",
        deleteWrongFirst: "First delete the wrong block",
        finishedPart1: "You finished the first stage. Look at the green screen behind you for instructions",
        finishedExamA: "You finished run 1 of 2. Look at the green screen behind you for instructions",
        finishedExperiment: "You finished the experiment. Look at the green screen behind you",
        wrongMove: "Step {step}: wrong move. Remove the block [delete > >] and try again",
        noMoreSteps: "no more steps",
        doStep1: "Please do step 1 in Model {model}, following the above picture",
        nextStepSameModel: "Very good. Please do next step {step} in this Model ({model})",
        nextStepOtherModel: "Very good. Please do step {step} in Model {model} (located in other place)",
        redoStepSameModel: "Please do again step {step} in this Model ({model})",
        redoStepOtherModel: "Please do again step {step} in Model ({model})"
    },

    de: {
        continueButton: "Weiter",
        approveOkButton: "Ja, weiter",
        approveChangeButton: "Zurück zum Ändern",

        initialText: "Auf diesem Bildschirm erscheinen Anweisungen" + "\n" +
            "Hinter Ihnen liegen einige Steine für den Bau des Modells" + "\n" +
            "Nachdem Sie die Steine angesehen haben, klicken Sie auf [Weiter]" + "\n" +
            "Klicken heißt: mit dem Strahl auf die Taste zeigen und den Abzug drücken",
        editIdText: "Klicken Sie in jedes der schwarzen Felder" + "\n" +
            "und geben Sie die Nummer ein, die Sie von der Versuchsleitung erhalten haben" + "\n" + "\n" +
            "Klicken Sie danach auf Weiter",
        participantIdLabel: "Teilnehmer-Nr.",
        experimentIdLabel: "Experiment-Nr.",
        invalidId: "Die eingegebene Nummer ist falsch. Bitte erneut versuchen",
        modelNameText: "Modellname",
        selectBlockText: "Sie können einen der Bausteine hinter Ihnen auswählen," + "\n" +
            "indem Sie auf eine der Noppen klicken," + "\n" +
            "die sich auf dem Stein befinden" + "\n" +
            "Ein Klick färbt die Noppe gelb" + "\n" + "\n" +
            "Bitte wählen Sie den längsten Stein" + "\n" +
            "und klicken Sie dann auf Weiter",
        colorButtonsText: "Über den Bausteinen erscheint eine Tafel mit verschiedenen Tasten," + "\n" +
            "die Sie während des ganzen Experiments benutzen" + "\n" + "\n" +
            "Bitte klicken Sie auf die Taste," + "\n" +
            "die den Stein rot färbt" + "\n" +
            " [red] ",
        rotateButtonsText: "\n" +
            "Sie haben auch Tasten zum Drehen des Steins" + "\n" + "\n" +
            "Die Tasten wirken auf den ausgewählten Stein:" + "\n" + "\n" +
            "Drehen Sie den Stein mit der passenden Taste, so dass er steht" + "\n" +
            "[ / ] Stein liegt waagerecht" + "\n" +
            "[ | ] Stein steht" + "\n" +
            "[ -- ] Stein liegt längs",
        modelScreenText: "Links von Ihnen ist die Basis für ein Modell" + "\n" + "\n" +
            "Wählen Sie das Modell" + "\n" + " M1 " + "\n" +
            "durch einen Klick auf seine Noppe," + "\n" +
            "so dass sie gelb wird" + "\n" + "\n" +
            "Klicken Sie danach auf Weiter",
        trainingScreenText: "Bevor Sie einen Stein an das Modell setzen, wählen Sie eine Noppe am Modell" + "\n" +
            "und eine Noppe am neuen Stein, so dass beide gelb werden" + "\n" +
            "Klicken Sie dann auf die Taste [add < <]. Nach" + "\n" +
            "dem Klick wird der Stein am Modell befestigt" + "\n" +
            "und die gewählten Punkte treffen sich" + "\n" + "\n" +
            "Um den zuletzt angesetzten Stein zu entfernen," + "\n" +
            "klicken Sie auf die Taste [delete > >]. Verbinden Sie jetzt" + "\n" +
            "einige Steine mit dem Modell, wie die Versuchsleitung es Ihnen sagt",
        connectText: "Jetzt folgt die erste von zwei Aufgaben" + "\n" + "\n" +
            "Rechts und links von Ihnen sind die Basen für zwei Modelle" + "\n" +
            "Zwei weitere Modelle werden Ihnen später gezeigt" + "\n" +
            "Bauen Sie die Modelle nach den Anweisungen," + "\n" +
            "die über den Bausteinen erscheinen. Viel Erfolg",
        part2_ogenHigh_1: `




Sie haben die erste Aufgabe beendet. Jetzt folgt eine zweite und letzte Aufgabe

die genauso schwierig ist wie die erste Aufgabe

Sie müssen die Aufgabe innerhalb von 5 Minuten beenden

Wenn Sie die Aufgabe innerhalb von 5 Minuten beenden, erhalten Sie einen Bonus von 50 €
`,
        part2_ogenHigh_2: `




Sie können versuchen, die Aufgabe in 5 Minuten zu beenden, oder eine andere Zeit wählen,
in der Sie die Aufgabe Ihrer Meinung nach beenden können
Bitte beachten Sie
Sie können eine längere Zeit wählen, aber jede Minute über 5 Minuten
verringert den Bonus um 4 €

Wenn Sie in der gewählten Zeit nicht fertig werden, erhalten Sie keinen Bonus
Wenn Sie in der gewählten Zeit oder früher fertig werden, erhalten Sie den Bonus
für die gewählte Zeit, auch wenn Sie schneller waren`,
        part2_ogenLow_1: `




Sie haben die erste Aufgabe beendet. Jetzt folgt eine zweite und letzte Aufgabe

die genauso schwierig ist wie die erste Aufgabe

Sie müssen die Aufgabe innerhalb von 15 Minuten beenden

Wenn Sie die Aufgabe innerhalb von 15 Minuten beenden, erhalten Sie einen Bonus von 10 €
`,
        part2_ogenLow_2: `




Sie können versuchen, die Aufgabe in 15 Minuten zu beenden, oder eine andere Zeit wählen,
in der Sie die Aufgabe Ihrer Meinung nach beenden können
Bitte beachten Sie
Sie können Ihren Bonus erhöhen, wenn Sie eine kürzere Zeit als 15 Minuten wählen
Jede Minute unter 15 Minuten erhöht den Bonus um 4 €

Wenn Sie in der gewählten Zeit nicht fertig werden, erhalten Sie keinen Bonus
Wenn Sie in der gewählten Zeit oder früher fertig werden, erhalten Sie den Bonus
für die gewählte Zeit, auch wenn Sie schneller waren

`,
        bonusRowLabel: "Bonus in €",
        timeRowLabel: "Zeit (Min.)",
        selectTimeText: `



Wählen Sie die Zeit, in der Sie die Aufgabe Ihrer Meinung nach beenden können

Der Bonus für jede Zeit steht über der Skala
Zeigen Sie mit dem Strahl auf das X mit der gewünschten Zeit und dem Bonus
Ein rotes X markiert die von Ihnen gewählte Zeit

Klicken Sie, um sie zu wählen, und klicken Sie dann auf Weiter
`,
        approveText: `
Sie haben {time} Minuten gewählt
Wenn Sie rechtzeitig fertig werden, erhalten Sie einen Bonus von {bonus} €
Wenn Sie nicht rechtzeitig fertig werden, erhalten Sie keinen Bonus
Zum Bestätigen klicken Sie auf Ja, weiter
`,
        startBuilding: "Beginnen Sie mit dem Bauen",
        lastScreenText: "Ihre gewählte Zeit: {selectedTime} Minuten" + "\n" +
            "Ihre Zeit für diese Phase: {partTime}" + "\n\n" +
            "Vielen Dank. Bitte nehmen Sie die Brille ab und geben Sie sie der Versuchsleitung zurück",
        startPart2Seller: "Der Handel wurde abgeschlossen. " + "\n" +
            "{timeAdded}" + "\n" +
            "Minuten wurden für die Bonusberechnung von Ihrer Testzeit abgezogen." + "\n" +
            "Jetzt folgen die nächsten 22 Schritte" + "\n" +
            "Klicken Sie auf Weiter, um zu beginnen",
        startPart2Buyer: "Der Handel wurde abgeschlossen. Sie erhalten " + "\n" + "{timeAdded}" + "\n" +
            "zusätzliche Minuten Testzeit für die Bonusberechnung" + "\n" +
            "Jetzt folgen die nächsten 22 Schritte" + "\n" +
            "Klicken Sie auf Weiter, um zu beginnen",
        startPart2NoDeal: "Der Handel wurde nicht abgeschlossen. Jetzt folgen die nächsten 22 Schritte" + "\n" +
            "Klicken Sie auf Weiter, um zu beginnen",
        examAText: "In der nächsten Phase bauen Sie ein Modell in möglichst kurzer Zeit" + "\n" +
            "Wer den Bau in dieser und der nächsten Phase" + "\n" +
            "am schnellsten beendet, erhält einen Bonus" + "\n" +
            "Bitte klicken Sie auf Weiter, drehen Sie sich um und beginnen Sie zu bauen",
        examBText: "Dies ist die letzte Phase: Bauen Sie zwei Modelle in möglichst kurzer Zeit" + "\n" +
            "Wer den Bau in dieser und der vorherigen" + "\n" +
            "Phase am schnellsten beendet, erhält einen Bonus" + "\n" +
            "Bitte klicken Sie auf Weiter, drehen Sie sich um und beginnen Sie zu bauen",

        blocksMenuLabel: "Menü der Bausteine",

        waitForConnect: "Klicken ist erst möglich, wenn der vorherige Stein verbunden ist",
        deleteWrongFirst: "Bitte zuerst den falschen Stein löschen",
        finishedPart1: "Sie haben die erste Phase beendet. Anweisungen auf dem grünen Bildschirm hinter Ihnen",
        finishedExamA: "Sie haben Lauf 1 von 2 beendet. Anweisungen auf dem grünen Bildschirm hinter Ihnen",
        finishedExperiment: "Sie haben das Experiment beendet. Schauen Sie auf den grünen Bildschirm hinter Ihnen",
        wrongMove: "Schritt {step}: falscher Zug. Entfernen Sie den Stein [delete > >] und versuchen Sie es erneut",
        noMoreSteps: "keine weiteren Schritte",
        doStep1: "Bitte führen Sie Schritt 1 im Modell {model} nach dem Bild oben aus",
        nextStepSameModel: "Sehr gut. Bitte führen Sie den nächsten Schritt {step} in diesem Modell ({model}) aus",
        nextStepOtherModel: "Sehr gut. Bitte führen Sie Schritt {step} im Modell {model} aus (an einem anderen Ort)",
        redoStepSameModel: "Bitte wiederholen Sie Schritt {step} in diesem Modell ({model})",
        redoStepOtherModel: "Bitte wiederholen Sie Schritt {step} im Modell ({model})"
    }
};

///the phrase in the current language (Hebrew if missing), with {placeholders} replaced from params
function t(key, params = {}) {
    let text = UI_TEXT[currentLang][key];
    if (text === undefined) {
        text = UI_TEXT[DEFAULT_LANGUAGE][key];
    }
    if (text === undefined) {
        console.warn("missing UI text: " + key);
        return key;
    }
    return text.replace(/\{(\w+)\}/g, (match, name) => (name in params ? String(params[name]) : match));
}

///width in pixels of the widest line of text, for a canvas font such as "bold 24px Arial"
const measureCanvas = document.createElement("canvas").getContext("2d");
function measureTextWidth(text, font) {
    measureCanvas.font = font;
    return Math.max(...String(text).split("\n").map(line => measureCanvas.measureText(line).width));
}

/// Hebrew keeps its original sizes; only the translations are shrunk when they are too long.

///font size that lets the widest line fit in maxWidth pixels (never below minSize)
function fitFontSize(text, baseSize, maxWidth, minSize = 14) {
    if (currentLang === DEFAULT_LANGUAGE) {
        return baseSize;
    }
    let size = baseSize;
    while (size > minSize && measureTextWidth(text, size + "px Arial") > maxWidth) {
        size--;
    }
    return size;
}

///factor (up to 1) to scale down something drawn width pixels wide so it is at most maxWidth
function shrinkFactor(width, maxWidth) {
    if (currentLang === DEFAULT_LANGUAGE || width <= maxWidth) {
        return 1;
    }
    return maxWidth / width;
}
