"use strict";
var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
exports.__esModule = true;
exports.Wilderness = void 0;
var RollEngine_1 = require("./RollEngine");
var WildernessData_1 = require("../data/WildernessData");
var Wilderness = /** @class */ (function () {
    function Wilderness() {
        this.rollEngine = new RollEngine_1.RollEngine();
    }
    Object.defineProperty(Wilderness, "environments", {
        // Static accessors for data
        get: function () { return WildernessData_1.wildernessEnvironments; },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(Wilderness, "types", {
        get: function () { return WildernessData_1.wildernessTypes; },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(Wilderness, "encounters", {
        get: function () { return WildernessData_1.wildernessEncounters; },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(Wilderness, "weatherTypes", {
        get: function () { return WildernessData_1.wildernessWeatherTypes; },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(Wilderness, "monsterFormulas", {
        get: function () { return WildernessData_1.wildernessMonsterFormulas; },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(Wilderness, "naturalHazards", {
        get: function () { return WildernessData_1.wildernessNaturalHazards; },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(Wilderness, "features", {
        get: function () { return WildernessData_1.wildernessFeatures; },
        enumerable: false,
        configurable: true
    });
    Wilderness.prototype.initializeRandom = function () {
        var envRoll = this.rollEngine.rollDie(10);
        var envRow = envRoll === 10 ? 10 : envRoll; // 1-10
        var typeFate = this.rollEngine.rollFateDice(1)[0];
        var typeRow = this._clampTypeRow(envRow, typeFate);
        var newState = {
            environmentRow: envRow,
            typeRow: typeRow,
            isLost: false
        };
        var typeData = WildernessData_1.wildernessTypes[typeRow - 1];
        var envName = WildernessData_1.wildernessEnvironments[envRow - 1];
        return {
            envFateDice: [0, 0],
            envRoll: envRow,
            environment: envName,
            typeFateDie: typeFate,
            typeRoll: typeRow,
            typeName: typeData.name,
            typeModifier: typeData.modifier,
            isTransition: false,
            previousEnvironment: null,
            isManualSet: false,
            newState: newState,
            text: "Wilderness: ".concat(typeData.name, " ").concat(envName, " (+").concat(typeData.modifier, ")")
        };
    };
    Wilderness.prototype.transition = function (currentState) {
        if (!currentState) {
            return this.initializeRandom();
        }
        var previousEnv = currentState.environmentRow;
        var previousEnvName = WildernessData_1.wildernessEnvironments[previousEnv - 1];
        var envFateDice = this.rollEngine.rollFateDice(2);
        var envOffset = envFateDice[0] + envFateDice[1];
        var newEnvRow = Math.min(Math.max(previousEnv + envOffset, 1), 10); // clamp 1-10
        var typeFate = this.rollEngine.rollFateDice(1)[0];
        var newTypeRow = this._clampTypeRow(newEnvRow, typeFate);
        var newState = {
            environmentRow: newEnvRow,
            typeRow: newTypeRow,
            isLost: currentState.isLost
        };
        var typeData = WildernessData_1.wildernessTypes[newTypeRow - 1];
        var newEnvName = WildernessData_1.wildernessEnvironments[newEnvRow - 1];
        return {
            envFateDice: envFateDice,
            envRoll: newEnvRow,
            environment: newEnvName,
            typeFateDie: typeFate,
            typeRoll: newTypeRow,
            typeName: typeData.name,
            typeModifier: typeData.modifier,
            isTransition: true,
            previousEnvironment: previousEnvName,
            isManualSet: false,
            newState: newState,
            text: "Transition: ".concat(previousEnvName, " -> ").concat(typeData.name, " ").concat(newEnvName, " (+").concat(typeData.modifier, ")")
        };
    };
    Wilderness.prototype._clampTypeRow = function (envRow, fateOffset) {
        var rawType = envRow + fateOffset;
        return Math.min(Math.max(rawType, 1), 10);
    };
    Wilderness.prototype.rollEncounter = function (currentState, hasDangerousTerrain, hasMapOrGuide) {
        var _a;
        if (hasDangerousTerrain === void 0) { hasDangerousTerrain = false; }
        if (hasMapOrGuide === void 0) { hasMapOrGuide = false; }
        var isLost = (_a = currentState === null || currentState === void 0 ? void 0 : currentState.isLost) !== null && _a !== void 0 ? _a : false;
        var dieSize = isLost ? 6 : 10;
        var dangerSkew = hasDangerousTerrain ? -1 : 0;
        var guideSkew = hasMapOrGuide ? 1 : 0;
        var netSkew = dangerSkew + guideSkew;
        var roll;
        var secondRoll;
        var skewUsed;
        if (netSkew > 0) {
            var result = this.rollEngine.rollWithAdvantage(dieSize);
            roll = result; // rollWithAdvantage returns chosenSum directly in current impl? No, wait.
            // Let's check RollEngine.ts. 
            // rollWithAdvantage(dieSize) returns number.
            // Wait, the Dart code uses rollWithAdvantage(1, dieSize) returning object.
            // My TS RollEngine `rollWithAdvantage` returns a number.
            // I need to check if I can get the second roll.
            // Currently RollEngine.ts `rollWithAdvantage` returns just the number.
            // I will just use the number for now.
            skewUsed = 'advantage';
        }
        else if (netSkew < 0) {
            roll = this.rollEngine.rollWithDisadvantage(dieSize);
            skewUsed = 'disadvantage';
        }
        else {
            roll = this.rollEngine.rollDie(dieSize);
            skewUsed = 'straight';
        }
        var index = roll === 10 ? 9 : roll - 1;
        var encounterData = WildernessData_1.wildernessEncounters[index];
        var encounter = encounterData.name;
        var becameLost = false;
        var becameFound = false;
        var newState = undefined;
        if (currentState) {
            if (encounter === 'Destination/Lost' && !currentState.isLost) {
                becameLost = true;
                // Caller decides to apply, but here we return potential new state
                newState = __assign(__assign({}, currentState), { isLost: true });
            }
            else if (encounter === 'River/Road' && currentState.isLost) {
                becameFound = true;
                newState = __assign(__assign({}, currentState), { isLost: false });
            }
            else {
                newState = currentState;
            }
        }
        var text = "Encounter (d".concat(dieSize);
        if (skewUsed !== 'straight')
            text += "@".concat(skewUsed);
        text += "): ".concat(encounter);
        if (becameLost)
            text += ' [LOST]';
        if (becameFound)
            text += ' [FOUND]';
        if (this._requiresFollowUp(encounter))
            text += ' (roll details)';
        return {
            roll: roll,
            secondRoll: secondRoll,
            encounter: encounter,
            requiresFollowUp: this._requiresFollowUp(encounter),
            dieSize: dieSize,
            skewUsed: skewUsed,
            wasLost: isLost,
            becameLost: becameLost,
            becameFound: becameFound,
            isItalic: encounterData.isItalic,
            partialItalic: encounterData.partialItalic,
            newState: newState,
            text: text
        };
    };
    Wilderness.prototype._requiresFollowUp = function (encounter) {
        return ['Natural Hazard', 'Monster', 'Weather', 'Challenge', 'Dungeon', 'Feature'].includes(encounter);
    };
    Wilderness.prototype.rollWeather = function (currentState) {
        var envRow = Math.min(Math.max(currentState.environmentRow, 1), 10);
        var typeRow = Math.min(Math.max(currentState.typeRow, 1), 10);
        var typeData = WildernessData_1.wildernessTypes[typeRow - 1];
        var envSkew = WildernessData_1.wildernessTypes[envRow - 1].skew;
        var typeModifier = typeData.modifier;
        var baseRoll;
        var secondRoll;
        if (envSkew === '+') {
            baseRoll = this.rollEngine.rollWithAdvantage(6);
        }
        else if (envSkew === '-') {
            baseRoll = this.rollEngine.rollWithDisadvantage(6);
        }
        else {
            baseRoll = this.rollEngine.rollDie(6);
        }
        var weatherRow = Math.min(Math.max(baseRoll + typeModifier, 1), 10);
        var weather = WildernessData_1.wildernessWeatherTypes[weatherRow - 1];
        var envName = WildernessData_1.wildernessEnvironments[envRow - 1];
        return {
            baseRoll: baseRoll,
            secondRoll: secondRoll,
            environmentSkew: envSkew,
            typeModifier: typeModifier,
            weatherRow: weatherRow,
            weather: weather,
            environment: envName,
            typeName: typeData.name,
            text: "Weather (".concat(typeData.name, " ").concat(envName, "): ").concat(weather, " (1d6@").concat(envSkew, " + ").concat(typeModifier, " -> ").concat(weatherRow, ")")
        };
    };
    Wilderness.prototype.rollMonsterLevel = function (currentState) {
        var envRow = Math.min(Math.max(currentState.environmentRow, 1), 10);
        var formula = WildernessData_1.wildernessMonsterFormulas[envRow - 1];
        var modifier = formula.modifier;
        var advantageType = formula.advantage;
        var baseRoll;
        var secondRoll;
        if (advantageType === '+') {
            baseRoll = this.rollEngine.rollWithAdvantage(6);
        }
        else if (advantageType === '-') {
            baseRoll = this.rollEngine.rollWithDisadvantage(6);
        }
        else {
            baseRoll = this.rollEngine.rollDie(6);
        }
        var monsterLevel = baseRoll + modifier;
        return {
            baseRoll: baseRoll,
            secondRoll: secondRoll,
            modifier: modifier,
            advantageType: advantageType,
            monsterLevel: monsterLevel,
            text: "Monster Level: ".concat(monsterLevel, " (+").concat(modifier, "@").concat(advantageType, ")")
        };
    };
    Wilderness.prototype.rollNaturalHazard = function () {
        var roll = this.rollEngine.rollDie(10);
        var index = roll === 10 ? 9 : roll - 1;
        var result = WildernessData_1.wildernessNaturalHazards[index];
        return {
            detailType: 'Natural Hazard',
            roll: roll,
            result: result,
            text: "Natural Hazard: ".concat(result)
        };
    };
    Wilderness.prototype.rollFeature = function () {
        var roll = this.rollEngine.rollDie(10);
        var index = roll === 10 ? 9 : roll - 1;
        var result = WildernessData_1.wildernessFeatures[index];
        return {
            detailType: 'Feature',
            roll: roll,
            result: result,
            text: "Feature: ".concat(result)
        };
    };
    return Wilderness;
}());
exports.Wilderness = Wilderness;
