"use strict";
/**
 * Static table data for Name Generator.
 * Ported from name_generator_data.dart
 *
 * Reference: meaning-name-generator.md tables (pages 61-64)
 */
exports.__esModule = true;
exports.patterns = exports.syllables3 = exports.syllables2 = exports.syllables1Alt = exports.syllables1 = void 0;
/**
 * Syllable table (d20) - First column
 * Rows 1-5 have alternate forms: (f)a, (p)e, (v)i, (n)o, (s)u
 * Use the vowel form at the start of a name, consonant form otherwise.
 */
exports.syllables1 = [
    'a',
    'e',
    'i',
    'o',
    'u',
    'de',
    'ka',
    'li',
    'ma',
    'ro',
    'be',
    'da',
    'ki',
    'le',
    'mi',
    'ne',
    'ru',
    'si',
    'ta',
    'to', // 20
];
/**
 * Alternate forms for syllables1 rows 1-5 (consonant + vowel)
 * Used when this syllable is not at the start of the name.
 */
exports.syllables1Alt = [
    'fa',
    'pe',
    'vi',
    'no',
    'su', // 5
];
/**
 * Syllable table (d20) - Second column
 */
exports.syllables2 = [
    'hal',
    'ris',
    'del',
    'mor',
    'bar',
    'net',
    'kel',
    'lim',
    'tur',
    'pen',
    'rond',
    'kay',
    'jam',
    'vash',
    'zab',
    'yos',
    'gran',
    'ched',
    'sark',
    'kic', // 20
];
/**
 * Syllable table (d20) - Third column
 * Rows 1-10: masculine-sounding endings
 * Rows 11-20: feminine-sounding endings
 */
exports.syllables3 = [
    'an',
    'ar',
    'er',
    'ian',
    'ic',
    'in',
    'o',
    'on',
    'or',
    'us',
    'a',
    'aea',
    'aya',
    'elle',
    'ene',
    'ess',
    'ette',
    'ice',
    'id',
    'osa', // 20 - feminine
];
/**
 * Pattern definitions from the instructions
 */
exports.patterns = [
    '12o',
    '12',
    '12',
    '23-o',
    '23-',
    '23-',
    '123-o',
    '123-',
    '123-',
    '111',
    '111',
    '123',
    '12a',
    '12i',
    '23-a',
    '23-i',
    '23+',
    '123-a',
    '123-i',
    '123+', // 20
];
