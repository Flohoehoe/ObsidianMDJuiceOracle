"use strict";
/**
 * Static table data for Details generator.
 * Ported from details_data.dart
 *
 * Reference: details.md tables
 */
exports.__esModule = true;
exports.histories = exports.detailModifiers = exports.properties = exports.colorEmoji = exports.colors = void 0;
/**
 * Colors - d10
 */
exports.colors = [
    'Shade Black',
    'Leather Brown',
    'Highlight Yellow',
    'Forest Green',
    'Cobalt Blue',
    'Crimson Red',
    'Royal Violet',
    'Metallic Silver',
    'Midas Gold',
    'Holy White', // 0/10
];
/**
 * Color emoji (for display)
 */
exports.colorEmoji = [
    '⬛',
    '🟫',
    '🟨',
    '🟩',
    '🟦',
    '🟥',
    '🟪',
    '⬜',
    '🟨',
    '⬜', // White
];
/**
 * Properties - d10
 */
exports.properties = [
    'Age',
    'Durability',
    'Familiarity',
    'Power',
    'Quality',
    'Rarity',
    'Size',
    'Style',
    'Value',
    'Weight', // 0/10
];
/**
 * Detail modifiers - d10
 */
exports.detailModifiers = [
    'Negative Emotion',
    'Disfavors PC',
    'Disfavors Thread',
    'Disfavors NPC',
    'History',
    'Property',
    'Favors NPC',
    'Favors Thread',
    'Favors PC',
    'Positive Emotion', // 0/10
];
/**
 * History context - d10
 */
exports.histories = [
    'Backstory',
    'Past Thread',
    'Previous Thread',
    'Past Scene',
    'Previous Scene',
    'Current Thread',
    'Past Action',
    'Current Scene',
    'Previous Action',
    'Current Action', // 0/10
];
