"use strict";
/**
 * Static table data for Dungeon Generator.
 * Ported from dungeon_data.dart
 *
 * Reference: Dungeon tables from juice-oracle docs
 */
exports.__esModule = true;
exports.dungeonFeatureTypes = exports.dungeonTrapSubjects = exports.dungeonTrapActions = exports.dungeonMonsterAbilities = exports.dungeonMonsterDescriptors = exports.dungeonEncounterTypes = exports.dungeonSubjects = exports.dungeonDescriptions = exports.dungeonTypes = exports.dungeonRoomConditions = exports.dungeonPassageTypes = exports.dungeonAreaTypes = void 0;
/**
 * Next Area results - d10
 * Disadvantage = Sprawling, Branching Dungeons
 * Advantage = Interconnected Dungeons with many Exits
 */
exports.dungeonAreaTypes = [
    'Passage',
    'Small Chamber: 3 Doors',
    'Large Chamber: 3 Doors',
    'Small Chamber: 2 Doors',
    'Small Chamber: 1 Door',
    'Locked Door',
    'Known / Expected',
    'Exit / Stairs',
    'Connection to Previous Area',
    'Passage', // 0/10
];
/**
 * Passage details - d10
 * Die Size: d6 = Linear Dungeons, d10 = Branching Dungeons
 * Skew: Disadvantage = Smaller Dungeons, Advantage = Larger Dungeons
 */
exports.dungeonPassageTypes = [
    'Dead End',
    'Narrow Crawlspace',
    'Bridge',
    'Long',
    'Wide',
    'Expected',
    'Right Angle Turn',
    'Side Passage',
    '3-Way Intersection',
    '4-Way Intersection', // 0/10
];
/**
 * Room condition - d10
 * Die Size: d6 = Unoccupied, d10 = Occupied
 * Skew: Disadvantage = Worse Conditions, Advantage = Better Conditions
 */
exports.dungeonRoomConditions = [
    'Partially Collapsed',
    'Holes in Floor',
    'Flooded',
    'Ashes / Burned',
    'Damaged',
    'Expected',
    'Stripped Bare',
    'Used as Campsite',
    'Converted to Other Use',
    'Pristine', // 0/10
];
/**
 * Dungeon types - d10 (from natural-hazard-feature-dungeon.md)
 * Format: "[Dungeon] of the [Description] [Subject]"
 */
exports.dungeonTypes = [
    'Catacombs',
    'Cavern',
    'Crypt',
    'Fortress',
    'Hideout',
    'Lair',
    'Mine',
    'Ruins',
    'Sanctuary',
    'Temple', // 0/10
];
/**
 * Dungeon name descriptions - d10 (from natural-hazard-feature-dungeon.md)
 */
exports.dungeonDescriptions = [
    'Bloodstained',
    'Chaotic',
    'Endless',
    'Fallen',
    'Forbidden',
    'Forgotten',
    'Shattered',
    'Shrouded',
    'Silent',
    'Unknown', // 0/10
];
/**
 * Dungeon name subjects - d10 (from natural-hazard-feature-dungeon.md)
 */
exports.dungeonSubjects = [
    'Blades',
    'Blight',
    'Darkness',
    'Fury',
    'Lies',
    'Madness',
    'Mist',
    'Prophecy',
    'Runes',
    'Terror', // 0/10
];
// ============ DUNGEON ENCOUNTER TABLES ============
/**
 * Dungeon encounter types - d10
 * Die Size: d6 = Lingering (10+ min in unsafe area), d10 = First entry
 * Skew: Advantage = Better Encounters, Disadvantage = Worse Encounters
 */
exports.dungeonEncounterTypes = [
    'Monster',
    'Natural Hazard',
    'Challenge',
    'Immersion',
    'Safety',
    'Known',
    'Trap',
    'Feature',
    'Key',
    'Treasure', // 0/10
];
/**
 * Monster descriptors - Column 1 of Monster table (d10)
 */
exports.dungeonMonsterDescriptors = [
    'Agile',
    'Beast',
    'Clothed',
    'Composite',
    'Decayed',
    'Elemental',
    'Inscribed',
    'Intimidating',
    'Levitating',
    'Nightmarish', // 0/10
];
/**
 * Monster special abilities - Column 2 of Monster table (d10)
 */
exports.dungeonMonsterAbilities = [
    'Climb',
    'Detect',
    'Drain',
    'Entangle',
    'Illusion',
    'Immune',
    'Magic',
    'Paralyze',
    'Pierce',
    'Ranged', // 0/10
];
/**
 * Trap actions - Column 1 of Trap table (d10)
 */
exports.dungeonTrapActions = [
    'Ambush',
    'Collapse',
    'Divert',
    'Imitate',
    'Lure',
    'Obscure',
    'Summon',
    'Surprise',
    'Surround',
    'Trigger', // 0/10
];
/**
 * Trap subjects - Column 2 of Trap table (d10)
 */
exports.dungeonTrapSubjects = [
    'Alarm',
    'Barrier',
    'Decay',
    'Denizen',
    'Fall',
    'Fire',
    'Light',
    'Path',
    'Poison',
    'Projectile', // 0/10
];
/**
 * Feature types - d10
 */
exports.dungeonFeatureTypes = [
    'Library',
    'Mural',
    'Mushrooms',
    'Prison',
    'Runes',
    'Shrine',
    'Storage',
    'Vault',
    'Well',
    'Workshop', // 0/10
];
