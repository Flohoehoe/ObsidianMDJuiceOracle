import { App, Modal, Setting } from 'obsidian';
import { FateCheck } from '../logic/FateCheck';

export class FateCheckModal extends Modal {
    private generator: FateCheck;
    private onGenerate: (result: string) => void;

    constructor(app: App, onGenerate: (result: string) => void) {
        super(app);
        this.generator = new FateCheck();
        this.onGenerate = onGenerate;
    }

    onOpen() {
        const { contentEl } = this;
        contentEl.empty();
        contentEl.createEl('h2', { text: 'Fate Check' });

        contentEl.createEl('p', { text: 'Ask a Yes/No question and determine the odds.' });

        const buttonContainer = contentEl.createDiv({ cls: 'juice-oracle-button-container' });

        new Setting(buttonContainer)
            .setName('Likely')
            .setDesc('Odds favor Yes')
            .addButton(btn => btn
                .setButtonText('Likely')
                .onClick(() => {
                    this.close();
                    this.onGenerate(this.generator.check('Likely'));
                }));

        new Setting(buttonContainer)
            .setName('Even Odds')
            .setDesc('50/50 Chance')
            .addButton(btn => btn
                .setButtonText('Even Odds')
                .setCta() // Highlight as default/primary
                .onClick(() => {
                    this.close();
                    this.onGenerate(this.generator.check('Even Odds'));
                }));

        new Setting(buttonContainer)
            .setName('Unlikely')
            .setDesc('Odds favor No')
            .addButton(btn => btn
                .setButtonText('Unlikely')
                .onClick(() => {
                    this.close();
                    this.onGenerate(this.generator.check('Unlikely'));
                }));
    }

    onClose() {
        const { contentEl } = this;
        contentEl.empty();
    }
}
