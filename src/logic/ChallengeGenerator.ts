import { RollEngine } from './RollEngine';
import { physicalChallenges, mentalChallenges, dcValues, percentageRanges } from '../data/ChallengeData';

export enum DcSkew {
    None = 'None',
    Advantage = 'Advantage (Easy)',
    Disadvantage = 'Disadvantage (Hard)',
}

export enum ChallengeType {
    Physical = 'Physical',
    Mental = 'Mental',
}

export class ChallengeGenerator {
    private rollEngine: RollEngine;

    constructor() {
        this.rollEngine = new RollEngine();
    }

    /**
     * Generate a FULL CHALLENGE: both physical and mental skills with independent DCs.
     * PC must pass only ONE of these; otherwise, Pay The Price.
     */
    generateFullChallenge(dcSkew: DcSkew = DcSkew.None): string {
        const physical = this.rollPhysicalChallenge(dcSkew);
        const mental = this.rollMentalChallenge(dcSkew);

        return `Challenge: ${physical} OR ${mental}`;
    }

    /**
     * Generate a quick DC (2d6+6).
     */
    generateQuickDc(): string {
        const dice = this.rollEngine.rollDice(2, 6);
        const sum = dice.reduce((a: number, b: number) => a + b, 0);
        const dc = sum + 6;
        return `Quick DC: ${dc} (${dice.join('+')}+6)`;
    }

    /**
     * Roll for a DC using 1d10 with optional advantage/disadvantage.
     */
    generateDc(skew: DcSkew = DcSkew.None): string {
        const result = this.rollDc(skew);
        return `DC ${result.dc} (${result.method})`;
    }

    /**
     * Roll for a Balanced DC using d100 bell curve.
     */
    generateBalancedDc(): string {
        const d100 = this.rollEngine.rollDie(100);

        let index = 0;
        for (let i = 0; i < percentageRanges.length; i++) {
            if (d100 >= percentageRanges[i][0] && d100 <= percentageRanges[i][1]) {
                index = i;
                break;
            }
        }

        const dc = dcValues[index];
        return `Balanced DC: ${dc} (1d100: ${d100})`;
    }

    /**
     * Roll for a percentage chance (d10 -> % range).
     */
    generatePercentageChance(): string {
        const roll = this.rollEngine.rollDie(10);
        const index = roll === 10 ? 9 : roll - 1;
        const range = percentageRanges[index];
        const minPercent = range[0];
        const maxPercent = range[1];
        const percent = Math.round((minPercent + maxPercent) / 2);

        let description = '';
        if (percent <= 5) description = 'Very Unlikely';
        else if (percent <= 20) description = 'Unlikely';
        else if (percent <= 40) description = 'Possible';
        else if (percent <= 60) description = 'Even Odds';
        else if (percent <= 80) description = 'Likely';
        else if (percent <= 95) description = 'Very Likely';
        else description = 'Almost Certain';

        return `% Chance: ${minPercent}-${maxPercent}% (${description})`;
    }

    /**
     * Roll for a physical challenge skill + DC.
     */
    generatePhysicalChallengeOnly(): string {
        return `Physical Challenge: ${this.rollPhysicalChallenge()}`;
    }

    /**
     * Roll for a mental challenge skill + DC.
     */
    generateMentalChallengeOnly(): string {
        return `Mental Challenge: ${this.rollMentalChallenge()}`;
    }

    // --- Helper Methods ---

    private rollPhysicalChallenge(dcSkew: DcSkew = DcSkew.None): string {
        const roll = this.rollEngine.rollDie(10);
        const index = roll === 10 ? 9 : roll - 1;
        const skill = physicalChallenges[index];
        const dcResult = this.rollDc(dcSkew);
        return `${skill} (DC ${dcResult.dc})`;
    }

    private rollMentalChallenge(dcSkew: DcSkew = DcSkew.None): string {
        const roll = this.rollEngine.rollDie(10);
        const index = roll === 10 ? 9 : roll - 1;
        const skill = mentalChallenges[index];
        const dcResult = this.rollDc(dcSkew);
        return `${skill} (DC ${dcResult.dc})`;
    }

    private rollDc(skew: DcSkew): { dc: number, method: string } {
        let roll: number;
        let method: string;

        switch (skew) {
            case DcSkew.Advantage:
                // Easy: roll 2d10, take lower roll (higher index = lower DC, wait...)
                // In Dart code: roll1 > roll2 ? roll1 : roll2 (Take higher roll)
                // Because higher roll -> higher index -> lower DC value in the array.
                // Array: [17, 16, ..., 8]
                // Index 0 (roll 1) = 17 (Hardest)
                // Index 9 (roll 10) = 8 (Easiest)
                // So for Easy (Advantage), we want HIGHER roll.
                roll = this.rollEngine.rollWithAdvantage(10);
                method = 'Easy (1d10@+)';
                break;
            case DcSkew.Disadvantage:
                // Hard: roll 2d10, take lower roll.
                // Lower roll -> lower index -> higher DC value.
                roll = this.rollEngine.rollWithDisadvantage(10);
                method = 'Hard (1d10@-)';
                break;
            case DcSkew.None:
            default:
                roll = this.rollEngine.rollDie(10);
                method = 'Random (1d10)';
                break;
        }

        const index = roll === 10 ? 9 : roll - 1;
        const dc = dcValues[index];

        return { dc, method };
    }
}
