"use strict";
exports.__esModule = true;
exports.NameGenerator = exports.NameMethod = exports.NameStyle = void 0;
var RollEngine_1 = require("./RollEngine");
var NameGeneratorData_1 = require("../data/NameGeneratorData");
var NameStyle;
(function (NameStyle) {
    NameStyle["Neutral"] = "Neutral";
    NameStyle["Masculine"] = "Masculine";
    NameStyle["Feminine"] = "Feminine";
})(NameStyle = exports.NameStyle || (exports.NameStyle = {}));
var NameMethod;
(function (NameMethod) {
    NameMethod["Simple"] = "Simple (3d20)";
    NameMethod["Column1"] = "Column 1 Only";
    NameMethod["Pattern"] = "Pattern";
})(NameMethod = exports.NameMethod || (exports.NameMethod = {}));
var NameGenerator = /** @class */ (function () {
    function NameGenerator() {
        this.rollEngine = new RollEngine_1.RollEngine();
    }
    /**
     * Generate a random name using the Simple Method (3d20).
     * Rolls on columns 1, 2, and 3 for a straightforward random name.
     */
    NameGenerator.prototype.generateSimple = function () {
        var roll1 = this.rollEngine.rollDie(20);
        var roll2 = this.rollEngine.rollDie(20);
        var roll3 = this.rollEngine.rollDie(20);
        var syl1 = NameGeneratorData_1.syllables1[roll1 - 1];
        var syl2 = NameGeneratorData_1.syllables2[roll2 - 1];
        var syl3 = NameGeneratorData_1.syllables3[roll3 - 1];
        var name = "".concat(syl1).concat(syl2).concat(syl3);
        return this._capitalize(name);
    };
    /**
     * Generate a name using only Column 1 (3 times).
     * Alternative simple method from the instructions.
     */
    NameGenerator.prototype.generateColumn1Only = function () {
        var roll1 = this.rollEngine.rollDie(20);
        var roll2 = this.rollEngine.rollDie(20);
        var roll3 = this.rollEngine.rollDie(20);
        // First syllable uses vowel form if 1-5
        var syl1 = NameGeneratorData_1.syllables1[roll1 - 1];
        // Second and third syllables use consonant form if 1-5
        var syl2 = roll2 <= 5 ? NameGeneratorData_1.syllables1Alt[roll2 - 1] : NameGeneratorData_1.syllables1[roll2 - 1];
        var syl3 = roll3 <= 5 ? NameGeneratorData_1.syllables1Alt[roll3 - 1] : NameGeneratorData_1.syllables1[roll3 - 1];
        var name = "".concat(syl1).concat(syl2).concat(syl3);
        return this._capitalize(name);
    };
    /**
     * Generate a name using the Pattern Method.
     * @param style The style/tendency (Neutral, Masculine, Feminine)
     */
    NameGenerator.prototype.generatePattern = function (style) {
        if (style === void 0) { style = NameStyle.Neutral; }
        var patternRoll;
        switch (style) {
            case NameStyle.Masculine:
                patternRoll = this.rollEngine.rollWithDisadvantage(20);
                break;
            case NameStyle.Feminine:
                patternRoll = this.rollEngine.rollWithAdvantage(20);
                break;
            default:
                patternRoll = this.rollEngine.rollDie(20);
                break;
        }
        return this._generateFromPattern(patternRoll);
    };
    NameGenerator.prototype._generateFromPattern = function (patternRoll) {
        var pattern = NameGeneratorData_1.patterns[Math.max(0, Math.min(19, patternRoll - 1))];
        var syllables = [];
        var suffix = '';
        // Parse pattern and generate syllables
        for (var i = 0; i < pattern.length; i++) {
            var char = pattern[i];
            if (char === '1') {
                var roll = this.rollEngine.rollDie(20);
                // Use vowel form only if this is the first syllable
                if (syllables.length === 0 && roll <= 5) {
                    syllables.push(NameGeneratorData_1.syllables1[roll - 1]); // vowel form
                }
                else if (roll <= 5) {
                    syllables.push(NameGeneratorData_1.syllables1Alt[roll - 1]); // consonant form
                }
                else {
                    syllables.push(NameGeneratorData_1.syllables1[roll - 1]);
                }
            }
            else if (char === '2') {
                var roll = this.rollEngine.rollDie(20);
                syllables.push(NameGeneratorData_1.syllables2[roll - 1]);
            }
            else if (char === '3') {
                // Check for +/- modifier
                var hasPlus = i + 1 < pattern.length && pattern[i + 1] === '+';
                var hasMinus = i + 1 < pattern.length && pattern[i + 1] === '-';
                var roll = void 0;
                if (hasPlus) {
                    roll = this.rollEngine.rollDie(10) + 10; // 11-20 (feminine)
                    i++; // skip the +
                }
                else if (hasMinus) {
                    roll = this.rollEngine.rollDie(10); // 1-10 (masculine)
                    i++; // skip the -
                }
                else {
                    roll = this.rollEngine.rollDie(20);
                }
                syllables.push(NameGeneratorData_1.syllables3[roll - 1]);
            }
            else if (char === 'o' || char === 'a' || char === 'i') {
                suffix = char;
            }
        }
        var name = syllables.join('') + suffix;
        return this._capitalize(name);
    };
    NameGenerator.prototype._capitalize = function (str) {
        if (!str)
            return str;
        return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
    };
    return NameGenerator;
}());
exports.NameGenerator = NameGenerator;
