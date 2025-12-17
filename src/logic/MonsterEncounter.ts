import { RollEngine } from './RollEngine';
import {
    monsterTable, monsterFullNames, environmentFormulas, environmentNames
} from '../data/MonsterEncounterData';

export enum MonsterDifficulty {
    easy = 'Easy',
    medium = 'Medium',
    hard = 'Hard',
    boss = 'Boss',
}

export interface MonsterCount {
    code: string;
    name: string;
    count: number;
    skewSymbol: string;
}

export interface FullMonsterEncounterResult {
    row: number;
    difficulty: MonsterDifficulty;
    hasBoss: boolean;
    bossMonster?: string;
    monsters: MonsterCount[];
    environmentRow: number;
    environmentFormula: string;
    wasDoubles: boolean;
    isForest: boolean;
    text: string;
}

export interface MonsterTracksResult {
    row: number;
    tracks: string;
    modifier: number;
    text: string;
}

export class MonsterEncounter {
    private rollEngine: RollEngine;

    constructor() {
        this.rollEngine = new RollEngine();
    }

    public rollTracks(row?: number): MonsterTracksResult {
        // Roll 1d6-1 for modifier
        const tracksRoll = this.rollEngine.rollDie(6);
        const modifier = tracksRoll - 1;

        let actualRow: number;
        if (row !== undefined) {
            actualRow = Math.max(0, Math.min(11, row));
        } else {
            // Roll d10 with disadvantage (@-)
            const rowRoll = this.rollEngine.rollWithDisadvantage(10);
            actualRow = rowRoll === 10 ? 9 : rowRoll - 1;
        }

        const tracksCode = monsterTable[actualRow][0]; // Column 0 is tracks
        const tracksName = monsterFullNames[tracksCode] || tracksCode;

        return {
            row: actualRow,
            tracks: tracksName,
            modifier,
            text: `Tracks: ${tracksName} (modifier: ${modifier})`
        };
    }

    private rollMonsterRowByEnvironment(environmentRow: number): { row: number, wasDoubles: boolean, isForest: boolean } {
        const idx = Math.max(0, Math.min(9, environmentRow - 1));
        const formula = environmentFormulas[idx];
        const modifier = formula.modifier;
        const advantageType = formula.advantage;
        const isForest = environmentRow === 6;

        let baseRoll: number;
        let wasDoubles = false;

        if (advantageType === '+') {
            // Advantage: roll 2d6, take higher
            const die1 = this.rollEngine.rollDie(6);
            const die2 = this.rollEngine.rollDie(6);
            wasDoubles = die1 === die2;
            baseRoll = Math.max(die1, die2);
        } else if (advantageType === '-') {
            // Disadvantage: roll 2d6, take lower
            const die1 = this.rollEngine.rollDie(6);
            const die2 = this.rollEngine.rollDie(6);
            wasDoubles = die1 === die2;
            baseRoll = Math.min(die1, die2);
        } else {
            // Straight roll
            baseRoll = this.rollEngine.rollDie(6);
        }

        // If doubles, this is a Bandit encounter
        if (wasDoubles) {
            return {
                row: 11, // ** row (Bandits)
                wasDoubles: true,
                isForest
            };
        }

        // Calculate the row: base + modifier, clamped to 1-10 (then converted to 0-9)
        const rawRow = baseRoll + modifier;
        let row = Math.max(1, Math.min(10, rawRow)) - 1; // Convert to 0-indexed

        // Special case: Forest environment and row 6 (index 5) = use Blights (* row)
        if (isForest && row === 5) {
            row = 10; // * row (Blights)
        }

        return {
            row,
            wasDoubles: false,
            isForest
        };
    }

