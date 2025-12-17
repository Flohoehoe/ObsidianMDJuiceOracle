import { App, Modal, Setting } from 'obsidian';
import { DetailsGenerator, SkewType } from '../logic/DetailsGenerator';

export class DetailsModal extends Modal {
    private generator: DetailsGenerator;
    private onGenerate: (result: string) => void;

    constructor(app: App, onGenerate: (result: string) => void) {
        super(app);
        this.generator = new DetailsGenerator();
        this.onGenerate = onGenerate;
    }

    onOpen() {
        const { contentEl } = this;
        contentEl.empty();
        contentEl.createEl('h2', { text: 'Details Generator' });

        // --- Detail Section ---
        contentEl.createEl('h3', { text: 'Detail' });

        const detailContainer = contentEl.createDiv({ cls: 'juice-oracle-button-container' });

        new Setting(detailContainer)
            .setName('Detail')
            .setDesc('Roll for a detail modifier (auto-follows History/Property)')
            .addButton(btn => btn
                .setButtonText('Normal')
                .onClick(() => {
                    this.close();
                    this.onGenerate(this.generator.generateDetailWithFollowUp(SkewType.None));
                }));

        new Setting(detailContainer)
            .setName('Advantage')
            .setDesc('More positive outcomes')
            .addButton(btn => btn
                .setButtonText('Advantage')
                .onClick(() => {
                    this.close();
                    this.onGenerate(this.generator.generateDetailWithFollowUp(SkewType.Advantage));
                }));

        new Setting(detailContainer)
            .setName('Disadvantage')
            .setDesc('More negative outcomes')
            .addButton(btn => btn
                .setButtonText('Disadvantage')
                .onClick(() => {
                    this.close();
                    this.onGenerate(this.generator.generateDetailWithFollowUp(SkewType.Disadvantage));
                }));

        // --- Properties Section ---
        contentEl.createEl('h3', { text: 'Properties' });

        new Setting(contentEl)
            .setName('Color')
            .addButton(btn => btn
                .setButtonText('Generate Color')
                .onClick(() => {
                    this.close();
                    this.onGenerate(this.generator.generateColor());
                }));

        new Setting(contentEl)
            .setName('Property')
            .setDesc('Single property with intensity')
            .addButton(btn => btn
                .setButtonText('Generate Property')
                .onClick(() => {
                    this.close();
                    this.onGenerate(this.generator.generateProperty());
                }));

        new Setting(contentEl)
            .setName('Two Properties')
            .setDesc('Two properties with intensity')
            .addButton(btn => btn
                .setButtonText('Generate 2 Props')
                .onClick(() => {
                    this.close();
                    this.onGenerate(this.generator.generateTwoProperties());
                }));

        // --- History Section ---
        contentEl.createEl('h3', { text: 'History' });

        const historyContainer = contentEl.createDiv({ cls: 'juice-oracle-button-container' });

        new Setting(historyContainer)
            .setName('History')
            .setDesc('Roll for history context')
            .addButton(btn => btn
                .setButtonText('Normal')
                .onClick(() => {
                    this.close();
                    this.onGenerate(this.generator.generateHistory(SkewType.None));
                }));

        new Setting(historyContainer)
            .setName('Advantage')
            .setDesc('Closer to present')
            .addButton(btn => btn
                .setButtonText('Advantage')
                .onClick(() => {
                    this.close();
                    this.onGenerate(this.generator.generateHistory(SkewType.Advantage));
                }));

        new Setting(historyContainer)
            .setName('Disadvantage')
            .setDesc('Further into past')
            .addButton(btn => btn
                .setButtonText('Disadvantage')
                .onClick(() => {
                    this.close();
                    this.onGenerate(this.generator.generateHistory(SkewType.Disadvantage));
                }));
    }

    onClose() {
        const { contentEl } = this;
        contentEl.empty();
    }
}
