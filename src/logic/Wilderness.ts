import { RollEngine } from './RollEngine';
import {
    wildernessEnvironments,
    wildernessTypes,
    wildernessEncounters,
    wildernessWeatherTypes,
    wildernessMonsterFormulas,
    wildernessNaturalHazards,
    wildernessFeatures
} from '../data/WildernessData';

export interface WildernessState {
    environmentRow: number; // 1-10
    typeRow: number;        // 1-10
    isLost: boolean;
}

export interface WildernessAreaResult {
    envFateDice: number[];
    envRoll: number;
    environment: string;
    typeFateDie: number;
    typeRoll: number;
    typeName: string;
    typeModifier: number;
    isTransition: boolean;
    previousEnvironment: string | null;
    isManualSet: boolean;
    newState: WildernessState;
    text: string;
}

export interface WildernessEncounterResult {
    roll: number;
    secondRoll?: number;
    encounter: string;
    requiresFollowUp: boolean;
    dieSize: number;
    skewUsed: string;
    wasLost: boolean;
    becameLost: boolean;
    becameFound: boolean;
    isItalic: boolean;
    partialItalic?: string;
    newState?: WildernessState;
    text: string;
}

export interface WildernessWeatherResult {
    baseRoll: number;
    secondRoll?: number;
    environmentSkew: string;
    typeModifier: number;
    weatherRow: number;
    weather: string;
    environment: string;
    typeName: string;
    text: string;
}

export interface MonsterLevelResult {
    baseRoll: number;
    secondRoll?: number;
    modifier: number;
    advantageType: string;
    monsterLevel: number;
    text: string;
}

export interface WildernessDetailResult {
    detailType: string;
    roll: number;
    result: string;
    text: string;
}

export class Wilderness {
    private rollEngine: RollEngine;

    // Static accessors for data
    static get environments() { return wildernessEnvironments; }
    static get types() { return wildernessTypes; }
    static get encounters() { return wildernessEncounters; }
    static get weatherTypes() { return wildernessWeatherTypes; }
    static get monsterFormulas() { return wildernessMonsterFormulas; }
    static get naturalHazards() { return wildernessNaturalHazards; }
    static get features() { return wildernessFeatures; }

    constructor() {
        this.rollEngine = new RollEngine();
    }

    public initializeRandom(): WildernessAreaResult {
        const envRoll = this.rollEngine.rollDie(10);
        const envRow = envRoll === 10 ? 10 : envRoll; // 1-10

        const typeFate = this.rollEngine.rollFateDice(1)[0];
        const typeRow = this._clampTypeRow(envRow, typeFate);

        const newState: WildernessState = {
            environmentRow: envRow,
            typeRow: typeRow,
            isLost: false,
        };

        const typeData = wildernessTypes[typeRow - 1];
        const envName = wildernessEnvironments[envRow - 1];

        return {
            envFateDice: [0, 0],
            envRoll: envRow,
            environment: envName,
            typeFateDie: typeFate,
            typeRoll: typeRow,
            typeName: typeData.name,
            typeModifier: typeData.modifier,
            isTransition: false,
            previousEnvironment: null,
            isManualSet: false,
            newState: newState,
            text: `Wilderness: ${typeData.name} ${envName} (+${typeData.modifier})`
        };
    }

    public transition(currentState: WildernessState | null): WildernessAreaResult {
        if (!currentState) {
            return this.initializeRandom();
        }

        const previousEnv = currentState.environmentRow;
        const previousEnvName = wildernessEnvironments[previousEnv - 1];

        const envFateDice = this.rollEngine.rollFateDice(2);
        const envOffset = envFateDice[0] + envFateDice[1];

        const newEnvRow = Math.min(Math.max(previousEnv + envOffset, 1), 10); // clamp 1-10

        const typeFate = this.rollEngine.rollFateDice(1)[0];
        const newTypeRow = this._clampTypeRow(newEnvRow, typeFate);

        const newState: WildernessState = {
            environmentRow: newEnvRow,
            typeRow: newTypeRow,
            isLost: currentState.isLost,
        };

        const typeData = wildernessTypes[newTypeRow - 1];
        const newEnvName = wildernessEnvironments[newEnvRow - 1];

        return {
            envFateDice: envFateDice,
            envRoll: newEnvRow,
            environment: newEnvName,
            typeFateDie: typeFate,
            typeRoll: newTypeRow,
            typeName: typeData.name,
            typeModifier: typeData.modifier,
            isTransition: true,
            previousEnvironment: previousEnvName,
            isManualSet: false,
            newState: newState,
            text: `Transition: ${previousEnvName} -> ${typeData.name} ${newEnvName} (+${typeData.modifier})`
        };
    }

    private _clampTypeRow(envRow: number, fateOffset: number): number {
        const rawType = envRow + fateOffset;
        return Math.min(Math.max(rawType, 1), 10);
    }

