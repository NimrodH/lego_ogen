"use strict"
///contains:
/// class Messages (squre with controls behind) 
/// class FbMessages (one line of text in front)
/// class Timer 
var currentFbMessage = null;

class Messages {

    plane = BABYLON.Mesh.CreatePlane("plane", 10);
    advancedTexture = BABYLON.GUI.AdvancedDynamicTexture.CreateForMesh(this.plane);
    currentScreen = "init";
    nextButton;///also sent as parameter in new session and called from there
    constructor(messageType = null) {
        this.messageType = messageType;
        this.plane.position.z = -25;
        this.plane.position.y = 2.7;//////2
        this.plane.position.x = 0;
        this.plane.billboardMode = BABYLON.Mesh.BILLBOARDMODE_Y;///without iא its mirror

        this.textField = new BABYLON.GUI.TextBlock("upperText");

        this.advancedTexture.background = 'green'


        this.nextButton = BABYLON.GUI.Button.CreateSimpleButton("but1", "המשך");
        this.nextButton.width = 0.5;
        this.nextButton.height = 0.4;
        this.nextButton.color = "white";
        this.nextButton.fontSize = 50;
        this.nextButton.background = "green";
        this.nextButton.onPointerUpObservable.add(this.screenDone.bind(this));
        this.nextButton.top = "120px";//90
        this.nextButton.left = "10px";
        this.nextButton.height = "70px";
        this.advancedTexture.addControl(this.nextButton);

        this.timeGrid = this.addColumnChoiceGrid(0);
        this.timeGrid.isVisible = false;

        this.addApproveButtons();

        this.text_part2_ogenHigh_1 = `




סיימתם את המשימה הראשונה. כעת תדרשו לבצע משימה שנייה ואחרונה

אשר תהייה באותה רמת קושי כמו המשימה הראשונה

עליכם לסיים את המשימה בתוך 5 דקות

אם תסיימו את המשימה בתוך 5 דקות תקבלו בונוס של 50 ש"ח
`
        this.text_part2_ogenHigh_2 = `
        



אתם יכולים לנסות לסיים את המשימה תוך 5 דקות או לבחור זמן אחר
שבו לדעתכם תוכלו לסיים את המשימה
שימו לב
תוכלו לבחור זמן ארוך יותר, אך כל דקה יותר מ 5 דקות 
תקטין את הבונוס ב 4 ש"ח

אם לא תסיימו בזמן שתבחרו - לא תקבלו בונוס כלל
אם תסיימו בזמן שבחרתם או לפני, תקבלו בונוס לפי הזמן שבחרתם
גם אם סיימתם מהר יותר`

        this.text_part2_ogenLow_1 = `




סיימתם את המשימה הראשונה. כעת תדרשו לבצע משימה שנייה ואחרונה

אשר תהייה באותה רמת קושי כמו המשימה הראשונה

עליכם לסיים את המשימה בתוך 15 דקות

אם תסיימו את המשימה בתוך 15 דקות תקבלו בונוס של 10 ש"ח
`

        this.text_part2_ogenLow_2 = `




אתם יכולים לנסות לסיים את המשימה תוך 15 דקות או לבחור זמן אחר
שבו לדעתכם תוכלו לסיים את המשימה
שימו לב
תוכלו להגדיל את הבונוס שלכם אם תבחרו זמן קצר מ 15 דקות 
כל דקה פחות מ 15 דקות תגדיל את הבונוס ב 4 ש"ח

אם לא תסיימו בזמן שתבחרו - לא תקבלו בונוס כלל
אם תסיימו בזמן שבחרתם או לפני, תקבלו בונוס לפי הזמן שבחרתם
גם אם סיימתם מהר יותר

`


        const initialText = "במסך זה יופיעו הנחיות" + "\n" +
            "מאחוריך מספר לבנים לבניית המודל" + "\n" +
            "[אחרי שראינו את האבנים יש להקליק על כפתור [המשך" + "\n" +
            "הקלקה פרושה להצביע עם הקרן על הכפתור וללחוץ על ההדק";

        let text1 = this.textField;
        text1.text = initialText;//"Hello world";
        text1.color = "white"//"red";
        text1.fontSize = 34;
        text1.top = "-300px";
        text1.height = "660px"
        this.advancedTexture.addControl(text1);
        ///listen to this event and set the nextButton state
        addEventListener("reportClick", this.handleReportClick.bind(this))
        //this.advancedTexture.focusedControl = inputTextArea;///create bug
        //plane.isVisible = true;
        //plane.dispose();
    }

    showApproveButtons() {
        this.hideNextButton();
        this.approveOKButton.isVisible = true;
        this.manualColorButton.isVisible = true;
    }

    hideApproveButtons() {
        this.approveOKButton.isVisible = false;
        this.manualColorButton.isVisible = false;
    }

    hideNextButton() {
        this.nextButton.isVisible = false;
    }

