import { App, Modal, Setting } from 'obsidian';
import { RandomEvent } from '../logic/RandomEvent';

export class RandomTablesModal extends Modal {
    private generator: RandomEvent;
    private onGenerate: (result: string) => void;

    constructor(app: App, onGenerate: (result: string) => void) {
        super(app);
        this.generator = new RandomEvent();
        this.onGenerate = onGenerate;
    }

    onOpen() {
        const { contentEl } = this;
        contentEl.empty();
        contentEl.createEl('h2', { text: 'Random Tables' });

        // Combined Option (Modifier + Idea)
        new Setting(contentEl)
            .setName('Modifier + Idea')
            .setDesc('Replaces generic Random Event table (2d10)')
            .addButton(btn => btn
                .setButtonText('Roll')
                .onClick(() => {
                    this.close();
                    const result = this.generator.generateModifierAndIdea();
                    this.onGenerate(`Random: ${result}`);
                }));

        contentEl.createEl('hr');
        contentEl.createEl('h3', { text: 'Individual Tables (d10)' });

        // Modifier
        new Setting(contentEl)
            .setName('Modifier')
            .setDesc('Change, Continue, Decrease, etc.')
            .addButton(btn => btn
                .setButtonText('Roll Modifier')
                .onClick(() => {
                    this.close();
                    const result = this.generator.rollModifier();
                    this.onGenerate(`Modifier: ${result}`);
                }));

        // Idea
        new Setting(contentEl)
            .setName('Idea')
            .setDesc('Attention, Communication, Danger, etc.')
            .addButton(btn => btn
                .setButtonText('Roll Idea')
                .onClick(() => {
                    this.close();
                    const result = this.generator.rollIdea();
                    this.onGenerate(`Idea: ${result}`);
                }));

        // Event
        new Setting(contentEl)
            .setName('Event')
            .setDesc('Ambush, Anomaly, Blessing, etc.')
            .addButton(btn => btn
                .setButtonText('Roll Event')
                .onClick(() => {
                    this.close();
                    const result = this.generator.rollEvent();
                    this.onGenerate(`Event: ${result}`);
                }));

        // Person
        new Setting(contentEl)
            .setName('Person')
            .setDesc('Criminal, Entertainer, Expert, etc.')
            .addButton(btn => btn
                .setButtonText('Roll Person')
                .onClick(() => {
                    this.close();
                    const result = this.generator.rollPerson();
                    this.onGenerate(`Person: ${result}`);
                }));

        // Object
        new Setting(contentEl)
            .setName('Object')
            .setDesc('Arrow, Candle, Cauldron, etc.')
            .addButton(btn => btn
                .setButtonText('Roll Object')
                .onClick(() => {
                    this.close();
                    const result = this.generator.rollObject();
                    this.onGenerate(`Object: ${result}`);
                }));
    }

    onClose() {
        const { contentEl } = this;
        contentEl.empty();
    }
}
