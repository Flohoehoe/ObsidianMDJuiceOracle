import { RollEngine } from './RollEngine';
import { DetailsGenerator } from './DetailsGenerator';
import { DungeonGenerator } from './DungeonGenerator';
import { RandomEvent } from './RandomEvent';
import { Wilderness } from './Wilderness';
import { Settlement } from './Settlement';
import { eventWords, personWords, objectWords } from '../data/RandomEventData';
import { dungeonMonsterDescriptors, dungeonFeatureTypes } from '../data/DungeonData';
import { colors } from '../data/DetailsData';
import {
    questObjectives,
    questDescriptions,
    questFocuses,
    questPrepositions,
    questLocations,
    italicDescriptions,
    italicFocuses,
    italicLocations
} from '../data/QuestData';

export interface QuestResult {
    objectiveRoll: number;
    objective: string;
    descriptionRoll: number;
    description: string;
    descriptionSubRoll?: number;
    descriptionExpanded?: string;
    focusRoll: number;
    focus: string;
    focusSubRoll?: number;
    focusExpanded?: string;
    prepositionRoll: number;
    preposition: string;
    locationRoll: number;
    location: string;
    locationSubRoll?: number;
    locationExpanded?: string;
    questSentence: string;
    text: string;
}

export class Quest {
    private rollEngine: RollEngine;
    private details: DetailsGenerator;
    private dungeon: DungeonGenerator;
    private randomEvent: RandomEvent;
    private wilderness: Wilderness;
    private settlement: Settlement;

    // Static accessors for data
    static get objectives() { return questObjectives; }
    static get descriptions() { return questDescriptions; }
    static get focuses() { return questFocuses; }
    static get prepositions() { return questPrepositions; }
    static get locations() { return questLocations; }

    constructor() {
        this.rollEngine = new RollEngine();
        this.details = new DetailsGenerator();
        this.dungeon = new DungeonGenerator();
        this.randomEvent = new RandomEvent();
        this.wilderness = new Wilderness();
        this.settlement = new Settlement();
    }

    public generate(): QuestResult {
        // Roll for each component
        const objRoll = this.rollEngine.rollDie(10);
        const descRoll = this.rollEngine.rollDie(10);
        const focusRoll = this.rollEngine.rollDie(10);
        const prepRoll = this.rollEngine.rollDie(10);
        const locRoll = this.rollEngine.rollDie(10);

        // Get base values
        const objective = questObjectives[objRoll === 10 ? 9 : objRoll - 1];
        const description = questDescriptions[descRoll === 10 ? 9 : descRoll - 1];
        const focus = questFocuses[focusRoll === 10 ? 9 : focusRoll - 1];
        const preposition = questPrepositions[prepRoll === 10 ? 9 : prepRoll - 1];
        const location = questLocations[locRoll === 10 ? 9 : locRoll - 1];

        // Expand italicized entries
        const descriptionExpansion = this._expandDescription(description);
        const focusExpansion = this._expandFocus(focus);
        const locationExpansion = this._expandLocation(location);

        // Build display values
        const descriptionDisplay = descriptionExpansion
            ? descriptionExpansion.expanded
            : description;
        const focusDisplay = focusExpansion
            ? focusExpansion.expanded
            : focus;
        const locationDisplay = locationExpansion
            ? locationExpansion.expanded
            : location;

        const questSentence = `${objective} the ${descriptionDisplay} ${focusDisplay} ${preposition} the ${locationDisplay}`;

        let text = `Quest: ${questSentence}`;
        if (descriptionExpansion) {
            text += `\n  Description: ${description} → ${descriptionExpansion.expanded}`;
        }
        if (focusExpansion) {
            text += `\n  Focus: ${focus} → ${focusExpansion.expanded}`;
        }
        if (locationExpansion) {
            text += `\n  Location: ${location} → ${locationExpansion.expanded}`;
        }

        return {
            objectiveRoll: objRoll,
            objective,
            descriptionRoll: descRoll,
            description,
            descriptionSubRoll: descriptionExpansion?.subRoll,
            descriptionExpanded: descriptionExpansion?.expanded,
            focusRoll: focusRoll,
            focus,
            focusSubRoll: focusExpansion?.subRoll,
            focusExpanded: focusExpansion?.expanded,
            prepositionRoll: prepRoll,
            preposition,
            locationRoll: locRoll,
            location,
            locationSubRoll: locationExpansion?.subRoll,
            locationExpanded: locationExpansion?.expanded,
            questSentence,
            text
        };
    }

    private _expandDescription(description: string): { subRoll: number, expanded: string } | null {
        if (!italicDescriptions.has(description)) return null;

        switch (description) {
            case 'Colorful':
                // Use color table
                const subRoll = this.rollEngine.rollDie(10);
                const colorIndex = subRoll === 10 ? 9 : subRoll - 1;
                const expanded = colors[colorIndex];
                return { subRoll, expanded };
            default:
                return null;
        }
    }

    private _expandFocus(focus: string): { subRoll: number, expanded: string } | null {
        if (!italicFocuses.has(focus)) return null;

        const subRoll = this.rollEngine.rollDie(10);
        const subIndex = subRoll === 10 ? 9 : subRoll - 1;
        let expanded: string;

        switch (focus) {
            case 'Monster':
                // Use monster descriptors from dungeon generator
                expanded = dungeonMonsterDescriptors[subIndex];
                return { subRoll, expanded };
            case 'Event':
                // Use event words from random event data
                expanded = eventWords[subIndex];
                return { subRoll, expanded };
            case 'Environment':
                // Use wilderness environments
                expanded = Wilderness.environments[subIndex];
                return { subRoll, expanded };
            case 'Person':
                // Use person words from random event data
                expanded = personWords[subIndex];
                return { subRoll, expanded };
            case 'Location':
                // Generate a settlement name for location
                const settlementName = this.settlement.generateName();
                return { subRoll, expanded: settlementName.name };
            case 'Object':
                // Use object words from random event data
                expanded = objectWords[subIndex];
                return { subRoll, expanded };
            default:
                return null;
        }
    }

    private _expandLocation(location: string): { subRoll: number, expanded: string } | null {
        if (!italicLocations.has(location)) return null;

        const subRoll = this.rollEngine.rollDie(10);
        const subIndex = subRoll === 10 ? 9 : subRoll - 1;
        let expanded: string;

        switch (location) {
            case 'Dungeon Feature':
                // Use dungeon feature types
                expanded = dungeonFeatureTypes[subIndex];
                return { subRoll, expanded };
            case 'Dungeon':
                // Generate a dungeon name
                const dungeonName = this.dungeon.generateName();
                expanded = dungeonName.metadata?.name || dungeonName.output;
                return { subRoll, expanded };
            case 'Environment':
                // Use wilderness environments
                expanded = Wilderness.environments[subIndex];
                return { subRoll, expanded };
            case 'Event':
                // Use event words from random event data
                expanded = eventWords[subIndex];
                return { subRoll, expanded };
            case 'Natural Hazard':
                // Use wilderness natural hazards
                expanded = Wilderness.naturalHazards[subIndex];
                return { subRoll, expanded };
            case 'Settlement':
                // Generate a settlement name
                const settlementName = this.settlement.generateName();
                return { subRoll, expanded: settlementName.name };
            case 'Wilderness Feature':
                // Use wilderness features
                expanded = Wilderness.features[subIndex];
                return { subRoll, expanded };
            default:
                return null;
        }
    }
}
