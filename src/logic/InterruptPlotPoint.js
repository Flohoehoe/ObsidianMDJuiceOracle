"use strict";
exports.__esModule = true;
exports.InterruptPlotPoint = void 0;
var RollEngine_1 = require("./RollEngine");
var InterruptPlotPointData_1 = require("../data/InterruptPlotPointData");
var InterruptPlotPoint = /** @class */ (function () {
    function InterruptPlotPoint() {
        this.rollEngine = new RollEngine_1.RollEngine();
    }
    InterruptPlotPoint.prototype.generate = function () {
        var categoryRoll = this.rollEngine.rollDie(10);
        var eventRoll = this.rollEngine.rollDie(10);
        var categoryKey = categoryRoll === 10 ? 0 : categoryRoll;
        var category = InterruptPlotPointData_1.categories[categoryKey] || 'Action';
        var eventIndex = eventRoll === 10 ? 9 : eventRoll - 1;
        var event;
        switch (category) {
            case 'Action':
                event = InterruptPlotPointData_1.actionEvents[eventIndex];
                break;
            case 'Tension':
                event = InterruptPlotPointData_1.tensionEvents[eventIndex];
                break;
            case 'Mystery':
                event = InterruptPlotPointData_1.mysteryEvents[eventIndex];
                break;
            case 'Social':
                event = InterruptPlotPointData_1.socialEvents[eventIndex];
                break;
            case 'Personal':
                event = InterruptPlotPointData_1.personalEvents[eventIndex];
                break;
            default: event = InterruptPlotPointData_1.actionEvents[eventIndex];
        }
        return {
            categoryRoll: categoryRoll,
            category: category,
            eventRoll: eventRoll,
            event: event,
            text: "Interrupt (".concat(category, "): ").concat(event)
        };
    };
    return InterruptPlotPoint;
}());
exports.InterruptPlotPoint = InterruptPlotPoint;
