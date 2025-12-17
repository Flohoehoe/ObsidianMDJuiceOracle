import { RollEngine } from './RollEngine';
import { informationTypes, informationTopics, companionResponses, dialogTopics } from '../data/ExtendedNpcConversationData';

export enum SkewType {
    none = 'None',
    advantage = 'Advantage',
    disadvantage = 'Disadvantage',
}

export interface InformationResult {
    typeRoll: number;
    topicRoll: number;
    informationType: string;
    topic: string;
    text: string;
}

export interface CompanionResponseResult {
    roll: number;
    response: string;
    skew: SkewType;
    allRolls: number[];
    favorLevel: string;
}

export interface DialogTopicResult {
    roll: number;
    topic: string;
}

export class ExtendedNpcConversation {
    private rollEngine: RollEngine;

    constructor() {
        this.rollEngine = new RollEngine();
    }

    public rollInformation(): InformationResult {
        const typeRoll = this.rollEngine.rollDie(100);
        const topicRoll = this.rollEngine.rollDie(100);

        const informationType = informationTypes[typeRoll - 1];
        const topic = informationTopics[topicRoll - 1];

        return {
            typeRoll,
            topicRoll,
            informationType,
            topic,
            text: `${informationType} ${topic}`
        };
    }

    public rollCompanionResponse(skew: SkewType = SkewType.none): CompanionResponseResult {
        let roll: number;
        let allRolls: number[] = [];

        switch (skew) {
            case SkewType.advantage:
                const resultAdv = this.rollEngine.rollWithAdvantageDetailed(100);
                roll = resultAdv.chosenSum;
                allRolls = [resultAdv.sum1, resultAdv.sum2];
                break;
            case SkewType.disadvantage:
                const resultDis = this.rollEngine.rollWithDisadvantageDetailed(100);
                roll = resultDis.chosenSum;
                allRolls = [resultDis.sum1, resultDis.sum2];
                break;
            case SkewType.none:
                roll = this.rollEngine.rollDie(100);
                allRolls = [roll];
                break;
        }

        const response = companionResponses[roll - 1];

        return {
            roll,
            response,
            skew,
            allRolls,
            favorLevel: this.getFavorLevel(roll)
        };
    }

    public rollDialogTopic(): DialogTopicResult {
        const roll = this.rollEngine.rollDie(100);
        const topic = dialogTopics[roll - 1];

        return {
            roll,
            topic
        };
    }

    private getFavorLevel(roll: number): string {
        if (roll <= 20) return 'Strongly Opposed';
        if (roll <= 40) return 'Hesitant';
        if (roll <= 60) return 'Neutral/Questioning';
        if (roll <= 80) return 'Cautious Support';
        return 'Strongly In Favor';
    }
}
