import { RollEngine } from './RollEngine';
import { colors, colorEmoji, properties, detailModifiers, histories } from '../data/DetailsData';

export enum SkewType {
    None = 'None',
    Advantage = 'Advantage',
    Disadvantage = 'Disadvantage',
}

export class DetailsGenerator {
    private rollEngine: RollEngine;

    constructor() {
        this.rollEngine = new RollEngine();
    }

    /**
     * Roll for a color.
     */
    generateColor(): string {
        const roll = this.rollEngine.rollDie(10);
        const index = roll === 10 ? 9 : roll - 1;
        const color = colors[index];
        const emoji = colorEmoji[index];
        return `Color: ${emoji} ${color}`;
    }

    /**
     * Roll for a property with intensity (d10 + d6).
     */
    generateProperty(): string {
        const propRoll = this.rollEngine.rollDie(10);
        const intensityRoll = this.rollEngine.rollDie(6);
        const index = propRoll === 10 ? 9 : propRoll - 1;
        const property = properties[index];
        const intensity = this._intensityText(intensityRoll);

        return `Property: ${property} (${intensity})`;
    }

    /**
     * Roll for TWO properties with intensity (d10 + d6 each).
     */
    generateTwoProperties(): string {
        const prop1 = this._rollPropertyInternal();
        const prop2 = this._rollPropertyInternal();
        return `Properties: ${prop1} + ${prop2}`;
    }

    /**
     * Roll for a detail modifier with automatic follow-up for History/Property.
     */
    generateDetailWithFollowUp(skew: SkewType = SkewType.None): string {
        const detailResult = this._rollDetailInternal(skew);

        if (detailResult.result === 'History') {
            const history = this._rollHistoryInternal(SkewType.None); // Follow-up usually standard roll? Or inherits skew?
            // Dart code: rollHistory() defaults to none, but let's check.
            // Dart code: rollDetailWithFollowUp calls rollHistory() without args, so SkewType.none.
            return `Detail: ${detailResult.result} -> ${history}`;
        } else if (detailResult.result === 'Property') {
            const property = this._rollPropertyInternal();
            return `Detail: ${detailResult.result} -> ${property}`;
        }

        return `Detail: ${detailResult.result}`;
    }

    /**
     * Roll for history context with optional skew.
     */
    generateHistory(skew: SkewType = SkewType.None): string {
        const result = this._rollHistoryInternal(skew);
        return `History: ${result}`;
    }

    // --- Internal Helpers ---

    private _rollPropertyInternal(): string {
        const propRoll = this.rollEngine.rollDie(10);
        const intensityRoll = this.rollEngine.rollDie(6);
        const index = propRoll === 10 ? 9 : propRoll - 1;
        const property = properties[index];
        const intensity = this._intensityText(intensityRoll);
        return `${property} (${intensity})`;
    }

    private _rollDetailInternal(skew: SkewType): { result: string, roll: number } {
        let roll: number;

        if (skew === SkewType.Advantage) {
            roll = this.rollEngine.rollWithAdvantage(10);
        } else if (skew === SkewType.Disadvantage) {
            roll = this.rollEngine.rollWithDisadvantage(10);
        } else {
            roll = this.rollEngine.rollDie(10);
        }

        const index = roll === 10 ? 9 : roll - 1;
        return { result: detailModifiers[index], roll };
    }

    private _rollHistoryInternal(skew: SkewType): string {
        let roll: number;

        if (skew === SkewType.Advantage) {
            roll = this.rollEngine.rollWithAdvantage(10);
        } else if (skew === SkewType.Disadvantage) {
            roll = this.rollEngine.rollWithDisadvantage(10);
        } else {
            roll = this.rollEngine.rollDie(10);
        }

        const index = roll === 10 ? 9 : roll - 1;
        return histories[index];
    }

    private _intensityText(roll: number): string {
        switch (roll) {
            case 1: return 'Minimal';
            case 2: return 'Minor';
            case 3: return 'Mundane';
            case 4: return 'Moderate';
            case 5: return 'Major';
            case 6: return 'Maximum';
            default: return 'Unknown';
        }
    }
}
