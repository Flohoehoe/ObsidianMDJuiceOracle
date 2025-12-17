"use strict";
exports.__esModule = true;
exports.DungeonGenerator = exports.DungeonSkew = void 0;
var RollEngine_1 = require("./RollEngine");
var DungeonData_1 = require("../data/DungeonData");
var DungeonSkew;
(function (DungeonSkew) {
    DungeonSkew["None"] = "None";
    DungeonSkew["Advantage"] = "Advantage";
    DungeonSkew["Disadvantage"] = "Disadvantage";
})(DungeonSkew = exports.DungeonSkew || (exports.DungeonSkew = {}));
var DungeonGenerator = /** @class */ (function () {
    function DungeonGenerator() {
        this.rollEngine = new RollEngine_1.RollEngine();
    }
    /**
     * Generate a dungeon name (3d10).
     */
    DungeonGenerator.prototype.generateName = function () {
        var typeRoll = this.rollEngine.rollDie(10);
        var descRoll = this.rollEngine.rollDie(10);
        var subjRoll = this.rollEngine.rollDie(10);
        var dungeonType = DungeonData_1.dungeonTypes[typeRoll - 1];
        var description = DungeonData_1.dungeonDescriptions[descRoll - 1];
        var subject = DungeonData_1.dungeonSubjects[subjRoll - 1];
        return "Dungeon: ".concat(dungeonType, " of the ").concat(description, " ").concat(subject);
    };
    /**
     * Generate the next dungeon area.
     */
    DungeonGenerator.prototype.generateNextArea = function (isEntering) {
        if (isEntering === void 0) { isEntering = true; }
        var result;
        if (isEntering) {
            // Phase 1: Roll with disadvantage
            result = this.rollEngine.rollWithDisadvantageDetailed(10);
        }
        else {
            // Phase 2: Roll with advantage
            result = this.rollEngine.rollWithAdvantageDetailed(10);
        }
        var areaRoll = result.chosenSum;
        var areaType = DungeonData_1.dungeonAreaTypes[areaRoll - 1];
        var isDoubles = result.sum1 === result.sum2;
        var output = "Area: ".concat(areaType);
        if (isDoubles) {
            output += isEntering ? ' (DOUBLES! Switch to Exploring)' : ' (DOUBLES!)';
        }
        return output;
    };
    /**
     * Generate passage details.
     */
    DungeonGenerator.prototype.generatePassage = function (useD6, skew) {
        if (useD6 === void 0) { useD6 = false; }
        if (skew === void 0) { skew = DungeonSkew.None; }
        var sides = useD6 ? 6 : 10;
        var roll;
        if (skew === DungeonSkew.Advantage) {
            roll = this.rollEngine.rollWithAdvantageDetailed(sides).chosenSum;
        }
        else if (skew === DungeonSkew.Disadvantage) {
            roll = this.rollEngine.rollWithDisadvantageDetailed(sides).chosenSum;
        }
        else {
            roll = this.rollEngine.rollDie(sides);
        }
        var passage = DungeonData_1.dungeonPassageTypes[roll - 1];
        return "Passage: ".concat(passage);
    };
    /**
     * Generate room condition.
     */
    DungeonGenerator.prototype.generateCondition = function (useD6, skew) {
        if (useD6 === void 0) { useD6 = false; }
        if (skew === void 0) { skew = DungeonSkew.None; }
        var sides = useD6 ? 6 : 10;
        var roll;
        if (skew === DungeonSkew.Advantage) {
            roll = this.rollEngine.rollWithAdvantageDetailed(sides).chosenSum;
        }
        else if (skew === DungeonSkew.Disadvantage) {
            roll = this.rollEngine.rollWithDisadvantageDetailed(sides).chosenSum;
        }
        else {
            roll = this.rollEngine.rollDie(sides);
        }
        var condition = DungeonData_1.dungeonRoomConditions[roll - 1];
        return "Condition: ".concat(condition);
    };
    /**
     * Generate a complete area (area type + condition).
     */
    DungeonGenerator.prototype.generateFullArea = function (isEntering) {
        if (isEntering === void 0) { isEntering = true; }
        var area = this.generateNextArea(isEntering);
        // Defaulting to occupied (d10) and no skew for simplicity in this combined method
        var condition = this.generateCondition(false, DungeonSkew.None);
        return "".concat(area, "\n").concat(condition);
    };
    /**
     * Roll for dungeon encounter type.
     */
    DungeonGenerator.prototype.rollEncounterType = function (isLingering, skew) {
        if (isLingering === void 0) { isLingering = false; }
        if (skew === void 0) { skew = DungeonSkew.None; }
        var sides = isLingering ? 6 : 10;
        var roll;
        if (skew === DungeonSkew.Advantage) {
            roll = this.rollEngine.rollWithAdvantageDetailed(sides).chosenSum;
        }
        else if (skew === DungeonSkew.Disadvantage) {
            roll = this.rollEngine.rollWithDisadvantageDetailed(sides).chosenSum;
        }
        else {
            roll = this.rollEngine.rollDie(sides);
        }
        var encounterType = DungeonData_1.dungeonEncounterTypes[roll - 1];
        return encounterType;
    };
    /**
     * Generate a monster description (2d10).
     */
    DungeonGenerator.prototype.rollMonster = function () {
        var descRoll = this.rollEngine.rollDie(10);
        var abilityRoll = this.rollEngine.rollDie(10);
        var descriptor = DungeonData_1.dungeonMonsterDescriptors[descRoll - 1];
        var ability = DungeonData_1.dungeonMonsterAbilities[abilityRoll - 1];
        return "".concat(descriptor, " creature with ").concat(ability);
    };
    /**
     * Generate a trap (2d10).
     */
    DungeonGenerator.prototype.rollTrap = function () {
        var actionRoll = this.rollEngine.rollDie(10);
        var subjectRoll = this.rollEngine.rollDie(10);
        var action = DungeonData_1.dungeonTrapActions[actionRoll - 1];
        var subject = DungeonData_1.dungeonTrapSubjects[subjectRoll - 1];
        return "".concat(action, " trap with ").concat(subject);
    };
    /**
     * Roll for a dungeon feature (1d10).
     */
    DungeonGenerator.prototype.rollFeature = function () {
        var roll = this.rollEngine.rollDie(10);
        return DungeonData_1.dungeonFeatureTypes[roll - 1];
    };
    /**
     * Generate a full dungeon encounter.
     */
    DungeonGenerator.prototype.rollFullEncounter = function (isLingering, skew) {
        if (isLingering === void 0) { isLingering = false; }
        if (skew === void 0) { skew = DungeonSkew.None; }
        var type = this.rollEncounterType(isLingering, skew);
        var details = '';
        if (type === 'Monster') {
            details = ": ".concat(this.rollMonster());
        }
        else if (type === 'Trap') {
            details = ": ".concat(this.rollTrap());
        }
        else if (type === 'Feature') {
            details = ": ".concat(this.rollFeature());
        }
        else if (type === 'Natural Hazard') {
            details = ' (Check Natural Hazard table)';
        }
        return "Encounter: ".concat(type).concat(details);
    };
    /**
     * Trap Procedure.
     */
    DungeonGenerator.prototype.rollTrapProcedure = function (isSearching) {
        if (isSearching === void 0) { isSearching = true; }
        var trap = this.rollTrap();
        // DC Logic: 1d10. 1=17, 10=8.
        var dcRoll = this.rollEngine.rollDie(10);
        var dcValues = [17, 16, 15, 14, 13, 12, 11, 10, 9, 8];
        var dc = dcValues[dcRoll - 1];
        var output = "Trap: ".concat(trap, "\nPerception DC ").concat(dc, "\n");
        if (isSearching) {
            output += 'Searching (10 min, @+): Pass=AVOID, Fail=LOCATE';
        }
        else {
            output += 'Passive Perception: Pass=LOCATE, Fail=TRIGGER';
        }
        return output;
    };
    return DungeonGenerator;
}());
exports.DungeonGenerator = DungeonGenerator;
