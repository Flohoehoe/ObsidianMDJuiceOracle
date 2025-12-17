import { RollEngine } from './RollEngine';
import { consequences, majorTwists } from '../data/PayThePriceData';

export interface PayThePriceResult {
    isMajorTwist: boolean;
    roll: number;
    result: string;
    text: string;
}

export class PayThePrice {
    private rollEngine: RollEngine;

    constructor() {
        this.rollEngine = new RollEngine();
    }

    private getIndex(roll: number): number {
        return roll === 10 ? 9 : roll - 1;
    }

    public rollConsequence(): PayThePriceResult {
        const roll = this.rollEngine.rollDie(10);
        const index = this.getIndex(roll);
        const result = consequences[index];

        return {
            isMajorTwist: false,
            roll,
            result,
            text: `Pay the Price: ${result} (Roll: ${roll})`
        };
    }

    public rollMajorTwist(): PayThePriceResult {
        const roll = this.rollEngine.rollDie(10);
        const index = this.getIndex(roll);
        const result = majorTwists[index];

        return {
            isMajorTwist: true,
            roll,
            result,
            text: `Major Plot Twist: ${result} (Roll: ${roll})`
        };
    }

    public rollWithCriticalCheck(isCriticalFail: boolean = false): PayThePriceResult {
        if (isCriticalFail) {
            return this.rollMajorTwist();
        }
        return this.rollConsequence();
    }
}
