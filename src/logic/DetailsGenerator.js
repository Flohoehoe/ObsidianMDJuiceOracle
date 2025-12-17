"use strict";
exports.__esModule = true;
exports.DetailsGenerator = exports.SkewType = void 0;
var RollEngine_1 = require("./RollEngine");
var DetailsData_1 = require("../data/DetailsData");
var SkewType;
(function (SkewType) {
    SkewType["None"] = "None";
    SkewType["Advantage"] = "Advantage";
    SkewType["Disadvantage"] = "Disadvantage";
})(SkewType = exports.SkewType || (exports.SkewType = {}));
var DetailsGenerator = /** @class */ (function () {
    function DetailsGenerator() {
        this.rollEngine = new RollEngine_1.RollEngine();
    }
    /**
     * Roll for a color.
     */
    DetailsGenerator.prototype.generateColor = function () {
        var roll = this.rollEngine.rollDie(10);
        var index = roll === 10 ? 9 : roll - 1;
        var color = DetailsData_1.colors[index];
        var emoji = DetailsData_1.colorEmoji[index];
        return "Color: ".concat(emoji, " ").concat(color);
    };
    /**
     * Roll for a property with intensity (d10 + d6).
     */
    DetailsGenerator.prototype.generateProperty = function () {
        var propRoll = this.rollEngine.rollDie(10);
        var intensityRoll = this.rollEngine.rollDie(6);
        var index = propRoll === 10 ? 9 : propRoll - 1;
        var property = DetailsData_1.properties[index];
        var intensity = this._intensityText(intensityRoll);
        return "Property: ".concat(property, " (").concat(intensity, ")");
    };
    /**
     * Roll for TWO properties with intensity (d10 + d6 each).
     */
    DetailsGenerator.prototype.generateTwoProperties = function () {
        var prop1 = this._rollPropertyInternal();
        var prop2 = this._rollPropertyInternal();
        return "Properties: ".concat(prop1, " + ").concat(prop2);
    };
    /**
     * Roll for a detail modifier with automatic follow-up for History/Property.
     */
    DetailsGenerator.prototype.generateDetailWithFollowUp = function (skew) {
        if (skew === void 0) { skew = SkewType.None; }
        var detailResult = this._rollDetailInternal(skew);
        if (detailResult.result === 'History') {
            var history_1 = this._rollHistoryInternal(SkewType.None); // Follow-up usually standard roll? Or inherits skew?
            // Dart code: rollHistory() defaults to none, but let's check.
            // Dart code: rollDetailWithFollowUp calls rollHistory() without args, so SkewType.none.
            return "Detail: ".concat(detailResult.result, " -> ").concat(history_1);
        }
        else if (detailResult.result === 'Property') {
            var property = this._rollPropertyInternal();
            return "Detail: ".concat(detailResult.result, " -> ").concat(property);
        }
        return "Detail: ".concat(detailResult.result);
    };
    /**
     * Roll for history context with optional skew.
     */
    DetailsGenerator.prototype.generateHistory = function (skew) {
        if (skew === void 0) { skew = SkewType.None; }
        var result = this._rollHistoryInternal(skew);
        return "History: ".concat(result);
    };
    // --- Internal Helpers ---
    DetailsGenerator.prototype._rollPropertyInternal = function () {
        var propRoll = this.rollEngine.rollDie(10);
        var intensityRoll = this.rollEngine.rollDie(6);
        var index = propRoll === 10 ? 9 : propRoll - 1;
        var property = DetailsData_1.properties[index];
        var intensity = this._intensityText(intensityRoll);
        return "".concat(property, " (").concat(intensity, ")");
    };
    DetailsGenerator.prototype._rollDetailInternal = function (skew) {
        var roll;
        if (skew === SkewType.Advantage) {
            roll = this.rollEngine.rollWithAdvantage(10);
        }
        else if (skew === SkewType.Disadvantage) {
            roll = this.rollEngine.rollWithDisadvantage(10);
        }
        else {
            roll = this.rollEngine.rollDie(10);
        }
        var index = roll === 10 ? 9 : roll - 1;
        return { result: DetailsData_1.detailModifiers[index], roll: roll };
    };
    DetailsGenerator.prototype._rollHistoryInternal = function (skew) {
        var roll;
        if (skew === SkewType.Advantage) {
            roll = this.rollEngine.rollWithAdvantage(10);
        }
        else if (skew === SkewType.Disadvantage) {
            roll = this.rollEngine.rollWithDisadvantage(10);
        }
        else {
            roll = this.rollEngine.rollDie(10);
        }
        var index = roll === 10 ? 9 : roll - 1;
        return DetailsData_1.histories[index];
    };
    DetailsGenerator.prototype._intensityText = function (roll) {
        switch (roll) {
            case 1: return 'Minimal';
            case 2: return 'Minor';
            case 3: return 'Mundane';
            case 4: return 'Moderate';
            case 5: return 'Major';
            case 6: return 'Maximum';
            default: return 'Unknown';
        }
    };
    return DetailsGenerator;
}());
exports.DetailsGenerator = DetailsGenerator;
