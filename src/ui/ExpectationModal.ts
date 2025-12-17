import { App, Modal, Setting } from 'obsidian';
import { ExpectationCheck } from '../logic/ExpectationCheck';

export class ExpectationModal extends Modal {
    private generator: ExpectationCheck;
    private onGenerate: (result: string) => void;

    constructor(app: App, onGenerate: (result: string) => void) {
        super(app);
        this.generator = new ExpectationCheck();
        this.onGenerate = onGenerate;
    }

    onOpen() {
        const { contentEl } = this;
        contentEl.empty();
        contentEl.createEl('h2', { text: 'Expectation Check' });

        contentEl.createEl('p', { text: 'Test your expectation or NPC behavior.' });

        new Setting(contentEl)
            .setName('Check Expectation')
            .setDesc('Roll 2 Fate Dice')
            .addButton(btn => btn
                .setButtonText('Check')
                .setCta()
                .onClick(() => {
                    this.close();
                    const result = this.generator.check();
                    this.onGenerate(this.generator.formatResult(result));
                }));
    }

    onClose() {
        const { contentEl } = this;
        contentEl.empty();
    }
}
