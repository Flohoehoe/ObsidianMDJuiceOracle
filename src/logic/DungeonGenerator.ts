import { RollEngine } from './RollEngine';
import {
    dungeonAreaTypes,
    dungeonPassageTypes,
    dungeonRoomConditions,
    dungeonTypes,
    dungeonDescriptions,
    dungeonSubjects,
    dungeonEncounterTypes,
    dungeonMonsterDescriptors,
    dungeonMonsterAbilities,
    dungeonTrapActions,
    dungeonTrapSubjects,
    dungeonFeatureTypes,
    dungeonNaturalHazards,
    dungeonChallenges
} from '../data/DungeonData';

export enum DungeonSkew {
    None = 'None',
    Advantage = 'Advantage',
    Disadvantage = 'Disadvantage',
}

export interface DungeonState {
    mode: 'one-pass' | 'two-pass';
    isEntering: boolean;
    twoPassHasFirstDoubles: boolean;
    useD6ForPassage: boolean;
    passageSkew: DungeonSkew;
    isLingering: boolean;
    encounterSkew: DungeonSkew;
}

// Result interfaces
export interface DiceResult {
    formula: string;
    rolls: number[];
    result: number;
}

export interface DetailedResult {
    output: string;
    dice: DiceResult[];
    metadata?: any;
}

export class DungeonGenerator {
    private rollEngine: RollEngine;

    constructor() {
        this.rollEngine = new RollEngine();
    }

    /**
     * Generate a dungeon name (3d10).
     */
    generateName(): DetailedResult {
        const typeRoll = this.rollEngine.rollDie(10);
        const descRoll = this.rollEngine.rollDie(10);
        const subjRoll = this.rollEngine.rollDie(10);

        const dungeonType = dungeonTypes[typeRoll - 1];
        const description = dungeonDescriptions[descRoll - 1];
        const subject = dungeonSubjects[subjRoll - 1];

        const name = `${dungeonType} of the ${description} ${subject}`;

        return {
            output: `Dungeon: ${name}`,
            dice: [
                { formula: '1d10', rolls: [typeRoll], result: typeRoll },
                { formula: '1d10', rolls: [descRoll], result: descRoll },
                { formula: '1d10', rolls: [subjRoll], result: subjRoll }
            ],
            metadata: { name }
        };
    }

    /**
     * Generate the next dungeon area.
     */
    generateNextArea(isEntering: boolean = true, includePassage: boolean = false, useD6ForPassage: boolean = false, passageSkew: DungeonSkew = DungeonSkew.None): DetailedResult {
        let result: { chosenSum: number, sum1: number, sum2: number };
        let formula = '';
        const diceResults: DiceResult[] = [];

        if (isEntering) {
            // Phase 1: Roll with disadvantage
            result = this.rollEngine.rollWithDisadvantageDetailed(10);
            formula = '2d10@-';
        } else {
            // Phase 2: Roll with advantage
            result = this.rollEngine.rollWithAdvantageDetailed(10);
            formula = '2d10@+';
        }

        diceResults.push({
            formula: formula,
            rolls: [result.sum1, result.sum2],
            result: result.chosenSum
        });

        const areaRoll = result.chosenSum;
        const areaType = dungeonAreaTypes[areaRoll - 1];
        const isDoubles = result.sum1 === result.sum2;
        let isDoublesTrigger = false;

        let output = `Area: ${areaType}`;

        if (includePassage && areaType === 'Passage') {
            const passageRes = this.generatePassage(useD6ForPassage, passageSkew);
            output += ` - ${passageRes.output}`;
            diceResults.push(...passageRes.dice);
        }

        if (isDoubles) {
            output += isEntering ? ' (DOUBLES! Switch to Exploring)' : ' (DOUBLES!)';
            isDoublesTrigger = true;
        }

        return {
            output: output,
            dice: diceResults,
            metadata: { isDoubles: isDoublesTrigger }
        };
    }

