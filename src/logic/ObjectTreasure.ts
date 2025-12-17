import { RollEngine } from './RollEngine';
import { DetailsGenerator } from './DetailsGenerator';
import {
    trinketQualities, trinketMaterials, trinketTypes,
    treasureQualities, treasureContainers, treasureContents,
    documentTypes, documentContents, documentSubjects,
    accessoryQualities, accessoryMaterials, accessoryTypes,
    weaponQualities, weaponMaterials, weaponTypes,
    armorQualities, armorMaterials, armorTypes,
    treasureCategories
} from '../data/ObjectTreasureData';

export enum SkewType {
    None = 'None',
    Advantage = 'Advantage',
    Disadvantage = 'Disadvantage',
}

export interface ObjectTreasureResult {
    category: string;
    quality: string;
    material: string;
    itemType: string;
    text: string;
}

export interface ItemCreationResult {
    baseItem: ObjectTreasureResult;
    property1: string;
    property2: string;
    color?: string;
    text: string;
}

export class ObjectTreasure {
    private rollEngine: RollEngine;
    private details: DetailsGenerator;

    constructor() {
        this.rollEngine = new RollEngine();
        this.details = new DetailsGenerator();
    }

    private getIndex(roll: number): number {
        return roll === 10 ? 9 : roll - 1;
    }

    private rollDie(skew: SkewType): number {
        if (skew === SkewType.Advantage) {
            return this.rollEngine.rollWithAdvantage(6);
        } else if (skew === SkewType.Disadvantage) {
            return this.rollEngine.rollWithDisadvantage(6);
        }
        return this.rollEngine.rollDie(6);
    }

    public generate(skew: SkewType = SkewType.None): ObjectTreasureResult {
        const die1 = this.rollDie(skew);
        const die2 = this.rollDie(skew);
        const die3 = this.rollDie(skew);
        const die4 = this.rollDie(skew);

        return this.generateFromRolls(die1, die2, die3, die4);
    }

    public generateFromRolls(die1: number, die2: number, die3: number, die4: number): ObjectTreasureResult {
        switch (die1) {
            case 1: return this.createTrinket(die2, die3, die4);
            case 2: return this.createTreasure(die2, die3, die4);
            case 3: return this.createDocument(die2, die3, die4);
            case 4: return this.createAccessory(die2, die3, die4);
            case 5: return this.createWeapon(die2, die3, die4);
            case 6: return this.createArmor(die2, die3, die4);
            default: return this.createTrinket(die2, die3, die4);
        }
    }

    public generateByType(type: number, skew: SkewType = SkewType.None): ObjectTreasureResult {
        const die2 = this.rollDie(skew);
        const die3 = this.rollDie(skew);
        const die4 = this.rollDie(skew);

        switch (type) {
            case 1: return this.createTrinket(die2, die3, die4);
            case 2: return this.createTreasure(die2, die3, die4);
            case 3: return this.createDocument(die2, die3, die4);
            case 4: return this.createAccessory(die2, die3, die4);
            case 5: return this.createWeapon(die2, die3, die4);
            case 6: return this.createArmor(die2, die3, die4);
            default: return this.createTrinket(die2, die3, die4);
        }
    }

    public generateFullItem(skew: SkewType = SkewType.None, includeColor: boolean = false): ItemCreationResult {
        const baseItem = this.generate(skew);
        const property1 = this.details.generateProperty();
        const property2 = this.details.generateProperty();
        let color: string | undefined;

        let text = `Item: ${baseItem.text}\n• ${property1}\n• ${property2}`;

        if (includeColor) {
            color = this.details.generateColor();
            text += `\n• ${color}`;
        }

        return {
            baseItem,
            property1,
            property2,
            color,
            text
        };
    }

    // --- Creation Helpers ---

    private createTrinket(q: number, m: number, t: number): ObjectTreasureResult {
        const quality = trinketQualities[q - 1];
        const material = trinketMaterials[m - 1];
        const itemType = trinketTypes[t - 1];
        return {
            category: 'Trinket',
            quality, material, itemType,
            text: `Trinket: ${quality} ${material} ${itemType}`
        };
    }

    private createTreasure(q: number, c: number, t: number): ObjectTreasureResult {
        const quality = treasureQualities[q - 1];
        const container = treasureContainers[c - 1];
        const contents = treasureContents[t - 1];
        let text = `Treasure: ${quality} ${contents}`;
        if (container !== 'None') {
            text = `Treasure: ${quality} ${container} full of ${contents}`;
        }
        return {
            category: 'Treasure',
            quality, material: container, itemType: contents,
            text
        };
    }

    private createDocument(t: number, c: number, s: number): ObjectTreasureResult {
        const type = documentTypes[t - 1];
        const content = documentContents[c - 1];
        const subject = documentSubjects[s - 1];
        return {
            category: 'Document',
            quality: type, material: content, itemType: subject,
            text: `Document: ${type} with ${content} content about ${subject}`
        };
    }

    private createAccessory(q: number, m: number, t: number): ObjectTreasureResult {
        const quality = accessoryQualities[q - 1];
        const material = accessoryMaterials[m - 1];
        const itemType = accessoryTypes[t - 1];
        return {
            category: 'Accessory',
            quality, material, itemType,
            text: `Accessory: ${quality} ${material} ${itemType}`
        };
    }

    private createWeapon(q: number, m: number, t: number): ObjectTreasureResult {
        const quality = weaponQualities[q - 1];
        const material = weaponMaterials[m - 1];
        const itemType = weaponTypes[t - 1];
        return {
            category: 'Weapon',
            quality, material, itemType,
            text: `Weapon: ${quality} ${material} ${itemType}`
        };
    }

    private createArmor(q: number, m: number, t: number): ObjectTreasureResult {
        const quality = armorQualities[q - 1];
        const material = armorMaterials[m - 1];
        const itemType = armorTypes[t - 1];
        return {
            category: 'Armor',
            quality, material, itemType,
            text: `Armor: ${quality} ${material} ${itemType}`
        };
    }
}
