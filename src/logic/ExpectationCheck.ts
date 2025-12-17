import { RollEngine } from './RollEngine';
import { RandomEvent } from './RandomEvent';

export enum ExpectationOutcome {
    ExpectedIntensified = 'Expected (Intensified)',
    Expected = 'Expected',
    NextMostExpected = 'Next Most Expected',
    Favorable = 'Favorable',
    ModifiedIdea = 'Modified Idea',
    Unfavorable = 'Unfavorable',
    Opposite = 'Opposite',
    OppositeIntensified = 'Opposite (Intensified)',
}

export interface ExpectationResult {
    dice: number[];
    outcome: ExpectationOutcome;
    description: string;
    meaning?: string;
}

export class ExpectationCheck {
    private rollEngine: RollEngine;
    private randomEvent: RandomEvent;

    constructor() {
        this.rollEngine = new RollEngine();
        this.randomEvent = new RandomEvent();
    }

    check(): ExpectationResult {
        const dice = this.rollEngine.rollFateDice(2);
        const primary = dice[0];
        const secondary = dice[1];

        const outcome = this.interpretDice(primary, secondary);
        let meaning: string | undefined;

        if (outcome === ExpectationOutcome.ModifiedIdea) {
            meaning = this.randomEvent.generateModifierAndIdea();
        }

        return {
            dice,
            outcome,
            description: this.getDescription(outcome),
            meaning
        };
    }

    private interpretDice(primary: number, secondary: number): ExpectationOutcome {
        // ++
        if (primary === 1 && secondary === 1) return ExpectationOutcome.ExpectedIntensified;
        // +0
        if (primary === 1 && secondary === 0) return ExpectationOutcome.Expected;
        // +-
        if (primary === 1 && secondary === -1) return ExpectationOutcome.NextMostExpected;

        // 0+
        if (primary === 0 && secondary === 1) return ExpectationOutcome.Favorable;
        // 00
        if (primary === 0 && secondary === 0) return ExpectationOutcome.ModifiedIdea;
        // 0-
        if (primary === 0 && secondary === -1) return ExpectationOutcome.Unfavorable;

        // -+
        if (primary === -1 && secondary === 1) return ExpectationOutcome.NextMostExpected;
        // -0
        if (primary === -1 && secondary === 0) return ExpectationOutcome.Opposite;
        // --
        if (primary === -1 && secondary === -1) return ExpectationOutcome.OppositeIntensified;

        return ExpectationOutcome.Expected; // Fallback
    }

    private getDescription(outcome: ExpectationOutcome): string {
        switch (outcome) {
            case ExpectationOutcome.ExpectedIntensified:
                return 'Your expectation is completely correct, with emphasis!';
            case ExpectationOutcome.Expected:
                return 'Your expectation is correct.';
            case ExpectationOutcome.NextMostExpected:
                return 'Not your first expectation, but your second choice occurs.';
            case ExpectationOutcome.Favorable:
                return 'Your expectation is modified in your favor.';
            case ExpectationOutcome.ModifiedIdea:
                return 'Use the Modifier + Idea result to alter your expectation.';
            case ExpectationOutcome.Unfavorable:
                return 'Your expectation is modified against your favor.';
            case ExpectationOutcome.Opposite:
                return 'The opposite of your expectation occurs.';
            case ExpectationOutcome.OppositeIntensified:
                return 'The opposite of your expectation occurs, with emphasis!';
            default:
                return '';
        }
    }

    public formatResult(result: ExpectationResult): string {
        const symbols = this.diceToSymbols(result.dice);
        let output = `Expectation Check: (${symbols}) ${result.outcome}\n${result.description}`;

        if (result.meaning) {
            output += `\nModifier + Idea: ${result.meaning}`;
        }

        return output;
    }

    private diceToSymbols(dice: number[]): string {
        return dice.map(d => {
            if (d === 1) return '+';
            if (d === 0) return 'O';
            if (d === -1) return '-';
            return '?';
        }).join(' ');
    }
}
