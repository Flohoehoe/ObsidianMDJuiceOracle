import { RollEngine } from './RollEngine';
import { syllables1, syllables1Alt, syllables2, syllables3, patterns } from '../data/NameGeneratorData';

export enum NameStyle {
    Neutral = 'Neutral',
    Masculine = 'Masculine',
    Feminine = 'Feminine',
}

export enum NameMethod {
    Simple = 'Simple (3d20)',
    Column1 = 'Column 1 Only',
    Pattern = 'Pattern',
}

export class NameGenerator {
    private rollEngine: RollEngine;

    constructor() {
        this.rollEngine = new RollEngine();
    }

    /**
     * Generate a random name using the Simple Method (3d20).
     * Rolls on columns 1, 2, and 3 for a straightforward random name.
     */
    generateSimple(): string {
        const roll1 = this.rollEngine.rollDie(20);
        const roll2 = this.rollEngine.rollDie(20);
        const roll3 = this.rollEngine.rollDie(20);

        const syl1 = syllables1[roll1 - 1];
        const syl2 = syllables2[roll2 - 1];
        const syl3 = syllables3[roll3 - 1];

        const name = `${syl1}${syl2}${syl3}`;
        return this._capitalize(name);
    }

    /**
     * Generate a name using only Column 1 (3 times).
     * Alternative simple method from the instructions.
     */
    generateColumn1Only(): string {
        const roll1 = this.rollEngine.rollDie(20);
        const roll2 = this.rollEngine.rollDie(20);
        const roll3 = this.rollEngine.rollDie(20);

        // First syllable uses vowel form if 1-5
        const syl1 = syllables1[roll1 - 1];
        // Second and third syllables use consonant form if 1-5
        const syl2 = roll2 <= 5 ? syllables1Alt[roll2 - 1] : syllables1[roll2 - 1];
        const syl3 = roll3 <= 5 ? syllables1Alt[roll3 - 1] : syllables1[roll3 - 1];

        const name = `${syl1}${syl2}${syl3}`;
        return this._capitalize(name);
    }

    /**
     * Generate a name using the Pattern Method.
     * @param style The style/tendency (Neutral, Masculine, Feminine)
     */
    generatePattern(style: NameStyle = NameStyle.Neutral): string {
        let patternRoll: number;

        switch (style) {
            case NameStyle.Masculine:
                patternRoll = this.rollEngine.rollWithDisadvantage(20);
                break;
            case NameStyle.Feminine:
                patternRoll = this.rollEngine.rollWithAdvantage(20);
                break;
            default:
                patternRoll = this.rollEngine.rollDie(20);
                break;
        }

        return this._generateFromPattern(patternRoll);
    }

    private _generateFromPattern(patternRoll: number): string {
        const pattern = patterns[Math.max(0, Math.min(19, patternRoll - 1))];
        let syllables: string[] = [];
        let suffix = '';

        // Parse pattern and generate syllables
        for (let i = 0; i < pattern.length; i++) {
            const char = pattern[i];

            if (char === '1') {
                const roll = this.rollEngine.rollDie(20);
                // Use vowel form only if this is the first syllable
                if (syllables.length === 0 && roll <= 5) {
                    syllables.push(syllables1[roll - 1]); // vowel form
                } else if (roll <= 5) {
                    syllables.push(syllables1Alt[roll - 1]); // consonant form
                } else {
                    syllables.push(syllables1[roll - 1]);
                }
            } else if (char === '2') {
                const roll = this.rollEngine.rollDie(20);
                syllables.push(syllables2[roll - 1]);
            } else if (char === '3') {
                // Check for +/- modifier
                const hasPlus = i + 1 < pattern.length && pattern[i + 1] === '+';
                const hasMinus = i + 1 < pattern.length && pattern[i + 1] === '-';
                let roll: number;

                if (hasPlus) {
                    roll = this.rollEngine.rollDie(10) + 10; // 11-20 (feminine)
                    i++; // skip the +
                } else if (hasMinus) {
                    roll = this.rollEngine.rollDie(10); // 1-10 (masculine)
                    i++; // skip the -
                } else {
                    roll = this.rollEngine.rollDie(20);
                }
                syllables.push(syllables3[roll - 1]);
            } else if (char === 'o' || char === 'a' || char === 'i') {
                suffix = char;
            }
        }

        const name = syllables.join('') + suffix;
        return this._capitalize(name);
    }

    private _capitalize(str: string): string {
        if (!str) return str;
        return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
    }
}
