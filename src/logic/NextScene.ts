import { RollEngine } from './RollEngine';
import { InterruptPlotPoint, InterruptPlotPointResult } from './InterruptPlotPoint';
import { focuses } from '../data/NextSceneData';

export enum SceneType {
    normal = 'Normal',
    alterAdd = 'Alter (Add Focus)',
    alterRemove = 'Alter (Remove Focus)',
    interruptFavorable = 'Interrupt (Favorable)',
    interruptUnfavorable = 'Interrupt (Unfavorable)',
}

export interface NextSceneResult {
    fateDice: number[];
    fateSum: number;
    sceneType: SceneType;
    text: string;
}

export interface FocusResult {
    roll: number;
    focus: string;
    text: string;
}

export interface NextSceneWithFollowUpResult {
    sceneResult: NextSceneResult;
    focusResult?: FocusResult;
    plotPointResult?: InterruptPlotPointResult;
    text: string;
}

export class NextScene {
    private rollEngine: RollEngine;
    private plotPoint: InterruptPlotPoint;

    constructor() {
        this.rollEngine = new RollEngine();
        this.plotPoint = new InterruptPlotPoint();
    }

    public determineScene(): NextSceneResult {
        // Roll 2 Fate dice
        // rollFateDie() returns -1, 0, 1.
        // We need 2 dice.
        const leftDie = this.rollEngine.rollFateDie();
        const rightDie = this.rollEngine.rollFateDie();
        const fateDice = [leftDie, rightDie];
        const fateSum = leftDie + rightDie;

        const sceneType = this.interpretFateDice(leftDie, rightDie);

        return {
            fateDice,
            fateSum,
            sceneType,
            text: `Next Scene: ${this.diceToSymbols(fateDice)} -> ${sceneType}`
        };
    }

    public determineSceneWithFollowUp(): NextSceneWithFollowUpResult {
        const sceneResult = this.determineScene();
        let focusResult: FocusResult | undefined;
        let plotPointResult: InterruptPlotPointResult | undefined;

        if (sceneResult.sceneType === SceneType.alterAdd || sceneResult.sceneType === SceneType.alterRemove) {
            focusResult = this.rollFocus();
        } else if (sceneResult.sceneType === SceneType.interruptFavorable || sceneResult.sceneType === SceneType.interruptUnfavorable) {
            plotPointResult = this.plotPoint.generate();
        }

        const text = this.buildInterpretation(sceneResult, focusResult, plotPointResult);

        return {
            sceneResult,
            focusResult,
            plotPointResult,
            text
        };
    }

    public rollFocus(): FocusResult {
        const roll = this.rollEngine.rollDie(10);
        const index = roll === 10 ? 9 : roll - 1;
        const focus = focuses[index];

        return {
            roll,
            focus,
            text: `Focus: ${focus}`
        };
    }

    private interpretFateDice(left: number, right: number): SceneType {
        // + + = Alter (Add)
        if (left === 1 && right === 1) return SceneType.alterAdd;
        // + - = Alter (Remove)
        if (left === 1 && right === -1) return SceneType.alterRemove;
        // - + = Interrupt (Favorable)
        if (left === -1 && right === 1) return SceneType.interruptFavorable;
        // - - = Interrupt (Unfavorable)
        if (left === -1 && right === -1) return SceneType.interruptUnfavorable;
        // All other combinations = Normal
        return SceneType.normal;
    }

    private diceToSymbols(dice: number[]): string {
        return dice.map(d => {
            if (d === 1) return '+';
            if (d === -1) return '-';
            return '0';
        }).join(' ');
    }

    private buildInterpretation(
        scene: NextSceneResult,
        focus?: FocusResult,
        plotPoint?: InterruptPlotPointResult
    ): string {
        let text = `Next Scene: (${this.diceToSymbols(scene.fateDice)}) ${scene.sceneType}`;

        if (focus) {
            text += `\nFocus: ${focus.focus}`;
        }
        if (plotPoint) {
            text += `\nPlot Point: ${plotPoint.category} - ${plotPoint.event}`;
        }

        return text;
    }
}
