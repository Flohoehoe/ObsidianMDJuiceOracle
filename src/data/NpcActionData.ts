export const npcPersonalities: string[] = [
    'Cautious',      // 1
    'Curious',       // 2
    'Careless',      // 3
    'Organized',     // 4
    'Reserved',      // 5
    'Outgoing',      // 6
    'Critical',      // 7
    'Compassionate', // 8
    'Confident',     // 9
    'Sensitive',     // 0/10
];

export const npcNeeds: string[] = [
    'Sustenance',   // 1
    'Shelter',      // 2
    'Recovery',     // 3
    'Security',     // 4
    'Stability',    // 5
    'Friendship',   // 6
    'Acceptance',   // 7
    'Status',       // 8
    'Recognition',  // 9
    'Fulfillment',  // 0/10
];

export const npcMotives: string[] = [
    'History',      // 1 (italic in original - past)
    'Family',       // 2
    'Experience',   // 3
    'Flaws',        // 4
    'Reputation',   // 5
    'Superiors',    // 6
    'Wealth',       // 7
    'Equipment',    // 8
    'Treasure',     // 9
    'Focus',        // 0/10 (italic - context)
];

export const npcActions: string[] = [
    'Ambiguous Action', // 1
    'Talks',            // 2
    'Continues',        // 3
    'Act: PC Interest', // 4
    'Next Most Logical',// 5
    'Gives Something',  // 6
    'End Encounter',    // 7
    'Act: Self Interest',// 8
    'Takes Something',  // 9
    'Enters Combat',    // 0/10
];

export const npcCombatActions: string[] = [
    'Defend',      // 1
    'Shift Focus', // 2
    'Seize',       // 3
    'Intimidate',  // 4
    'Advantage',   // 5
    'Coordinate',  // 6
    'Lure',        // 7
    'Destroy',     // 8
    'Precision',   // 9
    'Power',       // 0/10
];

export const npcItalicFocuses: Set<string> = new Set([
    'Monster', 'Event', 'Environment', 'Person', 'Location', 'Object'
]);
