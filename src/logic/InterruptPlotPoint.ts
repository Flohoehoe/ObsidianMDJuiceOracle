import { RollEngine } from './RollEngine';
import {
    categories, actionEvents, tensionEvents, mysteryEvents, socialEvents, personalEvents
} from '../data/InterruptPlotPointData';

export interface InterruptPlotPointResult {
    categoryRoll: number;
    category: string;
    eventRoll: number;
    event: string;
    text: string;
}

export class InterruptPlotPoint {
    private rollEngine: RollEngine;

    constructor() {
        this.rollEngine = new RollEngine();
    }

    public generate(): InterruptPlotPointResult {
        const categoryRoll = this.rollEngine.rollDie(10);
        const eventRoll = this.rollEngine.rollDie(10);

        const categoryKey = categoryRoll === 10 ? 0 : categoryRoll;
        const category = categories[categoryKey] || 'Action';

        const eventIndex = eventRoll === 10 ? 9 : eventRoll - 1;
        let event: string;

        switch (category) {
            case 'Action': event = actionEvents[eventIndex]; break;
            case 'Tension': event = tensionEvents[eventIndex]; break;
            case 'Mystery': event = mysteryEvents[eventIndex]; break;
            case 'Social': event = socialEvents[eventIndex]; break;
            case 'Personal': event = personalEvents[eventIndex]; break;
            default: event = actionEvents[eventIndex];
        }

        return {
            categoryRoll,
            category,
            eventRoll,
            event,
            text: `Interrupt (${category}): ${event}`
        };
    }
}
