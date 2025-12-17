import { RollEngine } from './RollEngine';
import { DetailsGenerator } from './DetailsGenerator';
import { RandomEvent } from './RandomEvent';
import { NpcAction } from './NpcAction';
import { NameGenerator } from './NameGenerator';
import {
    settlementNamePrefixes,
    settlementNameSuffixes,
    settlementEstablishments,
    settlementEstablishmentDescriptions,
    settlementArtisans,
    settlementArtisanDescriptions,
    settlementNews,
    settlementNewsDescriptions
} from '../data/SettlementData';

export enum SettlementType {
    Village = 'village',
    City = 'city'
}

export interface SettlementNameResult {
    prefixRoll: number;
    prefix: string;
    suffixRoll: number;
    suffix: string;
    name: string;
    text: string;
}

export interface SettlementDetailResult {
    detailType: string;
    roll: number;
    result: string;
    subRoll?: number;
    subResult?: string;
    description?: string;
    dieSize?: number;
    text: string;
}

export interface EstablishmentCountResult {
    count: number;
    dice: number[];
    settlementType: SettlementType;
    skewUsed: string;
    text: string;
}

export interface MultiEstablishmentResult {
    countResult: EstablishmentCountResult;
    establishments: SettlementDetailResult[];
    text: string;
}

export interface FullSettlementResult {
    name: SettlementNameResult;
    establishment: SettlementDetailResult;
    news: SettlementDetailResult;
    text: string;
}

export interface CompleteSettlementResult {
    settlementType: SettlementType;
    name: SettlementNameResult;
    establishments: MultiEstablishmentResult;
    news: SettlementDetailResult;
    text: string;
}

export interface EstablishmentNameResult {
    colorRoll: number;
    color: string;
    shortColor: string;
    colorEmoji: string;
    objectRoll: number;
    object: string;
    name: string;
    text: string;
}

export interface SettlementPropertiesResult {
    property1: any;
    property2: any;
    text: string;
}

export interface SimpleNpcResult {
    name: any;
    profile: any;
    text: string;
}

export class Settlement {
    private rollEngine: RollEngine;
    private details: DetailsGenerator;
    private randomEvent: RandomEvent;
    private npcAction: NpcAction;
    private nameGenerator: NameGenerator;

    // Static accessors for data
    static get namePrefixes() { return settlementNamePrefixes; }
    static get nameSuffixes() { return settlementNameSuffixes; }
    static get establishments() { return settlementEstablishments; }
    static get establishmentDescriptions() { return settlementEstablishmentDescriptions; }
    static get artisans() { return settlementArtisans; }
    static get artisanDescriptions() { return settlementArtisanDescriptions; }
    static get news() { return settlementNews; }
    static get newsDescriptions() { return settlementNewsDescriptions; }

    constructor() {
        this.rollEngine = new RollEngine();
        this.details = new DetailsGenerator();
        this.randomEvent = new RandomEvent();
        this.npcAction = new NpcAction();
        this.nameGenerator = new NameGenerator();
    }

    public generateName(): SettlementNameResult {
        const prefixRoll = this.rollEngine.rollDie(10);
        const suffixRoll = this.rollEngine.rollDie(10);

        const prefix = settlementNamePrefixes[prefixRoll === 10 ? 9 : prefixRoll - 1];
        const suffix = settlementNameSuffixes[suffixRoll === 10 ? 9 : suffixRoll - 1];
        const name = `${prefix}${suffix}`;

        return {
            prefixRoll,
            prefix,
            suffixRoll,
            suffix,
            name,
            text: `Settlement: ${name}`
        };
    }

    public rollEstablishment(isVillage: boolean = false): SettlementDetailResult {
        const dieSize = isVillage ? 6 : 10;
        const roll = this.rollEngine.rollDie(dieSize);
        const index = roll === dieSize ? dieSize - 1 : roll - 1;
        let establishment = settlementEstablishments[index];
        const description = settlementEstablishmentDescriptions[establishment];

        // If artisan, roll on artisan table
        let artisan: string | undefined;
        let artisanRoll: number | undefined;
        let artisanDescription: string | undefined;

        if (establishment === 'Artisan') {
            artisanRoll = this.rollEngine.rollDie(10);
            const artisanIndex = artisanRoll === 10 ? 9 : artisanRoll - 1;
            artisan = settlementArtisans[artisanIndex];
            artisanDescription = settlementArtisanDescriptions[artisan];
            establishment = `${artisan} (Artisan)`;
        }

        let text = `Establishment (d${dieSize}): ${establishment}`;
        if (artisan) {
            text += ` [Artisan: ${artisan}]`;
        }

        return {
            detailType: 'Establishment',
            roll,
            result: establishment,
            subRoll: artisanRoll,
            subResult: artisan,
            description: artisanDescription || description,
            dieSize,
            text
        };
    }

