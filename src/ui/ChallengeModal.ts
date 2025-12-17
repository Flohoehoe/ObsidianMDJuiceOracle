import { App, Modal, Setting } from 'obsidian';
import { ChallengeGenerator, DcSkew } from '../logic/ChallengeGenerator';

export class ChallengeModal extends Modal {
    private generator: ChallengeGenerator;
    private onGenerate: (result: string) => void;

    constructor(app: App, onGenerate: (result: string) => void) {
        super(app);
        this.generator = new ChallengeGenerator();
        this.onGenerate = onGenerate;
    }

    onOpen() {
        const { contentEl } = this;
        contentEl.empty();
        contentEl.createEl('h2', { text: 'Challenge Generator' });

        // --- Full Challenge Section ---
        contentEl.createEl('h3', { text: 'Full Challenge' });

        const fullChallengeContainer = contentEl.createDiv({ cls: 'juice-oracle-button-container' });

        new Setting(fullChallengeContainer)
            .setName('Full Challenge')
            .setDesc('Physical + Mental skills with independent DCs')
            .addButton(btn => btn
                .setButtonText('Normal')
                .onClick(() => {
                    this.close();
                    this.onGenerate(this.generator.generateFullChallenge(DcSkew.None));
                }));

        new Setting(fullChallengeContainer)
            .setName('Easy Mode')
            .setDesc('Advantage on DC rolls')
            .addButton(btn => btn
                .setButtonText('Easy')
                .onClick(() => {
                    this.close();
                    this.onGenerate(this.generator.generateFullChallenge(DcSkew.Advantage));
                }));

        new Setting(fullChallengeContainer)
            .setName('Hard Mode')
            .setDesc('Disadvantage on DC rolls')
            .addButton(btn => btn
                .setButtonText('Hard')
                .onClick(() => {
                    this.close();
                    this.onGenerate(this.generator.generateFullChallenge(DcSkew.Disadvantage));
                }));

        // --- Single Challenge Section ---
        contentEl.createEl('h3', { text: 'Single Challenge' });

        new Setting(contentEl)
            .setName('Physical Only')
            .addButton(btn => btn
                .setButtonText('Generate Physical')
                .onClick(() => {
                    this.close();
                    this.onGenerate(this.generator.generatePhysicalChallengeOnly());
                }));

        new Setting(contentEl)
            .setName('Mental Only')
            .addButton(btn => btn
                .setButtonText('Generate Mental')
                .onClick(() => {
                    this.close();
                    this.onGenerate(this.generator.generateMentalChallengeOnly());
                }));

        // --- DC Section ---
        contentEl.createEl('h3', { text: 'Difficulty Class (DC)' });

        new Setting(contentEl)
            .setName('Quick DC')
            .setDesc('2d6 + 6')
            .addButton(btn => btn
                .setButtonText('Generate Quick DC')
                .onClick(() => {
                    this.close();
                    this.onGenerate(this.generator.generateQuickDc());
                }));

        new Setting(contentEl)
            .setName('Balanced DC')
            .setDesc('1d100 bell curve')
            .addButton(btn => btn
                .setButtonText('Generate Balanced DC')
                .onClick(() => {
                    this.close();
                    this.onGenerate(this.generator.generateBalancedDc());
                }));

        new Setting(contentEl)
            .setName('Random DC (1d10)')
            .addButton(btn => btn
                .setButtonText('Normal')
                .onClick(() => {
                    this.close();
                    this.onGenerate(this.generator.generateDc(DcSkew.None));
                }))
            .addButton(btn => btn
                .setButtonText('Easy')
                .onClick(() => {
                    this.close();
                    this.onGenerate(this.generator.generateDc(DcSkew.Advantage));
                }))
            .addButton(btn => btn
                .setButtonText('Hard')
                .onClick(() => {
                    this.close();
                    this.onGenerate(this.generator.generateDc(DcSkew.Disadvantage));
                }));

        // --- Other Section ---
        contentEl.createEl('h3', { text: 'Other' });

        new Setting(contentEl)
            .setName('Percentage Chance')
            .setDesc('Determine likelihood (d10 -> %)')
            .addButton(btn => btn
                .setButtonText('Generate %')
                .onClick(() => {
                    this.close();
                    this.onGenerate(this.generator.generatePercentageChance());
                }));
    }

    onClose() {
        const { contentEl } = this;
        contentEl.empty();
    }
}
