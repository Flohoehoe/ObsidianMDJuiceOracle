export const senseCategories: { [key: number]: string } = {
    1: 'See',
    2: 'See',
    3: 'See',
    4: 'Hear',
    5: 'Hear',
    6: 'Hear',
    7: 'Smell',
    8: 'Smell',
    9: 'Feel',
    0: 'Feel', // 10 = 0
};

export const seeDetails: string[] = [
    'Broken',    // 1
    'Colorful',  // 2
    'Discarded', // 3
    'Edible',    // 4
    'Liquid',    // 5
    'Natural',   // 6
    'Odd',       // 7
    'Round',     // 8
    'Shiny',     // 9
    'Written',   // 0/10
];

export const hearDetails: string[] = [
    'Dripping',   // 1
    'Fire',       // 2
    'Footsteps',  // 3
    'Growling',   // 4
    'Laughter',   // 5
    'Music',      // 6
    'Scratching', // 7
    'Silence',    // 8
    'Talking',    // 9
    'Wind',       // 0/10
];

export const smellDetails: string[] = [
    'Alcohol', // 1
    'Blood',   // 2
    'Smoke',   // 3
    'Cooking', // 4
    'Decay',   // 5
    'Dust',    // 6
    'Flowers', // 7
    'Leather', // 8
    'Oil',     // 9
    'Soil',    // 0/10
];

export const feelDetails: string[] = [
    'Cold',     // 1
    'Damp',     // 2
    'Flexible', // 3
    'Furry',    // 4
    'Rough',    // 5
    'Sharp',    // 6
    'Slippery', // 7
    'Smooth',   // 8
    'Sticky',   // 9
    'Warm',     // 0/10
];

export const whereLocations: string[] = [
    'Above',            // 1
    'Behind',           // 2
    'In Front',         // 3
    'In The Air',       // 4
    'In The Distance',  // 5
    'In The Next Room', // 6
    'In The Shadows',   // 7
    'Next To You',      // 8
    'On The Ground',    // 9
    'Under',            // 0/10
];

export const negativeEmotions: string[] = [
    'Despair',    // 1
    'Panic',      // 2
    'Fear',       // 3
    'Disgust',    // 4
    'Anger',      // 5
    'Sadness',    // 6
    'Arrogance',  // 7
    'Confusion',  // 8
    'Apathy',     // 9
    'Deja Vu',    // 0/10
];

export const positiveEmotions: string[] = [
    'Hope',         // 1
    'Relief',       // 2
    'Courage',      // 3
    'Desire',       // 4
    'Calm',         // 5
    'Joy',          // 6
    'Selflessness', // 7
    'Clarity',      // 8
    'Nostalgia',    // 9
    'Awe',          // 0/10
];

export const causes: string[] = [
    'help is on the way',          // 1
    'it is getting closer',        // 2
    'it may be valuable',          // 3
    'of a childhood event',        // 4
    'of a recent memory',          // 5
    'the source is unknown',       // 6
    'then it is suddenly gone',    // 7
    'you recognize it',            // 8
    'you were warned about it',    // 9
    "you weren't expecting it",    // 0/10
];