    showNextButton() {
        this.nextButton.isVisible = true;
    }
    addColumnChoiceGrid(initialGreenColumn = 0) {

        const topLabels = ["50", "46", "42", "38", "34", "30", "26", "22", "18", "14", "10"];
        const bottomLabels = ["5", "6", "7", "8", "9", "10", "11", "12", "13", "14", "15"];

        const columns = topLabels.length;
        const rows = 3;

        this.initialGreenColumn = initialGreenColumn;
        this.selectedColumn = initialGreenColumn;
        this.clickedColumn = initialGreenColumn;

        const grid = new BABYLON.GUI.Grid();

        grid.width = "950px";
        grid.height = "120px";
        grid.top = "500px";

        grid.horizontalAlignment = BABYLON.GUI.Control.HORIZONTAL_ALIGNMENT_CENTER;
        grid.verticalAlignment = BABYLON.GUI.Control.VERTICAL_ALIGNMENT_TOP;

        // Left title column
        grid.addColumnDefinition(1.8);

        // Data columns
        for (let c = 0; c < columns; c++) {
            grid.addColumnDefinition(1);
        }

        for (let r = 0; r < rows; r++) {
            grid.addRowDefinition(1 / rows);
        }

        this.columnChoiceCells = [];

        // ------------------------------------------------
        // Left labels
        // ------------------------------------------------

        const leftTop = new BABYLON.GUI.TextBlock();
        leftTop.text = 'בונוס בש"ח';
        leftTop.color = "black";
        leftTop.fontSize = 22;
        grid.addControl(leftTop, 0, 0);

        const leftBottom = new BABYLON.GUI.TextBlock();
        leftBottom.text = "זמן בדקות";
        leftBottom.color = "black";
        leftBottom.fontSize = 22;
        grid.addControl(leftBottom, 2, 0);

        // ------------------------------------------------
        // Utility functions
        // ------------------------------------------------

        grid.getColumnData = (colNum) => {

            if (colNum < 0 || colNum >= columns) {
                return null;
            }

            return {
                column: colNum,
                bonus: Number(topLabels[colNum]),
                time: Number(bottomLabels[colNum])
            };
        };

        const setColumnColor = (columnIndex, color) => {

            // only second line changes color
            this.columnChoiceCells[1][columnIndex].background = color;
        };

        const resetColumnColors = () => {

            for (let c = 0; c < columns; c++) {

                let color = "white";

                if (c === this.selectedColumn) {
                    color = "red";
                }
                else if (c === this.initialGreenColumn) {
                    color = "green";
                }

                setColumnColor(c, color);
            }
        };

        // ------------------------------------------------
        // Create cells
        // ------------------------------------------------

        for (let r = 0; r < rows; r++) {

            this.columnChoiceCells[r] = [];

            for (let c = 0; c < columns; c++) {

                const rect = new BABYLON.GUI.Rectangle();

                rect.thickness = 1;
                rect.color = "black";
                rect.background =
                    (r === 1 && c === this.initialGreenColumn)
                        ? "green"
                        : "white";

                rect.hoverCursor = "pointer";

                const text = new BABYLON.GUI.TextBlock();

                if (r === 0) {
                    text.text = topLabels[c];
                }
                else if (r === 1) {
                    text.text = "X";
                }
                else {
                    text.text = bottomLabels[c];
                }

                text.color = "black";
                text.fontSize = 24;

                rect.addControl(text);

                // -----------------------------------------
                // Events
                // -----------------------------------------

                rect.onPointerEnterObservable.add(() => {

                    if (this.selectedColumn !== c) {
                        setColumnColor(c, "yellow");
                    }
                });

                rect.onPointerOutObservable.add(() => {

                    resetColumnColors();
                });

                rect.onPointerClickObservable.add(() => {

                    this.selectedColumn = c;
                    this.clickedColumn = c;

                    resetColumnColors();

                    console.log("Clicked column:", c);
                });

                this.columnChoiceCells[r][c] = rect;

                // +1 בגלל עמודת הכותרת השמאלית
                grid.addControl(rect, r, c + 1);
            }
        }

        grid.setSelectedColumn = (colNum) => {
            console.log("setSelectedColumn: " + colNum + ", columns: " + columns);
            if (colNum < 0 || colNum >= columns) {
                return;
            }

            this.selectedColumn = colNum;
            this.clickedColumn = colNum;
            this.initialGreenColumn = colNum;

            resetColumnColors();
        };
        this.advancedTexture.addControl(grid);

        return grid;
    }

    addApproveButtons() {
        // Create and hide color choice buttons

        this.approveOKButton = BABYLON.GUI.Button.CreateSimpleButton(
            "autoColorBtn",
            "כן, המשך"
        );
        this.approveOKButton.width = 0.8;
        this.approveOKButton.height = "70px";
        this.approveOKButton.color = "white";
        this.approveOKButton.fontSize = 44;
        this.approveOKButton.background = "green";
        this.approveOKButton.top = "120px";
        this.approveOKButton.left = "10px";
        this.approveOKButton.onPointerUpObservable.add(this.handleApproveOK.bind(this));
        this.advancedTexture.addControl(this.approveOKButton);

        this.manualColorButton = BABYLON.GUI.Button.CreateSimpleButton(
            "manualColorBtn",
            "לחזור לשינוי"
        );
        this.manualColorButton.width = 0.8;
        this.manualColorButton.height = "70px";
        this.manualColorButton.color = "white";
        this.manualColorButton.fontSize = 44;
        this.manualColorButton.background = "green";
        this.manualColorButton.top = "210px";
        this.manualColorButton.left = "10px";
        this.manualColorButton.onPointerUpObservable.add(this.handleApproveChange.bind(this));
        this.advancedTexture.addControl(this.manualColorButton);

        this.approveOKButton.isVisible = false;
        this.manualColorButton.isVisible = false;
    }