    public rollArtisan(): SettlementDetailResult {
        const roll = this.rollEngine.rollDie(10);
        const index = roll === 10 ? 9 : roll - 1;
        const artisan = settlementArtisans[index];
        const description = settlementArtisanDescriptions[artisan];

        return {
            detailType: 'Artisan',
            roll,
            result: artisan,
            description,
            text: `Artisan: ${artisan}`
        };
    }

    public rollNews(): SettlementDetailResult {
        const roll = this.rollEngine.rollDie(10);
        const index = roll === 10 ? 9 : roll - 1;
        const newsItem = settlementNews[index];
        const description = settlementNewsDescriptions[newsItem];

        return {
            detailType: 'News',
            roll,
            result: newsItem,
            description,
            text: `News: ${newsItem}`
        };
    }

    public rollEstablishmentCount(type: SettlementType): EstablishmentCountResult {
        const dice = [this.rollEngine.rollDie(6), this.rollEngine.rollDie(6)];
        let count: number;
        let skewUsed: string;

        if (type === SettlementType.Village) {
            // Disadvantage: take lower
            count = dice[0] < dice[1] ? dice[0] : dice[1];
            skewUsed = '@- (disadvantage)';
        } else {
            // Advantage: take higher
            count = dice[0] > dice[1] ? dice[0] : dice[1];
            skewUsed = '@+ (advantage)';
        }

        return {
            count,
            dice,
            settlementType: type,
            skewUsed,
            text: `Establishments: ${count} (${skewUsed})`
        };
    }

    public generateEstablishments(type: SettlementType): MultiEstablishmentResult {
        const countResult = this.rollEstablishmentCount(type);
        const isVillage = type === SettlementType.Village;

        const establishments: SettlementDetailResult[] = [];
        for (let i = 0; i < countResult.count; i++) {
            establishments.push(this.rollEstablishment(isVillage));
        }

        const estList = establishments.map(e => e.result).join(', ');
        return {
            countResult,
            establishments,
            text: `Establishments (${countResult.count}): ${estList}`
        };
    }

    public generateFull(): FullSettlementResult {
        const name = this.generateName();
        const establishment = this.rollEstablishment();
        const news = this.rollNews();

        return {
            name,
            establishment,
            news,
            text: `${name.name}\n  Has: ${establishment.result}\n  News: ${news.result}`
        };
    }

    public generateVillage(): CompleteSettlementResult {
        const name = this.generateName();
        const establishments = this.generateEstablishments(SettlementType.Village);
        const news = this.rollNews();

        const buffer: string[] = [];
        buffer.push(`Village: ${name.name}`);
        buffer.push(`Establishments (${establishments.countResult.count}):`);
        for (const est of establishments.establishments) {
            buffer.push(`  • ${est.result}`);
        }
        buffer.push(`News: ${news.result}`);

        return {
            settlementType: SettlementType.Village,
            name,
            establishments,
            news,
            text: buffer.join('\n')
        };
    }

    public generateCity(): CompleteSettlementResult {
        const name = this.generateName();
        const establishments = this.generateEstablishments(SettlementType.City);
        const news = this.rollNews();

        const buffer: string[] = [];
        buffer.push(`City: ${name.name}`);
        buffer.push(`Establishments (${establishments.countResult.count}):`);
        for (const est of establishments.establishments) {
            buffer.push(`  • ${est.result}`);
        }
        buffer.push(`News: ${news.result}`);

        return {
            settlementType: SettlementType.City,
            name,
            establishments,
            news,
            text: buffer.join('\n')
        };
    }

    // Quest dependency methods
    public generateEstablishmentName(): EstablishmentNameResult {
        const colorResult = this.details.generate('color');
        const objectResult = this.randomEvent.generate('object');

        // Extract just the color name (without the full description)
        const colorParts = colorResult.result.split(' ');
        const shortColor = colorParts.length > 0 ? colorParts[0] : colorResult.result;

        const name = `The ${shortColor} ${objectResult.result}`;

        return {
            colorRoll: colorResult.roll,
            color: colorResult.result,
            shortColor,
            colorEmoji: colorResult.emoji || '',
            objectRoll: objectResult.roll,
            object: objectResult.result,
            name,
            text: `Establishment: ${colorResult.emoji || ''} ${name}`
        };
    }

    public generateProperties(): SettlementPropertiesResult {
        const prop1 = this.details.generate('property');
        const prop2 = this.details.generate('property');

        return {
            property1: prop1,
            property2: prop2,
            text: `Properties: ${prop1.intensityDescription} ${prop1.property} + ${prop2.intensityDescription} ${prop2.property}`
        };
    }

    public generateSimpleNpc(needSkew: string = 'none'): SimpleNpcResult {
        const nameResult = this.nameGenerator.generateName();
        const profileResult = this.npcAction.generateProfile();

        return {
            name: nameResult,
            profile: profileResult,
            text: `${nameResult.name}: ${profileResult.personality}, ${profileResult.need}, ${profileResult.motive}`
        };
    }
}
