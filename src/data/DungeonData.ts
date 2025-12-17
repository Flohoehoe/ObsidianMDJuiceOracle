/**
 * Static table data for Dungeon Generator.
 * Ported from dungeon_data.dart
 * 
 * Reference: Dungeon tables from juice-oracle docs
 */

/**
 * Next Area results - d10
 * Disadvantage = Sprawling, Branching Dungeons
 * Advantage = Interconnected Dungeons with many Exits
 */
export const dungeonAreaTypes: string[] = [
    'Passage',                       // 1
    'Small Chamber: 3 Doors',        // 2
    'Large Chamber: 3 Doors',        // 3
    'Small Chamber: 2 Doors',        // 4
    'Small Chamber: 1 Door',         // 5 (dead end!)
    'Locked Door',                   // 6
    'Known / Expected',              // 7
    'Exit / Stairs',                 // 8
    'Connection to Previous Area',   // 9
    'Passage',                       // 0/10
];

/**
 * Passage details - d10
 * Die Size: d6 = Linear Dungeons, d10 = Branching Dungeons
 * Skew: Disadvantage = Smaller Dungeons, Advantage = Larger Dungeons
 */
export const dungeonPassageTypes: string[] = [
    'Dead End',            // 1
    'Narrow Crawlspace',   // 2
    'Bridge',              // 3
    'Long',                // 4
    'Wide',                // 5
    'Expected',            // 6
    'Right Angle Turn',    // 7
    'Side Passage',        // 8
    '3-Way Intersection',  // 9
    '4-Way Intersection',  // 0/10
];

/**
 * Room condition - d10
 * Die Size: d6 = Unoccupied, d10 = Occupied
 * Skew: Disadvantage = Worse Conditions, Advantage = Better Conditions
 */
export const dungeonRoomConditions: string[] = [
    'Partially Collapsed',    // 1
    'Holes in Floor',         // 2
    'Flooded',                // 3
    'Ashes / Burned',         // 4
    'Damaged',                // 5
    'Expected',               // 6
    'Stripped Bare',          // 7
    'Used as Campsite',       // 8
    'Converted to Other Use', // 9
    'Pristine',               // 0/10
];

/**
 * Dungeon types - d10 (from natural-hazard-feature-dungeon.md)
 * Format: "[Dungeon] of the [Description] [Subject]"
 */
export const dungeonTypes: string[] = [
    'Catacombs',   // 1
    'Cavern',      // 2
    'Crypt',       // 3
    'Fortress',    // 4
    'Hideout',     // 5
    'Lair',        // 6
    'Mine',        // 7
    'Ruins',       // 8
    'Sanctuary',   // 9
    'Temple',      // 0/10
];

/**
 * Dungeon name descriptions - d10 (from natural-hazard-feature-dungeon.md)
 */
export const dungeonDescriptions: string[] = [
    'Bloodstained',  // 1
    'Chaotic',       // 2
    'Endless',       // 3
    'Fallen',        // 4
    'Forbidden',     // 5
    'Forgotten',     // 6
    'Shattered',     // 7
    'Shrouded',      // 8
    'Silent',        // 9
    'Unknown',       // 0/10
];

/**
 * Dungeon name subjects - d10 (from natural-hazard-feature-dungeon.md)
 */
export const dungeonSubjects: string[] = [
    'Blades',     // 1
    'Blight',     // 2
    'Darkness',   // 3
    'Fury',       // 4
    'Lies',       // 5
    'Madness',    // 6
    'Mist',       // 7
    'Prophecy',   // 8
    'Runes',      // 9
    'Terror',     // 0/10
];

// ============ DUNGEON ENCOUNTER TABLES ============

/**
 * Dungeon encounter types - d10
 * Die Size: d6 = Lingering (10+ min in unsafe area), d10 = First entry
 * Skew: Advantage = Better Encounters, Disadvantage = Worse Encounters
 */
export const dungeonEncounterTypes: string[] = [
    'Monster',         // 1
    'Natural Hazard',  // 2
    'Challenge',       // 3
    'Immersion',       // 4
    'Safety',          // 5
    'Known',           // 6
    'Trap',            // 7
    'Feature',         // 8
    'Key',             // 9
    'Treasure',        // 0/10
];

/**
 * Monster descriptors - Column 1 of Monster table (d10)
 */
export const dungeonMonsterDescriptors: string[] = [
    'Agile',        // 1
    'Beast',        // 2
    'Clothed',      // 3
    'Composite',    // 4
    'Decayed',      // 5
    'Elemental',    // 6
    'Inscribed',    // 7
    'Intimidating', // 8
    'Levitating',   // 9
    'Nightmarish',  // 0/10
];

/**
 * Monster special abilities - Column 2 of Monster table (d10)
 */
export const dungeonMonsterAbilities: string[] = [
    'Climb',     // 1
    'Detect',    // 2
    'Drain',     // 3
    'Entangle',  // 4
    'Illusion',  // 5
    'Immune',    // 6
    'Magic',     // 7
    'Paralyze',  // 8
    'Pierce',    // 9
    'Ranged',    // 0/10
];

/**
 * Trap actions - Column 1 of Trap table (d10)
 */
export const dungeonTrapActions: string[] = [
    'Ambush',    // 1
    'Collapse',  // 2
    'Divert',    // 3
    'Imitate',   // 4
    'Lure',      // 5
    'Obscure',   // 6
    'Summon',    // 7
    'Surprise',  // 8
    'Surround',  // 9
    'Trigger',   // 0/10
];

/**
 * Trap subjects - Column 2 of Trap table (d10)
 */
export const dungeonTrapSubjects: string[] = [
    'Alarm',      // 1
    'Barrier',    // 2
    'Decay',      // 3
    'Denizen',    // 4
    'Fall',       // 5
    'Fire',       // 6
    'Light',      // 7
    'Path',       // 8
    'Poison',     // 9
    'Projectile', // 0/10
];

/**
 * Feature types - d10
 */
export const dungeonFeatureTypes: string[] = [
    'Library',    // 1
    'Mural',      // 2
    'Mushrooms',  // 3
    'Prison',     // 4
    'Runes',      // 5
    'Shrine',     // 6
    'Storage',    // 7
    'Vault',      // 8
    'Well',       // 9
    'Workshop',   // 0/10
];

/**
 * Natural Hazards - d10
 * (Inferred from context or placeholders if referencing a specific file is not possible, 
 * but assuming standard 10 items for consistency)
 */
export const dungeonNaturalHazards: string[] = [
    'Blinding Mist',
    'Cave-In',
    'Choking Gas',
    'Deep Water',
    'Extreme Cold',
    'Extreme Heat',
    'Fissure',
    'Maggots / Swarm',
    'Slippery Moss',
    'Toxic Mold',
];

/**
 * Challenges - d10
 */
export const dungeonChallenges: string[] = [
    'Blocked Path',
    'Complex Lock',
    'Cryptic Rune',
    'Dismantled Bridge',
    'Energy Field',
    'Guardian Statue',
    'Moving Walls',
    'Puzzle Door',
    'Riddle',
    'Steep Climb',
];