    /**
     * Generate area for Two-Pass system.
     */
    generateTwoPassArea(hasFirstDoubles: boolean, useD6ForPassage: boolean = false, passageSkew: DungeonSkew = DungeonSkew.None): DetailedResult & { isDoubles: boolean, isSecondDoubles: boolean } {
        // Two-Pass: Advantage (@+) until first doubles, then Disadvantage (@-)
        const useAdvantage = !hasFirstDoubles;
        let result: { chosenSum: number, sum1: number, sum2: number };
        let formula = '';

        if (useAdvantage) {
            result = this.rollEngine.rollWithAdvantageDetailed(10);
            formula = '2d10@+';
        } else {
            result = this.rollEngine.rollWithDisadvantageDetailed(10);
            formula = '2d10@-';
        }

        const diceResults: DiceResult[] = [{
            formula: formula,
            rolls: [result.sum1, result.sum2],
            result: result.chosenSum
        }];

        const areaRoll = result.chosenSum;
        const areaType = dungeonAreaTypes[areaRoll - 1];
        const isDoubles = result.sum1 === result.sum2;

        // Logic for output
        let output = `Area: ${areaType}`;
        const isSecondDoubles = hasFirstDoubles && isDoubles;

        if (isDoubles) {
            if (hasFirstDoubles) {
                output += ' (DOUBLES! STOP Generation)';
            } else {
                output += ' (DOUBLES! Switch to Phase 2/Disadvantage)';
            }
        }

        // Passages? 
        // Reference implementation logic for passage generation in Two Pass wasn't explicitly complex, probably same as One Pass if applicable.
        // It says "Generate Layout Only" in UI description from previous steps, but logic might might include passage type.
        // Let's assume we do generating passage type if area is passage.
        if (areaType === 'Passage') {
            const passageRes = this.generatePassage(useD6ForPassage, passageSkew);
            output += ` - ${passageRes.output}`;
            diceResults.push(...passageRes.dice);
        }

        return {
            output: output,
            dice: diceResults,
            isDoubles: isDoubles,
            isSecondDoubles: isSecondDoubles
        };
    }
    /**
     * Generate passage details.
     */
    generatePassage(useD6: boolean = false, skew: DungeonSkew = DungeonSkew.None): DetailedResult {
        const sides = useD6 ? 6 : 10;
        let roll: number;
        let rolls: number[] = [];
        let formula = `1d${sides}`;

        if (skew === DungeonSkew.Advantage) {
            const detailed = this.rollEngine.rollWithAdvantageDetailed(sides);
            roll = detailed.chosenSum;
            rolls = [detailed.sum1, detailed.sum2];
            formula = `2d${sides}@+`;
        } else if (skew === DungeonSkew.Disadvantage) {
            const detailed = this.rollEngine.rollWithDisadvantageDetailed(sides);
            roll = detailed.chosenSum;
            rolls = [detailed.sum1, detailed.sum2];
            formula = `2d${sides}@-`;
        } else {
            roll = this.rollEngine.rollDie(sides);
            rolls = [roll];
        }

        const passage = dungeonPassageTypes[roll - 1];

        return {
            output: `Passage: ${passage}`,
            dice: [{ formula: formula, rolls: rolls, result: roll }]
        };
    }

    /**
     * Generate room condition.
     */
    generateCondition(useD6: boolean = false, skew: DungeonSkew = DungeonSkew.None): DetailedResult {
        const sides = useD6 ? 6 : 10;
        let roll: number;
        let rolls: number[] = [];
        let formula = `1d${sides}`;

        if (skew === DungeonSkew.Advantage) {
            const detailed = this.rollEngine.rollWithAdvantageDetailed(sides);
            roll = detailed.chosenSum;
            rolls = [detailed.sum1, detailed.sum2];
            formula = `2d${sides}@+`;
        } else if (skew === DungeonSkew.Disadvantage) {
            const detailed = this.rollEngine.rollWithDisadvantageDetailed(sides);
            roll = detailed.chosenSum;
            rolls = [detailed.sum1, detailed.sum2];
            formula = `2d${sides}@-`;
        } else {
            roll = this.rollEngine.rollDie(sides);
            rolls = [roll];
        }

        const condition = dungeonRoomConditions[roll - 1];
        return {
            output: `Condition: ${condition}`,
            dice: [{ formula: formula, rolls: rolls, result: roll }]
        };
    }

    /**
     * Generate a complete area (area type + condition).
     */
    generateFullArea(
        isEntering: boolean = true,
        isOccupied: boolean = true,
        conditionSkew: DungeonSkew = DungeonSkew.None,
        includePassage: boolean = true,
        useD6ForPassage: boolean = false,
        passageSkew: DungeonSkew = DungeonSkew.None
    ): DetailedResult {
        const areaRes = this.generateNextArea(isEntering, includePassage, useD6ForPassage, passageSkew);
        const conditionRes = this.generateCondition(!isOccupied, conditionSkew);

        return {
            output: `${areaRes.output}\n${conditionRes.output}`,
            dice: [...areaRes.dice, ...conditionRes.dice],
            metadata: {
                areaDoubles: areaRes.metadata?.isDoubles,
            }
        };
    }

    /**
     * Roll for dungeon encounter type.
     */
    rollEncounterType(isLingering: boolean = false, skew: DungeonSkew = DungeonSkew.None): DetailedResult {
        const sides = isLingering ? 6 : 10;
        let roll: number;
        let rolls: number[] = [];
        let formula = `1d${sides}`;

        if (skew === DungeonSkew.Advantage) {
            const detailed = this.rollEngine.rollWithAdvantageDetailed(sides);
            roll = detailed.chosenSum;
            rolls = [detailed.sum1, detailed.sum2];
            formula = `2d${sides}@+`;
        } else if (skew === DungeonSkew.Disadvantage) {
            const detailed = this.rollEngine.rollWithDisadvantageDetailed(sides);
            roll = detailed.chosenSum;
            rolls = [detailed.sum1, detailed.sum2];
            formula = `2d${sides}@-`;
        } else {
            roll = this.rollEngine.rollDie(sides);
            rolls = [roll];
        }

        const encounterType = dungeonEncounterTypes[roll - 1];
        return {
            output: `Encounter Type: ${encounterType}`,
            dice: [{ formula: formula, rolls: rolls, result: roll }]
        };
    }