    handleReportClick(e) {
        if (currentSession && currentSession.part == "learning") {
            if (currentSession) {
                console.log(this.currentScreen)
            }

            if (e.detail.action == "point" && e.detail.details == "on-menu" && e.detail.newElement.name == 'b5' && this.currentScreen == "selectBlock") {
                this.nextButton.isEnabled = true;
            }
            if (e.detail.action == "color" && e.detail.details == "red" && this.currentScreen == "colorButtons") { //&& e.detail.details == "red"
                this.nextButton.isEnabled = true;
            }
            if (e.detail.action == "flip" && e.detail.details == "Y" && this.currentScreen == "rotateButtons") {
                this.nextButton.isEnabled = true;
            }
            if (e.detail.action == "point" && e.detail.details == "on-model" && this.currentScreen == "modelScreen" && e.detail.newElement.metadata.modelTitle == "M1") {
                this.nextButton.isEnabled = true;
            }
            if (e.detail.action == "connect") {
                this.nextButton.isEnabled = true;
            }


        }
    }
    ///switch screens by currentScreen. convention:
    /// use function show<CurrentScreen> to show the new screen
    /// use function done<CurrentScreen> if the screen need dispose objects or implemnt user data
    screenDone() {
        switch (this.currentScreen) {
            case "init":
                //this.showPic();/////
                this.showEditID();
                break;
            case "editID":
                let typedId = this.advancedTexture.getControlByName("id").text;
                let typedExperimentId = this.advancedTexture.getControlByName("experimentId").text;
                if (!this.isValidID(typedId) || !this.isValidExperimentID(typedId, typedExperimentId)) {
                    this.showInvalidID();///stay on this screen so the user can fix the ID
                    break;
                }
                let id = this.doneEditID();
                if (id == "record") {
                    this.showModel2record();
                } else {
                    if (id == "takePics") {
                        this.showModel2takePics();
                        //currentSession.initSession();
                    } else {
                        this.showEditGroup();
                    }
                }
                break;
            case "model2record":
                this.doneModel2record();
                break;
            case "model2takePics":
                this.doneModel2takePics();
                break;
            case "editGroup":
                let group = this.doneEditGroup();
                this.showSelectBlock()
                break;
            case "selectBlock":
                this.showColorButtons();
                break;
            case "colorButtons":
                this.showRotateButtons();
                break;
            //this.showConnect();
            case "rotateButtons":
                //////currentSession.initSession();
                currentModel = createModel("car", "M1", 5, 0, -5);//////
                this.showModelScreen();
                break;
            case "modelScreen":
                //this.showGroupIstructions();
                this.showTrainingScreen();
                break;
            case "trainingScreen":
                //this.showGroupIstructions();
                disposeModels();
                currentSession.initSession();
                this.showConnect();
                this.currentScreen = "end";
                break;
            case "part2_1":
                this.showPart2_2()
                break;
            case "part2_2": ///screen to select the time user thinks he can finish the task. after clicking next, we will send the answer to database and go to startPart2 to approve 
                //currentSession.initPart2();//////////////
                if (currentSession.group == "ogenHigh") {///קונה
                    this.timeGrid.setSelectedColumn(0);
                } else {///מוכר
                    this.timeGrid.setSelectedColumn(10);
                }
                let buyTime = this.showSelectTime();///donePart2 will send user answer to database but 
                ///we don't know yet the answer (session will triger it later) so we dont call any screen
                ////was currentSession.initExamA();
                //////////////////this.nextButton.isEnabled = true;///false;  true: we want to allow retry 
                //this.hideNextButton();
                break;
            case "part2_3": ///screen to select the time user thinks he can finish the task. after clicking next, we will send the answer to database and go to startPart2 to approve 

                console.log("in startPart2. we need to approve, allow to go back or to start part 2");
                console.log("selected column: " + this.selectedColumn);
                console.log("bonus: " + this.timeGrid.getColumnData(this.selectedColumn).bonus);
                let bonus = this.timeGrid.getColumnData(this.selectedColumn).bonus;
                let time = this.timeGrid.getColumnData(this.selectedColumn).time;
                this.showApprove(bonus, time);
                //currentSession.initPart2();//////////////
                ///donePart2 will send user answer to database but 
                ///we don't know yet the answer (session will triger it later) so we dont call any screen
                ////was currentSession.initExamA();
                //////////////////this.nextButton.isEnabled = true;///false;  true: we want to allow retry 
                //this.hideNextButton();
                break;
            case "startPart2":///ask to approve. allow to go back or to start part 2
                //currentSession.initPart2();

                this.nextButton.isEnabled = false;
                break;
            case "examA":
                //this.showConnect();
                currentSession.initExamA();
                this.nextButton.isEnabled = false;
                break;
            case "examB":
                //this.showConnect();
                currentSession.initExamB();
                this.nextButton.isEnabled = false;
                break;
            default:
                console.log("default: " + this.currentScreen);
                break;
        }
    }

    showPic() {
        console.log("in showPic");
        this.textField.text = "foo";
        let image = new BABYLON.GUI.Image("but");
        image.source = "textures/pink_py.png";
        ////image.heightInPixels = 1000;
        //image.widthInPixels = 1000; 
        //image.top = "20px";   
        this.advancedTexture.addControl(image);
        console.log("image.top: " + image.top)
    }

    showEditID() {
        this.currentScreen = "editID";
        this.textField.text = "יש ללחוץ (להקליק) בתוך כל אחד מהשדות השחורים" + "\n" +
            "ולהזין בו את המספר שקיבלת ממנהל הניסוי" + "\n" + "" + "\n" +
            "לסיום לחצ/י המשך"

        this.nextButton.isEnabled = false;

        ///participant ID on the right (read first in Hebrew), experiment ID on the left
        let inputTextArea = this.addIdInput("id", "מספר משתתף", "150px");
        let experimentInput = this.addIdInput("experimentId", "מספר ניסוי", "-150px");

        const keyboard = new BABYLON.GUI.VirtualKeyboard("vkb");
        keyboard.addKeysRow(["1", "2", "3", "4", "5", "6", "7", "8", "9", "0", "\u2190"]);
        keyboard.connect(inputTextArea);
        keyboard.connect(experimentInput);
        keyboard.top = "-10px";
        keyboard.scaleY = 2;
        keyboard.scaleX = 2;
        //keyboard.left = "10px";
        this.advancedTexture.addControl(keyboard);
    }

    ///one number field of the editID screen, with its title above it
    addIdInput(name, title, left) {
        let label = new BABYLON.GUI.TextBlock(name + "Label", title);
        label.color = "white";
        label.fontSize = 30;
        label.top = "-180px";
        label.left = left;
        label.height = "40px";
        label.width = "240px";
        this.advancedTexture.addControl(label);

        let input = new BABYLON.GUI.InputText(name, "");
        input.color = "white";
        input.fontSize = 48;
        input.top = "-120px";
        input.left = left;
        input.height = "70px";
        input.width = "200px";
        input.onTextChangedObservable.add(() => {
            this.nextButton.isEnabled = true;
            this.hideInvalidID();
        });
        this.advancedTexture.addControl(input);
        return input;
    }

