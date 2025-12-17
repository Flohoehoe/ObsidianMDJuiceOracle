import { RollEngine } from './RollEngine';
import { RandomEvent } from './RandomEvent';

export enum FateCheckOutcome {
    noAnd = 'No And',
    noBecause = 'No Because',
    no = 'No',
    noBut = 'No But',
    unfavorable = 'Unfavorable',
    favorable = 'Favorable',
    yesBut = 'Yes But',
    yes = 'Yes',
    yesBecause = 'Yes Because',
    yesAnd = 'Yes And',
}

export enum SpecialTrigger {
    randomEvent = 'Random Event',
    invalidAssumption = 'Invalid Assumption',
}

export class FateCheck {
    private rollEngine: RollEngine;
    private randomEvent: RandomEvent;

    constructor() {
        this.rollEngine = new RollEngine();
        this.randomEvent = new RandomEvent();
    }

    check(likelihood: string = 'Even Odds'): string {
        // Roll 2 Fate dice (ordered)
        const fateDice = this.rollEngine.rollFateDice(2);
        const primary = fateDice[0];
        const secondary = fateDice[1];

        // Roll Intensity die (1d6)
        const intensity = this.rollEngine.rollDie(6);

        // Simulate position: 50/50 chance for double blanks
        const isPrimaryLeft = this.rollEngine.rollDie(2) === 1;

        // Check for special triggers (double blanks)
        const isDoubleBlanks = primary === 0 && secondary === 0;
        let specialTrigger: SpecialTrigger | null = null;
        let randomEventResult: string | null = null;

        if (isDoubleBlanks) {
            specialTrigger = isPrimaryLeft
                ? SpecialTrigger.randomEvent
                : SpecialTrigger.invalidAssumption;

            if (specialTrigger === SpecialTrigger.randomEvent) {
                randomEventResult = this.randomEvent.generate();
            }
        }

        const outcome = this._interpretDice(primary, secondary, likelihood, isDoubleBlanks);

        return this._formatResult(fateDice, intensity, outcome, specialTrigger, randomEventResult, likelihood);
    }

    private _interpretDice(
        primary: number,
        secondary: number,
        likelihood: string,
        isDoubleBlanks: boolean
    ): FateCheckOutcome {
        // Handle Likely mode
        if (likelihood === 'Likely') {
            if (primary === 1 && secondary === 1) return FateCheckOutcome.yesAnd;
            if (primary === -1 && secondary === -1) return FateCheckOutcome.noAnd;
            if ((primary === 1 && secondary === -1) || (primary === -1 && secondary === 1)) {
                return FateCheckOutcome.yesBut;
            }
            if (primary === 1 || secondary === 1) {
                return FateCheckOutcome.yes;
            }
            if (isDoubleBlanks) {
                return FateCheckOutcome.yes;
            }
            if ((primary === 0 && secondary === -1) || (primary === -1 && secondary === 0)) {
                return FateCheckOutcome.no;
            }
        }

        // Handle Unlikely mode
        if (likelihood === 'Unlikely') {
            if (primary === 1 && secondary === 1) return FateCheckOutcome.yesAnd;
            if (primary === -1 && secondary === -1) return FateCheckOutcome.noAnd;
            if ((primary === 1 && secondary === -1) || (primary === -1 && secondary === 1)) {
                return FateCheckOutcome.noBut;
            }
            if ((primary === 1 && secondary === 0) || (primary === 0 && secondary === 1)) {
                return FateCheckOutcome.yes;
            }
            if ((primary === 0 && secondary === -1) || (primary === -1 && secondary === 0)) {
                return FateCheckOutcome.no;
            }
            if (isDoubleBlanks) {
                return FateCheckOutcome.no;
            }
        }

        // Standard interpretation (Even Odds)
        if (isDoubleBlanks) {
            return FateCheckOutcome.yesBut;
        }

        if (primary === 1) {
            if (secondary === 1) return FateCheckOutcome.yesAnd;
            if (secondary === -1) return FateCheckOutcome.yesBut;
            return FateCheckOutcome.yesBecause;
        }

        if (primary === -1) {
            if (secondary === -1) return FateCheckOutcome.noAnd;
            if (secondary === 1) return FateCheckOutcome.noBut;
            return FateCheckOutcome.noBecause;
        }

        if (secondary === 1) return FateCheckOutcome.favorable;
        if (secondary === -1) return FateCheckOutcome.unfavorable;

        return FateCheckOutcome.favorable;
    }

    private _formatResult(
        fateDice: number[],
        intensity: number,
        outcome: FateCheckOutcome,
        specialTrigger: SpecialTrigger | null,
        randomEventResult: string | null,
        likelihood: string
    ): string {
        const symbols = fateDice.map(d => d === 1 ? '+' : d === -1 ? '-' : '0').join(' ');
        const intensityDesc = this._getIntensityDescription(intensity);

        let result = `Fate Check (${likelihood}): (${symbols}) = ${outcome}`;
        result += `\nIntensity: ${intensity} (${intensityDesc})`;

        if (specialTrigger) {
            result += `\nTrigger: ${specialTrigger}`;
        }

        if (randomEventResult) {
            result += `\n${randomEventResult}`;
        }

        return result;
    }

    private _getIntensityDescription(intensity: number): string {
        switch (intensity) {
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