    /**
     * Generate a monster description (2d10).
     */
    rollMonster(): DetailedResult {
        const descRoll = this.rollEngine.rollDie(10);
        const abilityRoll = this.rollEngine.rollDie(10);

        const descriptor = dungeonMonsterDescriptors[descRoll - 1];
        const ability = dungeonMonsterAbilities[abilityRoll - 1];

        return {
            output: `${descriptor} creature with ${ability}`,
            dice: [
                { formula: '1d10', rolls: [descRoll], result: descRoll },
                { formula: '1d10', rolls: [abilityRoll], result: abilityRoll }
            ]
        };
    }

    /**
     * Generate a trap (2d10).
     */
    rollTrap(): DetailedResult {
        const actionRoll = this.rollEngine.rollDie(10);
        const subjectRoll = this.rollEngine.rollDie(10);

        const action = dungeonTrapActions[actionRoll - 1];
        const subject = dungeonTrapSubjects[subjectRoll - 1];

        return {
            output: `${action} trap with ${subject}`,
            dice: [
                { formula: '1d10', rolls: [actionRoll], result: actionRoll },
                { formula: '1d10', rolls: [subjectRoll], result: subjectRoll }
            ]
        };
    }

    /**
     * Roll for a dungeon feature (1d10).
     */
    rollFeature(): DetailedResult {
        const roll = this.rollEngine.rollDie(10);
        const feat = dungeonFeatureTypes[roll - 1];
        return {
            output: `Feature: ${feat}`,
            dice: [{ formula: '1d10', rolls: [roll], result: roll }]
        };
    }

    /**
     * Roll for a Natural Hazard (1d10).
     */
    /**
     * Roll for a Natural Hazard (1d10, or 1d6 if lingering).
     */
    rollNaturalHazard(isLingering: boolean = false): DetailedResult {
        const sides = isLingering ? 6 : 10;
        const roll = this.rollEngine.rollDie(sides);
        const hazard = dungeonNaturalHazards[roll - 1];
        return {
            output: `Natural Hazard: ${hazard}`,
            dice: [{ formula: `1d${sides}`, rolls: [roll], result: roll }]
        };
    }

    /**
     * Roll for a Challenge (1d10).
     */
    rollChallenge(): DetailedResult {
        const roll = this.rollEngine.rollDie(10);
        const chal = dungeonChallenges[roll - 1];
        return {
            output: `Challenge: ${chal}`,
            dice: [{ formula: '1d10', rolls: [roll], result: roll }]
        };
    }

    /**
     * Generate a full dungeon encounter.
     */
    rollFullEncounter(isLingering: boolean = false, skew: DungeonSkew = DungeonSkew.None): DetailedResult {
        const typeRes = this.rollEncounterType(isLingering, skew);
        // Extract plain type name from "Encounter Type: Monster (8)"
        // Simple regex or split
        const typeMatch = typeRes.output.match(/Encounter Type: (.*?) \(/);
        const type = typeMatch ? typeMatch[1] : typeRes.output.replace('Encounter Type: ', '');

        let output = typeRes.output;
        const diceResults: DiceResult[] = [...typeRes.dice];

        let subResult: DetailedResult | null = null;

        if (type === 'Monster') {
            subResult = this.rollMonster();
        } else if (type === 'Trap') {
            subResult = this.rollTrap();
        } else if (type === 'Feature' || type === 'Features') {
            subResult = this.rollFeature();
        } else if (type === 'Natural Hazard') {
            subResult = this.rollNaturalHazard(isLingering);
        }

        // Challenge is handled manually via juChallenge, so no sub-roll here.

        if (subResult) {
            output += `\n${subResult.output}`;
            diceResults.push(...subResult.dice);
        }

        return {
            output: output,
            dice: diceResults
        };
    }

    /**
     * Trap Procedure.
     */
    rollTrapProcedure(isSearching: boolean = true): DetailedResult {
        const trapRes = this.rollTrap();
        // DC Logic: 1d10. 1=17, 10=8.
        const dcRoll = this.rollEngine.rollDie(10);
        const dcValues = [17, 16, 15, 14, 13, 12, 11, 10, 9, 8];
        const dc = dcValues[dcRoll - 1];

        let output = `Trap: ${trapRes.output}\nPerception DC ${dc}\n`;
        if (isSearching) {
            output += 'Searching (10 min, @+): Pass=AVOID, Fail=LOCATE';
        } else {
            output += 'Passive Perception: Pass=LOCATE, Fail=TRIGGER';
        }

        const diceResults: DiceResult[] = [...trapRes.dice];
        diceResults.push({ formula: '1d10 (DC)', rolls: [dcRoll], result: dc });

        return {
            output: output,
            dice: diceResults
        };
    }
}