    ///digits only, or one of the authoring modes (without session)
    isValidID(theId) {
        return /^[0-9]+$/.test(theId) || theId == "record" || theId == "takePics";
    }

    ///the experiment ID is required (digits only) for a participant, not for the authoring modes
    isValidExperimentID(theId, experimentId) {
        return theId == "record" || theId == "takePics" || /^[0-9]+$/.test(experimentId);
    }

    ///do not tell the user what a valid ID is
    showInvalidID() {
        this.hideInvalidID();
        let invalidText = new BABYLON.GUI.TextBlock("invalidID", "המספר שהוזן שגוי. יש לנסות שוב");
        invalidText.color = "yellow";
        invalidText.fontSize = 40;
        invalidText.top = "220px";
        invalidText.height = "70px";
        this.advancedTexture.addControl(invalidText);
    }

    hideInvalidID() {
        let invalidText = this.advancedTexture.getControlByName("invalidID");
        if (invalidText) {
            this.advancedTexture.removeControl(invalidText);
            invalidText.dispose();
        }
    }

    doneEditID() {
        this.hideInvalidID();
        let idInputfield = this.advancedTexture.getControlByName("id");
        let theId = idInputfield.text;
        //console.log("theId: " + theId);
        this.advancedTexture.removeControl(idInputfield);
        idInputfield.dispose();
        let experimentInput = this.advancedTexture.getControlByName("experimentId");
        let experimentId = experimentInput.text;
        this.advancedTexture.removeControl(experimentInput);
        experimentInput.dispose();
        for (let labelName of ["idLabel", "experimentIdLabel"]) {
            let label = this.advancedTexture.getControlByName(labelName);
            this.advancedTexture.removeControl(label);
            label.dispose();
        }
        let idKeyboard = this.advancedTexture.getControlByName("vkb");
        this.advancedTexture.removeControl(idKeyboard);
        idKeyboard.dispose();
        if (theId == "record") {
            ///no session. will continue in showModel2record when we will return "record"
        }
        else {
            currentSession = new Session(theId, experimentId);
        }
        return theId;
    }
    /////RECORD MODE without session
    showModel2record() {
        this.currentScreen = "model2record";
        near = createNearMenu("record");
        /////near.isVisible = true;

        this.textField.text = "שם המודל"

        let inputTextArea = new BABYLON.GUI.InputText('id', "");
        inputTextArea.height = "40px";
        inputTextArea.color = "white";
        inputTextArea.fontSize = 48;
        inputTextArea.top = "-120px";
        inputTextArea.height = "70px";
        inputTextArea.width = "200px";
        this.advancedTexture.addControl(inputTextArea);

        const keyboard = new BABYLON.GUI.VirtualKeyboard("vkb");
        keyboard.addKeysRow(["man", "car", "dog", "chair", "\u2190"]);
        keyboard.connect(inputTextArea);
        keyboard.top = "-10px";
        keyboard.scaleY = 2;
        keyboard.scaleX = 2;
        //keyboard.left = "10px";
        this.advancedTexture.addControl(keyboard);

    }

    doneModel2record() {
        this.currentScreen = "end";
        let idInputfield = this.advancedTexture.getControlByName("id");
        let theId = idInputfield.text;
        currentModel = createModel(theId, "for record", -5, 0, -5);
        this.advancedTexture.removeControl(idInputfield);
        idInputfield.dispose();
        let idKeyboard = this.advancedTexture.getControlByName("vkb");
        this.advancedTexture.removeControl(idKeyboard);
        idKeyboard.dispose();
        return theId;
    }
    /////END RECORD MODE without session

    showModel2takePics() {
        this.currentScreen = "model2takePics";
        near = createNearMenu("takePics");///for now create regular no record menu
        /////near.isVisible = true;

        this.textField.text = "שם המודל"

        let inputTextArea = new BABYLON.GUI.InputText('id', "");
        inputTextArea.height = "40px";
        inputTextArea.color = "white";
        inputTextArea.fontSize = 48;
        inputTextArea.top = "-120px";
        inputTextArea.height = "70px";
        inputTextArea.width = "200px";
        this.advancedTexture.addControl(inputTextArea);

        const keyboard = new BABYLON.GUI.VirtualKeyboard("vkb");
        keyboard.addKeysRow(["man", "car", "dog", "chair", "\u2190"]);
        keyboard.connect(inputTextArea);
        keyboard.top = "-10px";
        keyboard.scaleY = 2;
        keyboard.scaleX = 2;
        //keyboard.left = "10px";
        this.advancedTexture.addControl(keyboard);

    }

