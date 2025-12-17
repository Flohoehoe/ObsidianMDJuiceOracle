import { RollEngine } from './RollEngine';
import { NextScene } from './NextScene';
import {
    npcPersonalities, npcNeeds, npcMotives, npcActions, npcCombatActions, npcItalicFocuses
} from '../data/NpcActionData';

export enum NpcDisposition {
    passive = 'Passive',
    active = 'Active',
}

export enum NpcContext {
    passive = 'Passive',
    active = 'Active',
}

export enum NpcFocus {
    passive = 'Passive',
    active = 'Active',
}

export enum NpcObjective {
    defensive = 'Defensive',
    offensive = 'Offensive',
}

export enum NeedSkew {
    none = 'None',
    primitive = 'Primitive',
    complex = 'Complex',
}

export interface NpcActionResult {
    roll: number;
    result: string;
    text: string;
    allRolls?: number[];
}

export interface NpcProfileResult {
    personality: string;
    need: string;
    motive: string;
    text: string;
}

export class NpcAction {
    private rollEngine: RollEngine;
    private nextScene: NextScene;

    constructor() {
        this.rollEngine = new RollEngine();
        this.nextScene = new NextScene();
    }

    private getIndex(roll: number): number {
        return roll === 10 ? 9 : roll - 1;
    }

    public rollAction(disposition: NpcDisposition, context: NpcContext): NpcActionResult {
        const dieSize = disposition === NpcDisposition.passive ? 6 : 10;
        let roll: number;
        let allRolls: number[] = [];

        if (context === NpcContext.active) {
            // Advantage
            const result = this.rollEngine.rollWithAdvantage(dieSize);
            roll = result;
            // Note: rollWithAdvantage in RollEngine currently returns just the number. 
            // If we want the dice, we'd need to update RollEngine or simulate it here.
            // For now, we'll just use the result.
        } else if (context === NpcContext.passive) {
            // Disadvantage
            const result = this.rollEngine.rollWithDisadvantage(dieSize);
            roll = result;
        } else {
            roll = this.rollEngine.rollDie(dieSize);
        }

        const index = this.getIndex(roll);
        const action = npcActions[index];

        return {
            roll,
            result: action,
            text: `Action: ${action} (Roll: ${roll})`
        };
    }

    public rollCombatAction(focus: NpcFocus, objective: NpcObjective): NpcActionResult {
        const dieSize = focus === NpcFocus.passive ? 6 : 10;
        let roll: number;

        if (objective === NpcObjective.offensive) {
            // Advantage
            roll = this.rollEngine.rollWithAdvantage(dieSize);
        } else {
            // Disadvantage
            roll = this.rollEngine.rollWithDisadvantage(dieSize);
        }

        const index = this.getIndex(roll);
        const action = npcCombatActions[index];

        return {
            roll,
            result: action,
            text: `Combat Action: ${action} (Roll: ${roll})`
        };
    }

    public generateSimpleProfile(needSkew: NeedSkew = NeedSkew.none): NpcProfileResult {
        const persRoll = this.rollEngine.rollDie(10);
        const personality = npcPersonalities[this.getIndex(persRoll)];

        // Need with skew
        let needRoll: number;
        if (needSkew === NeedSkew.primitive) {
            needRoll = this.rollEngine.rollWithDisadvantage(10);
        } else if (needSkew === NeedSkew.complex) {
            needRoll = this.rollEngine.rollWithAdvantage(10);
        } else {
            needRoll = this.rollEngine.rollDie(10);
        }
        const need = npcNeeds[this.getIndex(needRoll)];

        // Motive
        const motiveRoll = this.rollEngine.rollDie(10);
        let motive = npcMotives[this.getIndex(motiveRoll)];

        // Expand Motive (Stubbed for now as we lack full dependencies)
        if (motive === 'History') {
            motive += ' (History - Not Implemented)';
        } else if (motive === 'Focus') {
            const focusResult = this.nextScene.rollFocus();
            motive += ` (Focus: ${focusResult.focus})`;
            if (npcItalicFocuses.has(focusResult.focus)) {
                motive += ' -> [Expansion Not Implemented]';
            }
        }

        return {
            personality,
            need,
            motive,
            text: `Profile:\nPersonality: ${personality}\nNeed: ${need}\nMotive: ${motive}`
        };
    }
}
