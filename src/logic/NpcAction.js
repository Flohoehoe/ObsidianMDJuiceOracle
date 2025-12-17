"use strict";
exports.__esModule = true;
exports.NpcAction = exports.NeedSkew = exports.NpcObjective = exports.NpcFocus = exports.NpcContext = exports.NpcDisposition = void 0;
var RollEngine_1 = require("./RollEngine");
var NextScene_1 = require("./NextScene");
var NpcActionData_1 = require("../data/NpcActionData");
var NpcDisposition;
(function (NpcDisposition) {
    NpcDisposition["passive"] = "Passive";
    NpcDisposition["active"] = "Active";
})(NpcDisposition = exports.NpcDisposition || (exports.NpcDisposition = {}));
var NpcContext;
(function (NpcContext) {
    NpcContext["passive"] = "Passive";
    NpcContext["active"] = "Active";
})(NpcContext = exports.NpcContext || (exports.NpcContext = {}));
var NpcFocus;
(function (NpcFocus) {
    NpcFocus["passive"] = "Passive";
    NpcFocus["active"] = "Active";
})(NpcFocus = exports.NpcFocus || (exports.NpcFocus = {}));
var NpcObjective;
(function (NpcObjective) {
    NpcObjective["defensive"] = "Defensive";
    NpcObjective["offensive"] = "Offensive";
})(NpcObjective = exports.NpcObjective || (exports.NpcObjective = {}));
var NeedSkew;
(function (NeedSkew) {
    NeedSkew["none"] = "None";
    NeedSkew["primitive"] = "Primitive";
    NeedSkew["complex"] = "Complex";
})(NeedSkew = exports.NeedSkew || (exports.NeedSkew = {}));
var NpcAction = /** @class */ (function () {
    function NpcAction() {
        this.rollEngine = new RollEngine_1.RollEngine();
        this.nextScene = new NextScene_1.NextScene();
    }
    NpcAction.prototype.getIndex = function (roll) {
        return roll === 10 ? 9 : roll - 1;
    };
    NpcAction.prototype.rollAction = function (disposition, context) {
        var dieSize = disposition === NpcDisposition.passive ? 6 : 10;
        var roll;
        var allRolls = [];
        if (context === NpcContext.active) {
            // Advantage
            var result = this.rollEngine.rollWithAdvantage(dieSize);
            roll = result;
            // Note: rollWithAdvantage in RollEngine currently returns just the number. 
            // If we want the dice, we'd need to update RollEngine or simulate it here.
            // For now, we'll just use the result.
        }
        else if (context === NpcContext.passive) {
            // Disadvantage
            var result = this.rollEngine.rollWithDisadvantage(dieSize);
            roll = result;
        }
        else {
            roll = this.rollEngine.rollDie(dieSize);
        }
        var index = this.getIndex(roll);
        var action = NpcActionData_1.npcActions[index];
        return {
            roll: roll,
            result: action,
            text: "Action: ".concat(action, " (Roll: ").concat(roll, ")")
        };
    };
    NpcAction.prototype.rollCombatAction = function (focus, objective) {
        var dieSize = focus === NpcFocus.passive ? 6 : 10;
        var roll;
        if (objective === NpcObjective.offensive) {
            // Advantage
            roll = this.rollEngine.rollWithAdvantage(dieSize);
        }
        else {
            // Disadvantage
            roll = this.rollEngine.rollWithDisadvantage(dieSize);
        }
        var index = this.getIndex(roll);
        var action = NpcActionData_1.npcCombatActions[index];
        return {
            roll: roll,
            result: action,
            text: "Combat Action: ".concat(action, " (Roll: ").concat(roll, ")")
        };
    };
    NpcAction.prototype.generateSimpleProfile = function (needSkew) {
        if (needSkew === void 0) { needSkew = NeedSkew.none; }
        var persRoll = this.rollEngine.rollDie(10);
        var personality = NpcActionData_1.npcPersonalities[this.getIndex(persRoll)];
        // Need with skew
        var needRoll;
        if (needSkew === NeedSkew.primitive) {
            needRoll = this.rollEngine.rollWithDisadvantage(10);
        }
        else if (needSkew === NeedSkew.complex) {
            needRoll = this.rollEngine.rollWithAdvantage(10);
        }
        else {
            needRoll = this.rollEngine.rollDie(10);
        }
        var need = NpcActionData_1.npcNeeds[this.getIndex(needRoll)];
        // Motive
        var motiveRoll = this.rollEngine.rollDie(10);
        var motive = NpcActionData_1.npcMotives[this.getIndex(motiveRoll)];
        // Expand Motive (Stubbed for now as we lack full dependencies)
        if (motive === 'History') {
            motive += ' (History - Not Implemented)';
        }
        else if (motive === 'Focus') {
            var focusResult = this.nextScene.rollFocus();
            motive += " (Focus: ".concat(focusResult.focus, ")");
            if (NpcActionData_1.npcItalicFocuses.has(focusResult.focus)) {
                motive += ' -> [Expansion Not Implemented]';
            }
        }
        return {
            personality: personality,
            need: need,
            motive: motive,
            text: "Profile:\nPersonality: ".concat(personality, "\nNeed: ").concat(need, "\nMotive: ").concat(motive)
        };
    };
    return NpcAction;
}());
exports.NpcAction = NpcAction;
