import { RollEngine } from './RollEngine';
import {
    eventFocusTypes,
    modifierWords,
    ideaWords,
    eventWords,
    personWords,
    objectWords
} from '../data/RandomEventData';

export class RandomEvent {
    private rollEngine: RollEngine;

    constructor() {
        this.rollEngine = new RollEngine();
    }

    public generate(): string {
        // Roll for focus (1d10)
        const focusRoll = this.rollEngine.rollDie(10);
        const focus = eventFocusTypes[focusRoll - 1];

        // Roll for modifier (1d10)
        const modifierRoll = this.rollEngine.rollDie(10);
        const modifier = modifierWords[modifierRoll - 1];

        // Roll for Idea Category (1d10)
        const categoryRoll = this.rollEngine.rollDie(10);

        let idea = '';
        let categoryName = '';

        // Roll for word within category (1d10)
        const wordRoll = this.rollEngine.rollDie(10);
        const wordIndex = wordRoll - 1;

        if (categoryRoll >= 1 && categoryRoll <= 3) {
            categoryName = 'Idea';
            idea = ideaWords[wordIndex];
        } else if (categoryRoll >= 4 && categoryRoll <= 6) {
            categoryName = 'Event';
            idea = eventWords[wordIndex];
        } else if (categoryRoll >= 7 && categoryRoll <= 8) {
            categoryName = 'Person';
            idea = personWords[wordIndex];
        } else {
            categoryName = 'Object';
            idea = objectWords[wordIndex];
        }

        // Format: 
        // Focus: [Focus]
        // Meaning: [Modifier] [Idea] ([Category])
        return `Random Event: ${focus}\nMeaning: ${modifier} ${idea} (${categoryName})\n<small>🎲 Focus 1d10: ${focusRoll} | Mod 1d10: ${modifierRoll} | Cat 1d10: ${categoryRoll} | Word 1d10: ${wordRoll}</small>`;
    }

    public generateModifierAndIdea(): string {
        // Roll for modifier (1d10)
        const modifierRoll = this.rollEngine.rollDie(10);
        const modifier = modifierWords[modifierRoll - 1];

        // Roll for Idea Category (1d10)
        const categoryRoll = this.rollEngine.rollDie(10);
        let idea = '';
        let categoryName = '';

        // Roll for word within category (1d10)
        const wordRoll = this.rollEngine.rollDie(10);
        const wordIndex = wordRoll - 1;

        if (categoryRoll >= 1 && categoryRoll <= 3) {
            categoryName = 'Idea';
            idea = ideaWords[wordIndex];
        } else if (categoryRoll >= 4 && categoryRoll <= 6) {
            categoryName = 'Event';
            idea = eventWords[wordIndex];
        } else if (categoryRoll >= 7 && categoryRoll <= 8) {
            categoryName = 'Person';
            idea = personWords[wordIndex];
        } else {
            categoryName = 'Object';
            idea = objectWords[wordIndex];
        }

        return `${modifier} ${idea} (${categoryName})`;
    }

    public rollModifier(): string {
        const roll = this.rollEngine.rollDie(10);
        return modifierWords[roll - 1];
    }

    public rollIdea(): string {
        const roll = this.rollEngine.rollDie(10);
        return ideaWords[roll - 1];
    }

    public rollEvent(): string {
        const roll = this.rollEngine.rollDie(10);
        return eventWords[roll - 1];
    }

    public rollPerson(): string {
        const roll = this.rollEngine.rollDie(10);
        return personWords[roll - 1];
    }

    public rollObject(): string {
        const roll = this.rollEngine.rollDie(10);
        return objectWords[roll - 1];
    }
}