    doneModel2takePics() {
        this.currentScreen = "end";
        let idInputfield = this.advancedTexture.getControlByName("id");
        let theId = idInputfield.text;

        currentModel = createModel(theId, " ", -5, 0, 0);//-3
        rebuild4pics();
        currentModel.metadata.labelObj.hide();
        this.advancedTexture.removeControl(idInputfield);
        idInputfield.dispose();
        let idKeyboard = this.advancedTexture.getControlByName("vkb");
        this.advancedTexture.removeControl(idKeyboard);
        idKeyboard.dispose();
        return theId;
    }
    /////END TAKEPICS MODE without session
    showEditGroup() {

        //we set group by odd or even id number 
        //currentSession.group = "B";
        this.showSelectBlock()
    }
    /*
        doneEditGroup() {
            let idInputfield = this.advancedTexture.getControlByName("group");
            let theGroup = idInputfield.text;
            currentSession.group = theGroup;
            this.clearEditGroupScreen()
            return theGroup;
        }
    
        clearEditGroupScreen() {
            this.textField.text = "ממתין מחדש לבן הזוג";///needed for return with 9
            let idInputfield = this.advancedTexture.getControlByName("group");
            this.advancedTexture.removeControl(idInputfield);
            idInputfield.dispose();
            let idKeyboard = this.advancedTexture.getControlByName("vkb");
            this.advancedTexture.removeControl(idKeyboard);
            idKeyboard.dispose();
        }
    */
    showSelectBlock() {
        this.currentScreen = "selectBlock";
        this.textField.text = "ניתן לבחור את אחת מאבני הבניין שמאחוריך" + "\n" + "על ידי לחיצה (הקלקה) על אחת מן הבליטות" + "\n" + " המופיעות על גבי האבן" + "\n" + " לחיצה תצבע את הבליטה בצבע צהוב" + "\n" + "" + "\n" + "נא בחר/י את האבן הארוכה ביותר" + "\n" + " ואז לחצ/י על המשך"
        if (enforceTraining) {
            this.nextButton.isEnabled = false;//////to allow only after clicking
        }

    }

    showColorButtons() {
        this.currentScreen = "colorButtons";
        near = createNearMenu("no record"); //was ////N1/5 for screenshots
        //near = {}; ////N1/5 (=without comment)
        /////near.isVisible = true;
        //    this.textField.text = "מעל האבנים מופיע עכשיו מאחוריך פאנל כחול עם כפתורים" + "\n" + " ניתן לגרור אותו לכל מקום במסך" + "\n" + "" + "\n" + "הכפתורים יפעלו על האבן שנבחרה:" + "\n" + "" + "\n" + " [ red ] כפתורים לבחירת צבע לדוגמא " + "\n" + "  אבן שוכבת אופקית [ / ]" + "\n" + "אבן עומדת [ | ]" + "\n" + "אבן שוכבת אנכית [ -- ] "
        this.textField.text = "מעל אבני הבניין, מופיע לוח עם כפתורים שונים" + "\n" + " שישמשו אותך לאורך הניסוי" + "\n" + "" + "\n" + "נא לחצ/י על כפתור" + "\n" + " לבחירת צבע אדום לאבן" + "\n" + " [red] "
        if (enforceTraining) {
            this.nextButton.isEnabled = false;
        }
    }

    showRotateButtons() {
        this.currentScreen = "rotateButtons";
        this.textField.text = "" + "\n" + " לרשותך גם כפתורים לסיבוב האבן" + "\n" + "" + "\n" + "הכפתורים יפעלו על האבן שנבחרה:" + "\n" + "" + "\n" + " סובב/י את האבן למצב עומד על ידי בחירת כפתור מתאים " + "\n" + "  אבן שוכבת אופקית [ / ]" + "\n" + "אבן עומדת [ | ]" + "\n" + "אבן שוכבת אנכית [ -- ] "
        //    this.textField.text = "מעל האבנים מופיע עכשיו מאחוריך פאנל כחול עם כפתורים" + "\n" + " ניתן לגרור אותו לכל מקום במסך" + "\n" + "" + "\n" + "הכפתורים יפעלו על האבן שנבחרה:" + "\n" + "" + "\n" + " [ red ] כפתורים לבחירת צבע לדוגמא " + "\n" + "  אבן שוכבת אופקית [ / ]" + "\n" + "אבן עומדת [ | ]" + "\n" + "אבן שוכבת אנכית [ -- ] "
        if (enforceTraining) {
            this.nextButton.isEnabled = false;
        }
    }

    showModelScreen() {
        this.currentScreen = "modelScreen";
        if (enforceTraining) {
            this.nextButton.isEnabled = false;
        }
        /////
        this.textField.text = "משמאלך בסיס למודל" + "\n" + "" + "\n" +
            "בחר/י את המודל" + "\n" + " M1 " + "\n" +
            "על ידי לחיצה (הקלקה) על הבליטה שבו" + "\n" +
            " כך שהיא תיצבע בצבע צהוב" + "\n" + "" + "\n" +
            "לאחר מכן לחצ/י המשך";
        /*
        switch (currentSession.group) {
            case "A":
                this.textField.text = "מאחורי אבני הבניין ישנם שני בסיסים נוספים." + "\n"
                 + "נא בחר/י את המודל" + "\n" +
                 " M1" + "\n" +
                " על ידי לחיצה על הבליטה והפיכתה לצבע צהוב" + "\n" +
                 "לאחר מכן לחצ/י המשך";
                break;
            case "B":
                this.textField.text = "מימינך ומשמאלך בסיסים לשני מודלים" + "\n" + "שני מודלים נוספים יוצגו לפניך בהמשך" + "\n" + "בחר/י את המודל" + "\n" + "M1" + "\n" + "על ידי לחיצה (הקלקה) על הבליטה שבו" + "\n" + " כך שהיא תיצבע בצבע צהוב" + "\n" + "לאחר מכן לחצ/י המשך";
                break;
            case "C":
                this.textField.text = "משמאלך בסיס למודל" + "\n" + "שלושה מודלים נוספים יוצגו לפניך בהמשך" + "\n" + "" + "\n" + "בחר/י את המודל" + "\n" + " M1 " + "\n" + "על ידי לחיצה (הקלקה) על הבליטה שבו" + "\n" + " כך שהיא תיצבע בצבע צהוב" + "\n" + "" + "\n" + "לאחר מכן לחצ/י המשך";
                break;
            default:
                break;
        }
        */
    }

