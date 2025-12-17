"use strict";
exports.__esModule = true;
exports.wildernessFeatures = exports.wildernessNaturalHazards = exports.wildernessMonsterFormulas = exports.wildernessWeatherTypes = exports.wildernessEncounters = exports.wildernessTypes = exports.wildernessEnvironments = void 0;
exports.wildernessEnvironments = [
    'Arctic',
    'Mountains',
    'Cavern',
    'Hills',
    'Grassland',
    'Forest',
    'Swamp',
    'Water',
    'Coast',
    'Desert', // 10
];
exports.wildernessTypes = [
    { modifier: 0, name: 'Snowy', skew: '-' },
    { modifier: 2, name: 'Rocky', skew: '-' },
    { modifier: 3, name: 'Expansive', skew: '0' },
    { modifier: 2, name: 'Windy', skew: '-' },
    { modifier: 4, name: 'Scrub', skew: '0' },
    { modifier: 3, name: 'Tropical', skew: '0' },
    { modifier: 1, name: 'Dark', skew: '+' },
    { modifier: 3, name: 'Exotic', skew: '+' },
    { modifier: 4, name: 'Sandy', skew: '0' },
    { modifier: 4, name: 'Arid', skew: '+' }, // 10
];
exports.wildernessEncounters = [
    { name: 'Natural Hazard', isItalic: true },
    { name: 'Monster', isItalic: true },
    { name: 'Weather', isItalic: true },
    { name: 'Challenge', isItalic: true },
    { name: 'Dungeon', isItalic: true },
    { name: 'River/Road', isItalic: false },
    { name: 'Feature', isItalic: true },
    { name: 'Settlement/Camp', isItalic: true, partialItalic: 'Settlement' },
    { name: 'Advance Plot', isItalic: false },
    { name: 'Destination/Lost', isItalic: false }, // 10
];
exports.wildernessWeatherTypes = [
    'Blizzard',
    'Snow Flurries',
    'Freezing Cold',
    'Thunder Storm',
    'Heavy Rain',
    'Light Rain',
    'Heavy Clouds',
    'High Winds',
    'Clear Skies',
    'Scorching Heat', // 10
];
exports.wildernessMonsterFormulas = [
    { modifier: 0, advantage: '-' },
    { modifier: 0, advantage: '0' },
    { modifier: 1, advantage: '-' },
    { modifier: 1, advantage: '0' },
    { modifier: 3, advantage: '-' },
    { modifier: 2, advantage: '0' },
    { modifier: 3, advantage: '+' },
    { modifier: 3, advantage: '0' },
    { modifier: 4, advantage: '-' },
    { modifier: 4, advantage: '+' }, // 10: Desert +4@+
];
exports.wildernessNaturalHazards = [
    'Creature Tracks',
    'Dust Storm',
    'Flood',
    'Fog',
    'Rockslide',
    'Unstable Ground',
    'Crevice',
    'Escarpment',
    'River Crossing',
    'Thick Plants', // 10
];
exports.wildernessFeatures = [
    'Bones',
    'Cairn',
    'Chasm',
    'Circle',
    'Spring',
    'Grave',
    'Monument',
    'Tower',
    'Tree',
    'Well', // 10
];
