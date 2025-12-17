import { RollEngine } from './RollEngine';

// Helper function to format fate dice as symbols
function formatFateDice(fateDice: number[]): string {
    return fateDice.map(d => {
        if (d === 1) return '➕';
        if (d === -1) return '➖';
        return '⬜';
    }).join(' ');
}

export class Scale {
    private rollEngine: RollEngine;

    // Scale modifiers mapped by 2dF+1d6 sum (-1 to 8)
    static readonly scaleModifiers: { [key: number]: string } = {
        [-1]: '-100%',  // -- (with low intensity)
        0: '-50%',
        1: '-25%',
        2: '-10%',
        3: '-',       // No change
        4: '-',       // No change
        5: '+10%',
        6: '+25%',
        7: '+50%',
        8: '+100%',
    };

    // Numeric multipliers for programmatic use
    static readonly scaleMultipliers: { [key: number]: number } = {
        [-1]: 0.0,    // -100%
        0: 0.5,     // -50%
        1: 0.75,    // -25%
        2: 0.9,     // -10%
        3: 1.0,     // No change
        4: 1.0,     // No change
        5: 1.1,     // +10%
        6: 1.25,    // +25%
        7: 1.5,     // +50%
        8: 2.0,     // +100%
    };

    constructor() {
        this.rollEngine = new RollEngine();
    }

    public roll(): ScaleResult {
        // Roll 2 Fate dice
        const fateDice = this.rollEngine.rollFateDice(2);
        const fateSum = fateDice[0] + fateDice[1];

        // Roll intensity die (1d6)
        const intensity = this.rollEngine.rollDie(6);

        // Calculate total for scale lookup
        const total = fateSum + intensity;

        // Clamp to valid range (-1 to 8)
        const clampedTotal = Math.max(-1, Math.min(8, total));

        const modifier = Scale.scaleModifiers[clampedTotal] || '-';
        const multiplier = Scale.scaleMultipliers[clampedTotal] || 1.0;

        const fateSymbols = formatFateDice(fateDice);
        const text = `Scale: (${fateSymbols}) + ${intensity} = ${modifier}`;

        return {
            fateDice,
            fateSum,
            intensity,
            total,
            modifier,
            multiplier,
            fateSymbols,
            isIncrease: multiplier > 1.0,
            isDecrease: multiplier < 1.0,
            isNoChange: multiplier === 1.0,
            text
        };
    }

    public applyToValue(baseValue: number): ScaledValueResult {
        const scaleRoll = this.roll();
        const scaledValue = Math.round(baseValue * scaleRoll.multiplier);

        const text = `Scale: ${baseValue} ${scaleRoll.modifier} = ${scaledValue}`;

        return {
            scaleResult: scaleRoll,
            baseValue,
            scaledValue,
            text
        };
    }
}

export interface ScaleResult {
    fateDice: number[];
    fateSum: number;
    intensity: number;
    total: number;
    modifier: string;
    multiplier: number;
    fateSymbols: string;
    isIncrease: boolean;
    isDecrease: boolean;
    isNoChange: boolean;
    text: string;
}

export interface ScaledValueResult {
    scaleResult: ScaleResult;
    baseValue: number;
    scaledValue: number;
    text: string;
}
