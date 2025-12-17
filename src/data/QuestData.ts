export const questObjectives: string[] = [
    'Defeat',   // 1
    'Protect',  // 2
    'Rescue',   // 3
    'Recover',  // 4
    'Discover', // 5
    'Escort',   // 6
    'Gather',   // 7
    'Deliver',  // 8
    'Craft',    // 9
    'Compete',  // 10
];

export const questDescriptions: string[] = [
    'Ancient',     // 1
    'Colorful',    // 2 (italic - sub-roll on colors)
    'Cunning',     // 3
    'Dangerous',   // 4
    'Epic',        // 5
    'Forbidden',   // 6
    'Heroic',      // 7
    'Lost',        // 8
    'Mysterious',  // 9
    'Sacred',      // 10
];

export const questFocuses: string[] = [
    'Monster',     // 1 (italic)
    'Event',       // 2 (italic)
    'Environment', // 3 (italic)
    'Person',      // 4 (italic)
    'Location',    // 5 (italic)
    'Object',      // 6 (italic)
    'Settlement',  // 7
    'Treasure',    // 8
    'Information', // 9
    'Glory',       // 10
];

export const questPrepositions: string[] = [
    'for',     // 1
    'from',    // 2
    'in',      // 3
    'of',      // 4
    'to',      // 5
    'with',    // 6
    'against', // 7
    'about',   // 8
    'through', // 9
    'beyond',  // 10
];

export const questLocations: string[] = [
    'Dungeon Feature',    // 1 (italic)
    'Dungeon',            // 2 (italic)
    'Environment',        // 3 (italic)
    'Event',              // 4 (italic)
    'Natural Hazard',     // 5 (italic)
    'Settlement',         // 6 (italic)
    'Wilderness Feature', // 7 (italic)
    'Castle',             // 8
    'Temple',             // 9
    'Tower',              // 10
];

// Sets of italicized entries that require sub-rolls
export const italicDescriptions = new Set<string>(['Colorful']);

export const italicFocuses = new Set<string>([
    'Monster',
    'Event',
    'Environment',
    'Person',
    'Location',
    'Object'
]);

export const italicLocations = new Set<string>([
    'Dungeon Feature',
    'Dungeon',
    'Environment',
    'Event',
    'Natural Hazard',
    'Settlement',
    'Wilderness Feature'
]);
