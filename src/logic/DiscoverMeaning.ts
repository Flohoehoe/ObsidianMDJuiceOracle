import { RollEngine } from './RollEngine';
import { adjectives, nouns } from '../data/MeaningData';

export class DiscoverMeaning {
    private rollEngine: RollEngine;

    constructor() {
        this.rollEngine = new RollEngine();
    }

    public generate(): string {
        const adjRoll = this.rollEngine.rollDie(20);
        const nounRoll = this.rollEngine.rollDie(20);

        const adjective = adjectives[adjRoll - 1];
        const noun = nouns[nounRoll - 1];

        // Format: [Adjective] [Noun]
        return `${adjective} ${noun}`;
    }
}