    showTrainingScreen() {
        if (enforceTraining) {
            this.nextButton.isEnabled = false;
        }
        this.currentScreen = "trainingScreen";
        this.textField.text = "לפני הוספת אבן למודל יש לבחור בליטה במודל" + "\n" + " ובליטה בחלק המתחבר כך שיצבעו בצבע צהוב" + "\n" + " לאחר מכן יש ללחוץ על כפתור [>>]. לאחר " + "\n" + "לחיצה על כפתור זה, האבן תוצמד למודל" + "\n" + " והנקודות שנבחרו יתלכדו" + "\n" + "" + "\n" + "להסרת האבן האחרונה שנוספה למודל " + "\n" + "יש ללחוץ על כפתור [<<].כעת " + "\n" + "חבר/י מספר אבנים למודל על פי הנחיות המנחה"
    }

    showConnect() {
        this.currentScreen = "connect";
        this.textField.text = "כעת תדרשו לבצע משימה ראשונה מתוך שתיים" + "\n" + "\n" +
            "מימינך ומשמאלך בסיסים לשני מודלים" + "\n" +
            "שני מודלים נוספים יוצגו לפניך בהמשך" + "\n" +
            "התחל לבנות את המודלים בהתאם" + "\n" +
            "להסברים שיופיעו מעל אבני הבניין. בהצלחה";
        currentSession.part = "training"
        if (!currentSession.timer) {
            currentSession.timer = new Timer();
        }

        currentSession.timer.startTimer();

        this.nextButton.isEnabled = false;
    }

    showPart2_1() {
        this.currentScreen = "part2_1";
        //let timeToShow = Math.floor((currentSession.timer.currTime - currentSession.timer.firstTime) / 1000);
        //let timeOfpart1 = currentSession.timer.secToTimeString(timeToShow);///was wrong: currTime
        if (currentSession.group == "ogenHigh") { ///קונה
            //const firstLine = " עד כה השקעת " + timeOfpart1 + " דקות בבנית 22 צעדים "
            //const initialText = firstLine + this.text_part2_ogenHigh_1
            this.textField.text = this.text_part2_ogenHigh_1///to take it out we need declare initialText before as variable
        } else {/// מוכר
            // const firstLine = " עד כה השקעת " + timeOfpart1 + " דקות בבנית 22 צעדים "
            //const initialText = "\n" + firstLine + this.text_part2_ogenLow_1
            this.textField.text = this.text_part2_ogenLow_1
        }

        this.showNextButton();

        this.nextButton.isEnabled = true;

    }

    showPart2_2() {
        this.currentScreen = "part2_2";
        //console.log("showPart2_2 currentSession.currAutoColor: " + currentSession.currAutoColor);
        if (currentSession.group == "ogenHigh") {///קונה
            const initialText = this.text_part2_ogenHigh_2
            this.textField.text = initialText;///to take it out we need declare initialText before as variable
        } else {///מוכר
            const initialText = this.text_part2_ogenLow_2
            this.textField.text = initialText;
        }


        this.showNextButton();///to init part 2
        //this.showApproveButtons();

        this.nextButton.isEnabled = true;
        /*
                let inputTextArea = new BABYLON.GUI.InputText('time4Buy', "");
                inputTextArea.height = "40px";
                inputTextArea.color = "white";
                inputTextArea.fontSize = 48;
                inputTextArea.top = "-120px";
                inputTextArea.height = "70px";
                inputTextArea.width = "200px";
                inputTextArea.onTextChangedObservable.add(() => this.nextButton.isEnabled = true);
                this.advancedTexture.addControl(inputTextArea);
        
                const keyboard = new BABYLON.GUI.VirtualKeyboard("vkb");
                keyboard.addKeysRow(["1", "2", "3", "4", "5", "6", "7", "8", "9", "0", "\u2190"]);
                keyboard.connect(inputTextArea);
                keyboard.top = "-10px";
                keyboard.scaleY = 2;
                keyboard.scaleX = 2;
                //keyboard.left = "10px";
                this.advancedTexture.addControl(keyboard);
        */
    }

    ///We will show the select panel and after clicking next, we will send the answer to database and go to start part 2 to approve.
    showSelectTime() {
        console.log("in showSelectTime ");
        this.timeGrid.isVisible = true;
        this.nextButton.isEnabled = true;
        this.showNextButton();
        this.nextButton.top = "160px";
        this.currentScreen = "part2_3";
        this.textField.text = `



בחרו את הזמן שבו לדעתכם תוכלו לסיים את המשימה

גובה הבונוס עבור כל זמן מופיע מעל הסקאלה
יש להצביע עם הקרן על האיקס עם הזמן והבונוס הנבחרים
איקס בצבע אדום יסמן את הזמן שבחרתם

הקלק כדי לבחור אותם ואז הקלק המשך
`
        //let buyInputfield = this.advancedTexture.getControlByName("time4Buy");
        // let buyTime = buyInputfield.text;

        ////was curentSession = new ASession(id)...
        ///TODO: call curentSession to add answer (buyTime) to database 
        ///      curentSession will call the next stage when it will get trigger from database
        //////////////////////////currentSession.updateBuySellTime(buyTime);///comment in 12_9_25
        /* moved to showStartPart2
        this.advancedTexture.removeControl(buyInputfield);
        buyInputfield.dispose();
        let buyKeyboard = this.advancedTexture.getControlByName("vkb");
        this.advancedTexture.removeControl(buyKeyboard);
        buyKeyboard.dispose();
        */
        return "buyTime";
    }

    showApprove(bonus, time) {
        this.timeGrid.isVisible = false;
        this.hideNextButton();
        this.currentScreen = "approve";
        this.showApproveButtons();
        this.textField.text = `
            בחרתם זמן של ${time} דקות אם תסיימו בזמן תקבלו בונוס של ${bonus} ש"ח
            אם לא תעמדו בזמן - לא תקבלו בונוס
            לאשור לחצו המשך 
`
    }

