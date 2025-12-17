"use strict";
exports.__esModule = true;
exports.npcItalicFocuses = exports.npcCombatActions = exports.npcActions = exports.npcMotives = exports.npcNeeds = exports.npcPersonalities = void 0;
exports.npcPersonalities = [
    'Cautious',
    'Curious',
    'Careless',
    'Organized',
    'Reserved',
    'Outgoing',
    'Critical',
    'Compassionate',
    'Confident',
    'Sensitive', // 0/10
];
exports.npcNeeds = [
    'Sustenance',
    'Shelter',
    'Recovery',
    'Security',
    'Stability',
    'Friendship',
    'Acceptance',
    'Status',
    'Recognition',
    'Fulfillment', // 0/10
];
exports.npcMotives = [
    'History',
    'Family',
    'Experience',
    'Flaws',
    'Reputation',
    'Superiors',
    'Wealth',
    'Equipment',
    'Treasure',
    'Focus', // 0/10 (italic - context)
];
exports.npcActions = [
    'Ambiguous Action',
    'Talks',
    'Continues',
    'Act: PC Interest',
    'Next Most Logical',
    'Gives Something',
    'End Encounter',
    'Act: Self Interest',
    'Takes Something',
    'Enters Combat', // 0/10
];
exports.npcCombatActions = [
    'Defend',
    'Shift Focus',
    'Seize',
    'Intimidate',
    'Advantage',
    'Coordinate',
    'Lure',
    'Destroy',
    'Precision',
    'Power', // 0/10
];
exports.npcItalicFocuses = new Set([
    'Monster', 'Event', 'Environment', 'Person', 'Location', 'Object'
]);
