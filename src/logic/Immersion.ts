import { RollEngine } from './RollEngine';
import {
    senseCategories, seeDetails, hearDetails, smellDetails, feelDetails, whereLocations,
    negativeEmotions, positiveEmotions, causes
} from '../data/ImmersionData';

export enum SkewType {
    none = 'None',
    advantage = 'Advantage',
    disadvantage = 'Disadvantage',
}

export interface SensoryDetailResult {
    senseRoll: number;
    sense: string;
    detailRoll: number;
    detail: string;
    whereRoll: number;
    where: string;
    skew: SkewType;
    text: string;
}

export interface EmotionalAtmosphereResult {
    emotionRoll: number;
    negativeEmotion: string;
    positiveEmotion: string;
    selectedEmotion: string;
    isPositive: boolean;
    causeRoll: number;
    cause: string;
    skew: SkewType;
    text: string;
}

export interface FullImmersionResult {
    sensory: SensoryDetailResult;
    emotional: EmotionalAtmosphereResult;
    text: string;
}

export class Immersion {
    private rollEngine: RollEngine;

    constructor() {
        this.rollEngine = new RollEngine();
    }

    public generateSensoryDetail(senseDie: number = 10, skew: SkewType = SkewType.none): SensoryDetailResult {
        const senseRoll = this.rollEngine.rollDie(senseDie);
        const detailRoll = this.rollEngine.rollDie(10);

        let whereRoll: number;
        if (skew === SkewType.none) {
            whereRoll = this.rollEngine.rollDie(10);
        } else if (skew === SkewType.advantage) {
            // Advantage = Closer (lower number)
            const r1 = this.rollEngine.rollDie(10);
            const r2 = this.rollEngine.rollDie(10);
            whereRoll = Math.min(r1, r2);
        } else {
            // Disadvantage = Further (higher number)
            const r1 = this.rollEngine.rollDie(10);
            const r2 = this.rollEngine.rollDie(10);
            whereRoll = Math.max(r1, r2);
        }

        const senseKey = senseRoll === 10 ? 0 : senseRoll;
        const sense = senseCategories[senseKey] || 'See';

        const detailIndex = detailRoll === 10 ? 9 : detailRoll - 1;
        let detail: string;
        switch (sense) {
            case 'See': detail = seeDetails[detailIndex]; break;
            case 'Hear': detail = hearDetails[detailIndex]; break;
            case 'Smell': detail = smellDetails[detailIndex]; break;
            case 'Feel': detail = feelDetails[detailIndex]; break;
            default: detail = seeDetails[detailIndex];
        }

        const whereIndex = whereRoll === 10 ? 9 : whereRoll - 1;
        const where = whereLocations[whereIndex];

        return {
            senseRoll,
            sense,
            detailRoll,
            detail,
            whereRoll,
            where,
            skew,
            text: `You ${sense.toLowerCase()} something ${detail.toLowerCase()} ${where.toLowerCase()}`
        };
    }

    public generateEmotionalAtmosphere(emotionDie: number = 10, skew: SkewType = SkewType.none): EmotionalAtmosphereResult {
        let emotionRoll: number;
        if (skew === SkewType.none) {
            emotionRoll = this.rollEngine.rollDie(emotionDie);
        } else if (skew === SkewType.advantage) {
            // Advantage = Positive (higher index)
            const r1 = this.rollEngine.rollDie(emotionDie);
            const r2 = this.rollEngine.rollDie(emotionDie);
            emotionRoll = Math.max(r1, r2);
        } else {
            // Disadvantage = Negative (lower index)
            const r1 = this.rollEngine.rollDie(emotionDie);
            const r2 = this.rollEngine.rollDie(emotionDie);
            emotionRoll = Math.min(r1, r2);
        }

        const causeRoll = this.rollEngine.rollDie(10);
        const fateDieRoll = this.rollEngine.rollFateDie();
        const isPositive = fateDieRoll === 1; // + result

        const emotionIndex = emotionRoll === 10 ? 9 : emotionRoll - 1;
        const causeIndex = causeRoll === 10 ? 9 : causeRoll - 1;

        const negativeEmotion = negativeEmotions[emotionIndex];
        const positiveEmotion = positiveEmotions[emotionIndex];
        const cause = causes[causeIndex];
        const selectedEmotion = isPositive ? positiveEmotion : negativeEmotion;

        return {
            emotionRoll,
            negativeEmotion,
            positiveEmotion,
            selectedEmotion,
            isPositive,
            causeRoll,
            cause,
            skew,
            text: `It causes ${selectedEmotion.toLowerCase()} because ${cause}`
        };
    }

    public generateFullImmersion(senseDie: number = 10, emotionDie: number = 10, sensorySkew: SkewType = SkewType.none, emotionSkew: SkewType = SkewType.none): FullImmersionResult {
        const sensory = this.generateSensoryDetail(senseDie, sensorySkew);
        const emotional = this.generateEmotionalAtmosphere(emotionDie, emotionSkew);

        return {
            sensory,
            emotional,
            text: `${sensory.text}, and ${emotional.text.toLowerCase()}`
        };
    }
}
