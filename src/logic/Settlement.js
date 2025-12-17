"use strict";
exports.__esModule = true;
exports.Settlement = exports.SettlementType = void 0;
var RollEngine_1 = require("./RollEngine");
var DetailsGenerator_1 = require("./DetailsGenerator");
var RandomEvent_1 = require("./RandomEvent");
var NpcAction_1 = require("./NpcAction");
var NameGenerator_1 = require("./NameGenerator");
var SettlementData_1 = require("../data/SettlementData");
var SettlementType;
(function (SettlementType) {
    SettlementType["Village"] = "village";
    SettlementType["City"] = "city";
})(SettlementType = exports.SettlementType || (exports.SettlementType = {}));
var Settlement = /** @class */ (function () {
    function Settlement() {
        this.rollEngine = new RollEngine_1.RollEngine();
        this.details = new DetailsGenerator_1.DetailsGenerator();
        this.randomEvent = new RandomEvent_1.RandomEvent();
        this.npcAction = new NpcAction_1.NpcAction();
        this.nameGenerator = new NameGenerator_1.NameGenerator();
    }
    Object.defineProperty(Settlement, "namePrefixes", {
        // Static accessors for data
        get: function () { return SettlementData_1.settlementNamePrefixes; },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(Settlement, "nameSuffixes", {
        get: function () { return SettlementData_1.settlementNameSuffixes; },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(Settlement, "establishments", {
        get: function () { return SettlementData_1.settlementEstablishments; },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(Settlement, "establishmentDescriptions", {
        get: function () { return SettlementData_1.settlementEstablishmentDescriptions; },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(Settlement, "artisans", {
        get: function () { return SettlementData_1.settlementArtisans; },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(Settlement, "artisanDescriptions", {
        get: function () { return SettlementData_1.settlementArtisanDescriptions; },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(Settlement, "news", {
        get: function () { return SettlementData_1.settlementNews; },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(Settlement, "newsDescriptions", {
        get: function () { return SettlementData_1.settlementNewsDescriptions; },
        enumerable: false,
        configurable: true
    });
    Settlement.prototype.generateName = function () {
        var prefixRoll = this.rollEngine.rollDie(10);
        var suffixRoll = this.rollEngine.rollDie(10);
        var prefix = SettlementData_1.settlementNamePrefixes[prefixRoll === 10 ? 9 : prefixRoll - 1];
        var suffix = SettlementData_1.settlementNameSuffixes[suffixRoll === 10 ? 9 : suffixRoll - 1];
        var name = "".concat(prefix).concat(suffix);
        return {
            prefixRoll: prefixRoll,
            prefix: prefix,
            suffixRoll: suffixRoll,
            suffix: suffix,
            name: name,
            text: "Settlement: ".concat(name)
        };
    };
    Settlement.prototype.rollEstablishment = function (isVillage) {
        if (isVillage === void 0) { isVillage = false; }
        var dieSize = isVillage ? 6 : 10;
        var roll = this.rollEngine.rollDie(dieSize);
        var index = roll === dieSize ? dieSize - 1 : roll - 1;
        var establishment = SettlementData_1.settlementEstablishments[index];
        var description = SettlementData_1.settlementEstablishmentDescriptions[establishment];
        // If artisan, roll on artisan table
        var artisan;
        var artisanRoll;
        var artisanDescription;
        if (establishment === 'Artisan') {
            artisanRoll = this.rollEngine.rollDie(10);
            var artisanIndex = artisanRoll === 10 ? 9 : artisanRoll - 1;
            artisan = SettlementData_1.settlementArtisans[artisanIndex];
            artisanDescription = SettlementData_1.settlementArtisanDescriptions[artisan];
            establishment = "".concat(artisan, " (Artisan)");
        }
        var text = "Establishment (d".concat(dieSize, "): ").concat(establishment);
        if (artisan) {
            text += " [Artisan: ".concat(artisan, "]");
        }
        return {
            detailType: 'Establishment',
            roll: roll,
            result: establishment,
            subRoll: artisanRoll,
            subResult: artisan,
            description: artisanDescription || description,
            dieSize: dieSize,
            text: text
        };
    };
    Settlement.prototype.rollArtisan = function () {
        var roll = this.rollEngine.rollDie(10);
        var index = roll === 10 ? 9 : roll - 1;
        var artisan = SettlementData_1.settlementArtisans[index];
        var description = SettlementData_1.settlementArtisanDescriptions[artisan];
        return {
            detailType: 'Artisan',
            roll: roll,
            result: artisan,
            description: description,
            text: "Artisan: ".concat(artisan)
        };
    };
    Settlement.prototype.rollNews = function () {
        var roll = this.rollEngine.rollDie(10);
        var index = roll === 10 ? 9 : roll - 1;
        var newsItem = SettlementData_1.settlementNews[index];
        var description = SettlementData_1.settlementNewsDescriptions[newsItem];
        return {
            detailType: 'News',
            roll: roll,
            result: newsItem,
            description: description,
            text: "News: ".concat(newsItem)
        };
    };
    Settlement.prototype.rollEstablishmentCount = function (type) {
        var dice = [this.rollEngine.rollDie(6), this.rollEngine.rollDie(6)];
        var count;
        var skewUsed;
        if (type === SettlementType.Village) {
            // Disadvantage: take lower
            count = dice[0] < dice[1] ? dice[0] : dice[1];
            skewUsed = '@- (disadvantage)';
        }
        else {
            // Advantage: take higher
            count = dice[0] > dice[1] ? dice[0] : dice[1];
            skewUsed = '@+ (advantage)';
        }
        return {
            count: count,
            dice: dice,
            settlementType: type,
            skewUsed: skewUsed,
            text: "Establishments: ".concat(count, " (").concat(skewUsed, ")")
        };
    };
    Settlement.prototype.generateEstablishments = function (type) {
        var countResult = this.rollEstablishmentCount(type);
        var isVillage = type === SettlementType.Village;
        var establishments = [];
        for (var i = 0; i < countResult.count; i++) {
            establishments.push(this.rollEstablishment(isVillage));
        }
        var estList = establishments.map(function (e) { return e.result; }).join(', ');
        return {
            countResult: countResult,
            establishments: establishments,
            text: "Establishments (".concat(countResult.count, "): ").concat(estList)
        };
    };
    Settlement.prototype.generateFull = function () {
        var name = this.generateName();
        var establishment = this.rollEstablishment();
        var news = this.rollNews();
        return {
            name: name,
            establishment: establishment,
            news: news,
            text: "".concat(name.name, "\n  Has: ").concat(establishment.result, "\n  News: ").concat(news.result)
        };
    };
    Settlement.prototype.generateVillage = function () {
        var name = this.generateName();
        var establishments = this.generateEstablishments(SettlementType.Village);
        var news = this.rollNews();
        var buffer = [];
        buffer.push("Village: ".concat(name.name));
        buffer.push("Establishments (".concat(establishments.countResult.count, "):"));
        for (var _i = 0, _a = establishments.establishments; _i < _a.length; _i++) {
            var est = _a[_i];
            buffer.push("  \u2022 ".concat(est.result));
        }
        buffer.push("News: ".concat(news.result));
        return {
            settlementType: SettlementType.Village,
            name: name,
            establishments: establishments,
            news: news,
            text: buffer.join('\n')
        };
    };
    Settlement.prototype.generateCity = function () {
        var name = this.generateName();
        var establishments = this.generateEstablishments(SettlementType.City);
        var news = this.rollNews();
        var buffer = [];
        buffer.push("City: ".concat(name.name));
        buffer.push("Establishments (".concat(establishments.countResult.count, "):"));
        for (var _i = 0, _a = establishments.establishments; _i < _a.length; _i++) {
            var est = _a[_i];
            buffer.push("  \u2022 ".concat(est.result));
        }
        buffer.push("News: ".concat(news.result));
        return {
            settlementType: SettlementType.City,
            name: name,
            establishments: establishments,
            news: news,
            text: buffer.join('\n')
        };
    };
    // Quest dependency methods
    Settlement.prototype.generateEstablishmentName = function () {
        var colorResult = this.details.generate('color');
        var objectResult = this.randomEvent.generate('object');
        // Extract just the color name (without the full description)
        var colorParts = colorResult.result.split(' ');
        var shortColor = colorParts.length > 0 ? colorParts[0] : colorResult.result;
        var name = "The ".concat(shortColor, " ").concat(objectResult.result);
        return {
            colorRoll: colorResult.roll,
            color: colorResult.result,
            shortColor: shortColor,
            colorEmoji: colorResult.emoji || '',
            objectRoll: objectResult.roll,
            object: objectResult.result,
            name: name,
            text: "Establishment: ".concat(colorResult.emoji || '', " ").concat(name)
        };
    };
    Settlement.prototype.generateProperties = function () {
        var prop1 = this.details.generate('property');
        var prop2 = this.details.generate('property');
        return {
            property1: prop1,
            property2: prop2,
            text: "Properties: ".concat(prop1.intensityDescription, " ").concat(prop1.property, " + ").concat(prop2.intensityDescription, " ").concat(prop2.property)
        };
    };
    Settlement.prototype.generateSimpleNpc = function (needSkew) {
        if (needSkew === void 0) { needSkew = 'none'; }
        var nameResult = this.nameGenerator.generateName();
        var profileResult = this.npcAction.generateProfile();
        return {
            name: nameResult,
            profile: profileResult,
            text: "".concat(nameResult.name, ": ").concat(profileResult.personality, ", ").concat(profileResult.need, ", ").concat(profileResult.motive)
        };
    };
    return Settlement;
}());
exports.Settlement = Settlement;