    showStartPart2(isDealdone, mySecondsOffered, pairSecondsOffered) { ///called when server  send "continue"
        let buyInputfield = this.advancedTexture.getControlByName("time4Buy");
        if (buyInputfield) {
            this.advancedTexture.removeControl(buyInputfield);
            buyInputfield.dispose();
        }
        let buyKeyboard = this.advancedTexture.getControlByName("vkb");
        if (buyKeyboard) {
            this.advancedTexture.removeControl(buyKeyboard);
            buyKeyboard.dispose();
        }
        buyKeyboard.dispose();


        console.log("in showStartPart2. isDealdone= " + isDealdone + " startAutoColor: " + currentSession.startAutoColor);
        let theMessage;
        let timeAdded = Math.min(mySecondsOffered, pairSecondsOffered);
        console.log("mySecondsOffered: " + mySecondsOffered + "pairSecondsOffered: " + pairSecondsOffered + "timeAdded: " + timeAdded);
        if (isDealdone) {///מחליפים
            if (currentSession.startAutoColor == "Allowed to choose") {///היה מוכר
                theMessage = "העסקה התבצעה, ירדו לך " + "\n" +
                    "" + timeAdded + "" + "\n" +
                    "דקות מזמן המבחן לצורך חישוב הבונוס. " + "\n" +
                    "כעת ימשיכו 22 הצעדים הבאים" + "\n" +
                    "לחץ המשך כדי להתחיל"
                currentSession.currAutoColor = "NO";
            } else { ///היה קונה
                theMessage = "העסקה התבצעה, התווספו לך " + "\n" + timeAdded + "\n" +
                    "דקות לזמן המבחן לצורך חישוב הבונוס" + "\n" +
                    "כעת ימשיכו 22 הצעדים הבאים" + "\n" +
                    "לחץ המשך כדי להתחיל"
                currentSession.currAutoColor = "YES";
            }
        } else {///לא מחליפים
            theMessage = "העסקה לא התבצעה. כעת ימשיכו 22 הצעדים הבאים" + "\n" +
                "לחץ המשך כדי להתחיל"
        }
        this.textField.text = theMessage;
        this.nextButton.isEnabled = true;
        this.currentScreen = "startPart2";
    }

    showExamA() {
        this.nextButton.isEnabled = true;
        this.currentScreen = "examA";
        this.textField.text = "בשלב הבא יש לבנות מודל במינימום זמן" + "\n" + "מי שיסיים את הבנייה בשלב זה ובשלב" + "\n" + "הבא בזמן המהיר ביותר, יקבל בונוס" + "\n" + "נא לחצ/י המשך ואז הסתובב/י והתחל/י בבנייה"
    }

    showExamB() {
        this.nextButton.isEnabled = true;
        this.currentScreen = "examB";
        this.textField.text = "הגעת לשלב האחרון בו יש לבנות שני מודלים במינימום זמן" + "\n" + "מי שיסיים את הבנייה של השלב הזה והשלב" + "\n" + " הקודם בזמן הקצר ביותר יקבל בונוס" + "\n" + "נא לחצ/י המשך ואז הסתובב/י והתחל/י בבנייה"
    }

    showLastScreen() {
        this.currentScreen = "lastScreen";
        console.log("currentSession.timeOfPart2 : " + currentSession.timeOfPart2);
        console.log("selectedTime: " + this.selectedTime);

        this.textField.text =
            "הזמן אותו בחרת: " + this.selectedTime + " דקות" + "\n" +
            "הזמן בו ביצעת את השלב: " + currentSession.timeOfPart2 + "\n\n" +
            "תודה רבה. הורד את המשקפיים והחזר אותן לנסיין";
        this.nextButton.isEnabled = false;
        currentSession.endSession();
    }

    hide() {
        this.plane.isVisible = false;
    }

    handleApproveOK() {
        this.hideApproveButtons();
        /// get current model name and step
        //let mName = currentModel.metadata.modelName;
        //let nextStep = currentModel.metadata.numOfBlocks + 1;

        console.log("getColumnData: " + this.timeGrid.getColumnData(this.selectedColumn).time);
        console.log("cuurentScreen: " + this.currentScreen);
        let theTime = this.timeGrid.getColumnData(this.selectedColumn).time;
        let theBonus = this.timeGrid.getColumnData(this.selectedColumn).bonus;
        this.selectedTime = theTime;
        this.textField.text = "התחל בבנייה"

        const initialData = {
            action: 'autoColorClick',
            userId: currentSession.userId,
            startAutoColor: "NO",
            selectedTime: theTime,
            selectedBonus: theBonus
        };
        postDataFuncURL(coupleURL, initialData);
        //this.showNextButton();
        currentSession.initPart2();
    }

    handleApproveChange() {
        this.currentScreen = "part2_2"
        this.screenDone()
        this.hideApproveButtons();
    }


}

