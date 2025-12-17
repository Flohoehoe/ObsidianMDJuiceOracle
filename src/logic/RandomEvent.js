"use strict";
exports.__esModule = true;
exports.RandomEvent = void 0;
var MeaningTables_1 = require("./MeaningTables");
var RandomEvent = /** @class */ (function () {
    function RandomEvent() {
        this.meaningTables = new MeaningTables_1.MeaningTables();
    }
    RandomEvent.prototype.generate = function () {
        var col1 = this.meaningTables.rollAction();
        var col2 = this.meaningTables.rollTheme();
        return "Event: ".concat(col1, " + ").concat(col2);
    };
    return RandomEvent;
}());
exports.RandomEvent = RandomEvent;