    public rollEncounter(currentState: WildernessState | null, hasDangerousTerrain: boolean = false, hasMapOrGuide: boolean = false): WildernessEncounterResult {
        const isLost = currentState?.isLost ?? false;
        const dieSize = isLost ? 6 : 10;

        const dangerSkew = hasDangerousTerrain ? -1 : 0;
        const guideSkew = hasMapOrGuide ? 1 : 0;
        const netSkew = dangerSkew + guideSkew;

        let roll: number;
        let secondRoll: number | undefined;
        let skewUsed: string;

        if (netSkew > 0) {
            const result = this.rollEngine.rollWithAdvantage(dieSize);
            roll = result; // rollWithAdvantage returns chosenSum directly in current impl? No, wait.
            // Let's check RollEngine.ts. 
            // rollWithAdvantage(dieSize) returns number.
            // Wait, the Dart code uses rollWithAdvantage(1, dieSize) returning object.
            // My TS RollEngine `rollWithAdvantage` returns a number.
            // I need to check if I can get the second roll.
            // Currently RollEngine.ts `rollWithAdvantage` returns just the number.
            // I will just use the number for now.
            skewUsed = 'advantage';
        } else if (netSkew < 0) {
            roll = this.rollEngine.rollWithDisadvantage(dieSize);
            skewUsed = 'disadvantage';
        } else {
            roll = this.rollEngine.rollDie(dieSize);
            skewUsed = 'straight';
        }

        const index = roll === 10 ? 9 : roll - 1;
        const encounterData = wildernessEncounters[index];
        const encounter = encounterData.name;

        let becameLost = false;
        let becameFound = false;
        let newState: WildernessState | undefined = undefined;

        if (currentState) {
            if (encounter === 'Destination/Lost' && !currentState.isLost) {
                becameLost = true;
                // Caller decides to apply, but here we return potential new state
                newState = { ...currentState, isLost: true };
            } else if (encounter === 'River/Road' && currentState.isLost) {
                becameFound = true;
                newState = { ...currentState, isLost: false };
            } else {
                newState = currentState;
            }
        }

        let text = `Encounter (d${dieSize}`;
        if (skewUsed !== 'straight') text += `@${skewUsed}`;
        text += `): ${encounter}`;
        if (becameLost) text += ' [LOST]';
        if (becameFound) text += ' [FOUND]';
        if (this._requiresFollowUp(encounter)) text += ' (roll details)';

        return {
            roll,
            secondRoll,
            encounter,
            requiresFollowUp: this._requiresFollowUp(encounter),
            dieSize,
            skewUsed,
            wasLost: isLost,
            becameLost,
            becameFound,
            isItalic: encounterData.isItalic,
            partialItalic: encounterData.partialItalic,
            newState,
            text
        };
    }

    private _requiresFollowUp(encounter: string): boolean {
        return ['Natural Hazard', 'Monster', 'Weather', 'Challenge', 'Dungeon', 'Feature'].includes(encounter);
    }

    public rollWeather(currentState: WildernessState): WildernessWeatherResult {
        const envRow = Math.min(Math.max(currentState.environmentRow, 1), 10);
        const typeRow = Math.min(Math.max(currentState.typeRow, 1), 10);

        const typeData = wildernessTypes[typeRow - 1];
        const envSkew = wildernessTypes[envRow - 1].skew;
        const typeModifier = typeData.modifier;

        let baseRoll: number;
        let secondRoll: number | undefined;

        if (envSkew === '+') {
            baseRoll = this.rollEngine.rollWithAdvantage(6);
        } else if (envSkew === '-') {
            baseRoll = this.rollEngine.rollWithDisadvantage(6);
        } else {
            baseRoll = this.rollEngine.rollDie(6);
        }

        const weatherRow = Math.min(Math.max(baseRoll + typeModifier, 1), 10);
        const weather = wildernessWeatherTypes[weatherRow - 1];
        const envName = wildernessEnvironments[envRow - 1];

        return {
            baseRoll,
            secondRoll,
            environmentSkew: envSkew,
            typeModifier,
            weatherRow,
            weather,
            environment: envName,
            typeName: typeData.name,
            text: `Weather (${typeData.name} ${envName}): ${weather} (1d6@${envSkew} + ${typeModifier} -> ${weatherRow})`
        };
    }

    public rollMonsterLevel(currentState: WildernessState): MonsterLevelResult {
        const envRow = Math.min(Math.max(currentState.environmentRow, 1), 10);
        const formula = wildernessMonsterFormulas[envRow - 1];
        const modifier = formula.modifier;
        const advantageType = formula.advantage;

        let baseRoll: number;
        let secondRoll: number | undefined;

        if (advantageType === '+') {
            baseRoll = this.rollEngine.rollWithAdvantage(6);
        } else if (advantageType === '-') {
            baseRoll = this.rollEngine.rollWithDisadvantage(6);
        } else {
            baseRoll = this.rollEngine.rollDie(6);
        }

        const monsterLevel = baseRoll + modifier;

        return {
            baseRoll,
            secondRoll,
            modifier,
            advantageType,
            monsterLevel,
            text: `Monster Level: ${monsterLevel} (+${modifier}@${advantageType})`
        };
    }

    public rollNaturalHazard(): WildernessDetailResult {
        const roll = this.rollEngine.rollDie(10);
        const index = roll === 10 ? 9 : roll - 1;
        const result = wildernessNaturalHazards[index];
        return {
            detailType: 'Natural Hazard',
            roll,
            result,
            text: `Natural Hazard: ${result}`
        };
    }

    public rollFeature(): WildernessDetailResult {
        const roll = this.rollEngine.rollDie(10);
        const index = roll === 10 ? 9 : roll - 1;
        const result = wildernessFeatures[index];
        return {
            detailType: 'Feature',
            roll,
            result,
            text: `Feature: ${result}`
        };
    }
}