class FbMessages {
    dynamicTexture;
    mat;
    plane;
    picPLane;
    advancedTexture4Pic = null;
    image;
    constructor(text, x = 0, y = 2.5, z = 2, pic = null) {
        ///Set font
        var font_size = 24;
        var font = "bold " + font_size + "px Arial";

        ///Set height for plane
        var planeHeight = 0.5;

        ///Set height for dynamic texture
        var DTHeight = 1.5 * font_size; //or set as wished

        ///Calcultae ratio
        var ratio = planeHeight / DTHeight;

        ///Use a temporay dynamic texture to calculate the length of the text on the dynamic texture canvas
        var temp = new BABYLON.DynamicTexture("DynamicTexture", 64, scene);
        var tmpctx = temp.getContext();
        tmpctx.font = font;
        var DTWidth = tmpctx.measureText(text).width + 8;
        temp.dispose();
        ///Calculate width the plane has to be 
        var planeWidth = DTWidth * ratio;

        ///Create dynamic texture and write the text
        this.dynamicTexture = new BABYLON.DynamicTexture("DynamicTexture", { width: DTWidth, height: DTHeight }, scene, false);
        this.mat = new BABYLON.StandardMaterial("mat", scene);
        this.mat.diffuseTexture = this.dynamicTexture;
        this.dynamicTexture.drawText(text, null, null, font, "#000000", "#ffffff", true);

        ///Create plane and set dynamic texture as material
        this.plane = BABYLON.MeshBuilder.CreatePlane("plane", { width: planeWidth, height: planeHeight }, scene);
        this.plane.material = this.mat;
        this.plane.position.y = y;
        this.plane.position.z = z;
        this.plane.position.x = x;
        this.plane.billboardMode = BABYLON.Mesh.BILLBOARDMODE_Y;

        ///create plane for pic instructions
        if (pic) {
            let picHeight = 1.5;
            let picWidth = 1.5;
            this.picPLane = BABYLON.MeshBuilder.CreatePlane("plane", { width: picWidth, height: picHeight }, scene);
            this.picPLane.material = this.mat;
            this.picPLane.position.y = y + picHeight / 2 + planeHeight / 2;
            this.picPLane.position.z = z;
            this.picPLane.position.x = x;
            this.picPLane.billboardMode = BABYLON.Mesh.BILLBOARDMODE_Y;
            this.advancedTexture4Pic = BABYLON.GUI.AdvancedDynamicTexture.CreateForMesh(this.picPLane);

            this.image = new BABYLON.GUI.Image("but");
            this.image.source = pic;//"textures/pink_py.png";
            this.advancedTexture4Pic.addControl(this.image);

            this.advancedTexture4Pic.background = 'green';
        }
    }

    setY(newY) {
        this.plane.position.y = newY;
    }

    hide() {
        this.plane.isVisible = false;
    }
    show() {
        this.plane.isVisible = true;
    }
    dispose() {
        this.dynamicTexture.dispose();
        this.mat.dispose();
        this.plane.dispose();
        if (this.picPLane) {
            this.picPLane.dispose();
        }
        if (this.advancedTexture4Pic) {
            this.advancedTexture4Pic.dispose();
        }

    }
}

class Timer {
    dynamicTexture;
    textureSize;
    mat;
    plane;
    currTime = 0;
    constructor(x = 1.5, y = 3.5, z = 2) {
        const text = '00:00 ';
        ///Set font
        var font_size = 24;
        this.font = "bold " + font_size + "px Arial";

        ///Set height for plane
        var planeHeight = 0.5;

        ///Set height for dynamic texture
        var DTHeight = 1.5 * font_size; //or set as wished

        ///Calcultae ratio
        var ratio = planeHeight / DTHeight;

        ///Use a temporay dynamic texture to calculate the length of the text on the dynamic texture canvas
        var temp = new BABYLON.DynamicTexture("DynamicTexture", 64, scene);
        var tmpctx = temp.getContext();
        tmpctx.font = this.font;
        var DTWidth = tmpctx.measureText(text).width + 8;
        temp.dispose();
        ///Calculate width the plane has to be 
        var planeWidth = DTWidth * ratio;

        ///Create dynamic texture and write the text
        this.dynamicTexture = new BABYLON.DynamicTexture("DynamicTexture", { width: DTWidth, height: DTHeight }, scene, false);
        this.mat = new BABYLON.StandardMaterial("mat", scene);
        this.mat.diffuseTexture = this.dynamicTexture;
        this.dynamicTexture.drawText(text, null, null, this.font, "#000000", "#ffffff", true);

        ///Create plane and set dynamic texture as material
        this.plane = BABYLON.MeshBuilder.CreatePlane("plane", { width: planeWidth, height: planeHeight }, scene);
        this.plane.material = this.mat;
        this.plane.position.y = y;
        this.plane.position.z = z;
        this.plane.position.x = x;
        this.plane.billboardMode = BABYLON.Mesh.BILLBOARDMODE_Y;
        this.textureSize = this.dynamicTexture.getSize();
        this.hide();
    }

    startTimer() {
        // prevent more than one running interval
        this.stopTimer();

        this.firstTime = new Date();
        this.lastTime = this.firstTime;
        this.currTime = this.firstTime;

        this.timerInterval = setInterval(this.updateTimeGap.bind(this), 1000);
        this.show();
    }

    stopTimer() {
        if (this.timerInterval) {
            clearInterval(this.timerInterval);
            this.timerInterval = null;
        }

        // optional: freeze the timer exactly at stop time
        this.currTime = new Date();
    }

    /*
        startTimer() {
            this.firstTime = new Date();
            this.lastTime = this.firstTime;
            this.timerInterval = setInterval(this.updateTimeGap.bind(this), 1000);
            this.show();
        }
    
        stopTimer() {
            clearInterval(this.timerInterval);
        }
    */
    ///interval run in differend speed on different devices so we need to calculate the time gap
    updateTimeGap() {
        this.currTime = new Date();
        this.currGap = Math.floor((this.currTime - this.lastTime) / 1000);
        if (this.currGap > 0) {
            let timeToShow = Math.floor((this.currTime - this.firstTime) / 1000);
            this.lastTime = this.currTime;
            //this.currGap = this
            let newText = this.secToTimeString(timeToShow);
            const ctx = this.dynamicTexture.getContext();
            ctx.clearRect(0, 0, this.textureSize.width, this.textureSize.height);
            this.dynamicTexture.drawText(newText, null, null, this.font, "#000000", "#ffffff", true);
            this.dynamicTexture.update();
        }
    }

    secToTimeString(sec) {
        const minutes = Math.floor(sec / 60);
        const remainingSeconds = sec % 60;
        return `${minutes.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`;
    }
    setY(newY) {
        this.plane.position.y = newY;
    }

    hide() {
        this.plane.isVisible = false;
    }
    show() {
        this.plane.isVisible = true;
    }
    dispose() {
        this.dynamicTexture.dispose();
        this.mat.dispose();
        this.plane.dispose();

    }
}