    private rollMonsterCount(skewSymbol: string): number {
        let baseRoll: number;

        if (skewSymbol === '+') {
            // Advantage in Juice context: take LOWER die (results in fewer monsters)
            baseRoll = this.rollEngine.rollWithDisadvantage(6);
        } else if (skewSymbol === '-') {
            // Disadvantage in Juice context: take HIGHER die (results in more monsters)
            baseRoll = this.rollEngine.rollWithAdvantage(6);
        } else {
            baseRoll = this.rollEngine.rollDie(6);
        }

        // Result is 1d6-1, minimum 0
        return Math.max(0, Math.min(5, baseRoll - 1));
    }

    private difficultyToColumn(difficulty: MonsterDifficulty): number {
        switch (difficulty) {
            case MonsterDifficulty.easy: return 1;
            case MonsterDifficulty.medium: return 2;
            case MonsterDifficulty.hard: return 3;
            case MonsterDifficulty.boss: return 4;
            default: return 1;
        }
    }

    private getEnvironmentFormula(environmentRow: number): string {
        const idx = Math.max(0, Math.min(9, environmentRow - 1));
        const formula = environmentFormulas[idx];
        return `+${formula.modifier}@${formula.advantage}`;
    }

    public generateFullEncounter(environmentRow: number): FullMonsterEncounterResult {
        // Step 1: Roll for monster row
        const rowResult = this.rollMonsterRowByEnvironment(environmentRow);
        const row = rowResult.row;
        const monsterRowDoubles = rowResult.wasDoubles;
        const isForest = rowResult.isForest;

        // Step 2: Roll 2d10 for difficulty
        const diffDie1 = this.rollEngine.rollDie(10);
        const diffDie2 = this.rollEngine.rollDie(10);

        const wasDoubles = diffDie1 === diffDie2;
        const diffRoll = diffDie1;

        let difficulty: MonsterDifficulty;
        if (wasDoubles) {
            difficulty = MonsterDifficulty.boss;
        } else if (diffRoll >= 1 && diffRoll <= 4) {
            difficulty = MonsterDifficulty.easy;
        } else if (diffRoll >= 5 && diffRoll <= 8) {
            difficulty = MonsterDifficulty.medium;
        } else {
            difficulty = MonsterDifficulty.hard;
        }

        // Step 3: Determine which monsters are in this encounter
        const maxColumn = this.difficultyToColumn(difficulty);
        const hasBoss = wasDoubles;
        let bossMonster: string | undefined;

        if (hasBoss) {
            const bossCode = monsterTable[row][4]; // Boss column
            bossMonster = monsterFullNames[bossCode] || bossCode;
        }

        // Roll counts for each monster type (columns 1-3 based on difficulty)
        const monsters: MonsterCount[] = [];
        // Clamp maxColumn to 3 because column 4 is Boss, which is handled separately
        const loopMax = Math.min(3, maxColumn);

        for (let col = 1; col <= loopMax; col++) {
            const monsterCode = monsterTable[row][col];
            const monsterName = monsterFullNames[monsterCode] || monsterCode;

            let skewSymbol = '';
            if (monsterCode.startsWith('+ ')) skewSymbol = '+';
            else if (monsterCode.startsWith('- ')) skewSymbol = '-';

            const count = this.rollMonsterCount(skewSymbol);
            monsters.push({
                code: monsterCode,
                name: monsterName,
                count,
                skewSymbol
            });
        }

        // Build text summary
        const parts: string[] = [];
        if (hasBoss && bossMonster) {
            parts.push(`1× ${bossMonster} (Boss)`);
        }
        for (const m of monsters) {
            if (m.count > 0) {
                parts.push(`${m.count}× ${m.name}`);
            }
        }
        const text = parts.length > 0 ? parts.join(', ') : 'No monsters appeared';

        return {
            row,
            difficulty,
            hasBoss,
            bossMonster,
            monsters,
            environmentRow,
            environmentFormula: this.getEnvironmentFormula(environmentRow),
            wasDoubles: wasDoubles || monsterRowDoubles,
            isForest,
            text: `Encounter: ${text}`
        };
    }
}
