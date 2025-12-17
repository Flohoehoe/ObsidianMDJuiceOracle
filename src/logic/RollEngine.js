"use strict";
exports.__esModule = true;
exports.RollEngine = void 0;
var RollEngine = /** @class */ (function () {
    function RollEngine() {
    }
    /**
     * Rolls a die with the given number of sides.
     * @param sides Number of sides (default 6)
     * @returns Random integer between 1 and sides (inclusive)
     */
    RollEngine.prototype.rollDie = function (sides) {
        if (sides === void 0) { sides = 6; }
        return Math.floor(Math.random() * sides) + 1;
    };
    /**
     * Rolls multiple dice of the same side count.
     * @param count Number of dice to roll
     * @param sides Number of sides per die
     * @returns Array of results
     */
    RollEngine.prototype.rollDice = function (count, sides) {
        if (sides === void 0) { sides = 6; }
        var results = [];
        for (var i = 0; i < count; i++) {
            results.push(this.rollDie(sides));
        }
        return results;
    };
    /**
     * Rolls a single Fate die.
     * @returns -1, 0, or 1
     */
    RollEngine.prototype.rollFateDie = function () {
        return this.rollDie(3) - 2;
    };
    /**
     * Rolls multiple Fate dice.
     * Fate dice have values -1, 0, 1.
     * @param count Number of dice to roll
     * @returns Array of results
     */
    RollEngine.prototype.rollFateDice = function (count) {
        var results = [];
        for (var i = 0; i < count; i++) {
            // Roll 1d3: 1 -> -1, 2 -> 0, 3 -> 1
            var roll = this.rollDie(3);
            results.push(roll - 2);
        }
        return results;
    };
    /**
     * Rolls with advantage (roll 2, keep highest).
     * @param sides Number of sides
     * @returns The higher of the two rolls
     */
    RollEngine.prototype.rollWithAdvantage = function (sides) {
        if (sides === void 0) { sides = 20; }
        var roll1 = this.rollDie(sides);
        var roll2 = this.rollDie(sides);
        return Math.max(roll1, roll2);
    };
    /**
     * Rolls with disadvantage (roll 2, keep lowest).
     * @param sides Number of sides
     * @returns The lower of the two rolls
     */
    RollEngine.prototype.rollWithDisadvantage = function (sides) {
        if (sides === void 0) { sides = 20; }
        var roll1 = this.rollDie(sides);
        var roll2 = this.rollDie(sides);
        return Math.min(roll1, roll2);
    };
    /**
     * Rolls with advantage and returns detailed results.
     */
    RollEngine.prototype.rollWithAdvantageDetailed = function (sides) {
        if (sides === void 0) { sides = 20; }
        var roll1 = this.rollDie(sides);
        var roll2 = this.rollDie(sides);
        return {
            chosenSum: Math.max(roll1, roll2),
            sum1: roll1,
            sum2: roll2
        };
    };
    /**
     * Rolls with disadvantage and returns detailed results.
     */
    RollEngine.prototype.rollWithDisadvantageDetailed = function (sides) {
        if (sides === void 0) { sides = 20; }
        var roll1 = this.rollDie(sides);
        var roll2 = this.rollDie(sides);
        return {
            chosenSum: Math.min(roll1, roll2),
            sum1: roll1,
            sum2: roll2
        };
    };
    return RollEngine;
}());
exports.RollEngine = RollEngine;
