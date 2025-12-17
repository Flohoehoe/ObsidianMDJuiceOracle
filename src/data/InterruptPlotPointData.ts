export const categories: { [key: number]: string } = {
    1: 'Action',
    2: 'Action',
    3: 'Tension',
    4: 'Tension',
    5: 'Mystery',
    6: 'Mystery',
    7: 'Social',
    8: 'Social',
    9: 'Personal',
    0: 'Personal', // 10 = 0
};

export const actionEvents: string[] = [
    'Abduction',    // 1
    'Barrier',      // 2
    'Battle',       // 3
    'Chase',        // 4
    'Collateral',   // 5
    'Crash',        // 6
    'Culmination',  // 7
    'Distraction',  // 8
    'Harm',         // 9
    'Intensify',    // 0/10
];

export const tensionEvents: string[] = [
    'Choice',       // 1
    'Depletion',    // 2
    'Enemy',        // 3
    'Intimidation', // 4
    'Night',        // 5
    'Public',       // 6
    'Recurrence',   // 7
    'Remote',       // 8
    'Shady',        // 9
    'Trapped',      // 0/10
];

export const mysteryEvents: string[] = [
    'Alternate',     // 1
    'Behavior',      // 2
    'Connected',     // 3
    'Information',   // 4
    'Intercept',     // 5
    'Lucky',         // 6
    'Reappearance',  // 7
    'Revelation',    // 8
    'Secret',        // 9
    'Source',        // 0/10
];

export const socialEvents: string[] = [
    'Agreement',      // 1
    'Gathering',      // 2
    'Government',     // 3
    'Inadequate',     // 4
    'Injustice',      // 5
    'Misbehave',      // 6
    'Outcast',        // 7
    'Outside',        // 8
    'Reinforcements', // 9
    'Savior',         // 0/10
];

export const personalEvents: string[] = [
    'Animosity',   // 1
    'Connection',  // 2
    'Dependent',   // 3
    'Ethical',     // 4
    'Flee',        // 5
    'Friend',      // 6
    'Help',        // 7
    'Home',        // 8
    'Humiliation', // 9
    'Offer',       // 0/10
];
