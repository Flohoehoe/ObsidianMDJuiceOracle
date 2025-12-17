"use strict";
exports.__esModule = true;
exports.NextScene = exports.SceneType = void 0;
var RollEngine_1 = require("./RollEngine");
var InterruptPlotPoint_1 = require("./InterruptPlotPoint");
var NextSceneData_1 = require("../data/NextSceneData");
var SceneType;
(function (SceneType) {
    SceneType["normal"] = "Normal";
    SceneType["alterAdd"] = "Alter (Add Focus)";
    SceneType["alterRemove"] = "Alter (Remove Focus)";
    SceneType["interruptFavorable"] = "Interrupt (Favorable)";
    SceneType["interruptUnfavorable"] = "Interrupt (Unfavorable)";
})(SceneType = exports.SceneType || (exports.SceneType = {}));
var NextScene = /** @class */ (function () {
    function NextScene() {
        this.rollEngine = new RollEngine_1.RollEngine();
        this.plotPoint = new InterruptPlotPoint_1.InterruptPlotPoint();
    }
    NextScene.prototype.determineScene = function () {
        // Roll 2 Fate dice
        // rollFateDie() returns -1, 0, 1.
        // We need 2 dice.
        var leftDie = this.rollEngine.rollFateDie();
        var rightDie = this.rollEngine.rollFateDie();
        var fateDice = [leftDie, rightDie];
        var fateSum = leftDie + rightDie;
        var sceneType = this.interpretFateDice(leftDie, rightDie);
        return {
            fateDice: fateDice,
            fateSum: fateSum,
            sceneType: sceneType,
            text: "Next Scene: ".concat(this.diceToSymbols(fateDice), " -> ").concat(sceneType)
        };
    };
    NextScene.prototype.determineSceneWithFollowUp = function () {
        var sceneResult = this.determineScene();
        var focusResult;
        var plotPointResult;
        if (sceneResult.sceneType === SceneType.alterAdd || sceneResult.sceneType === SceneType.alterRemove) {
            focusResult = this.rollFocus();
        }
        else if (sceneResult.sceneType === SceneType.interruptFavorable || sceneResult.sceneType === SceneType.interruptUnfavorable) {
            plotPointResult = this.plotPoint.generate();
        }
        var text = this.buildInterpretation(sceneResult, focusResult, plotPointResult);
        return {
            sceneResult: sceneResult,
            focusResult: focusResult,
            plotPointResult: plotPointResult,
            text: text
        };
    };
    NextScene.prototype.rollFocus = function () {
        var roll = this.rollEngine.rollDie(10);
        var index = roll === 10 ? 9 : roll - 1;
        var focus = NextSceneData_1.focuses[index];
        return {
            roll: roll,
            focus: focus,
            text: "Focus: ".concat(focus)
        };
    };
    NextScene.prototype.interpretFateDice = function (left, right) {
        // + + = Alter (Add)
        if (left === 1 && right === 1)
            return SceneType.alterAdd;
        // + - = Alter (Remove)
        if (left === 1 && right === -1)
            return SceneType.alterRemove;
        // - + = Interrupt (Favorable)
        if (left === -1 && right === 1)
            return SceneType.interruptFavorable;
        // - - = Interrupt (Unfavorable)
        if (left === -1 && right === -1)
            return SceneType.interruptUnfavorable;
        // All other combinations = Normal
        return SceneType.normal;
    };
    NextScene.prototype.diceToSymbols = function (dice) {
        return dice.map(function (d) {
            if (d === 1)
                return '+';
            if (d === -1)
                return '-';
            return '0';
        }).join(' ');
    };
    NextScene.prototype.buildInterpretation = function (scene, focus, plotPoint) {
        var text = "Next Scene: (".concat(this.diceToSymbols(scene.fateDice), ") ").concat(scene.sceneType);
        if (focus) {
            text += "\nFocus: ".concat(focus.focus);
        }
        if (plotPoint) {
            text += "\nPlot Point: ".concat(plotPoint.category, " - ").concat(plotPoint.event);
        }
        return text;
    };
    return NextScene;
}());
exports.NextScene = NextScene;
