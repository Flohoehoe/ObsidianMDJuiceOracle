import { App, Modal, Setting } from 'obsidian';
import { Quest } from '../logic/Quest';

export class QuestModal extends Modal {
    private generator: Quest;
    private onGenerate: (result: string) => void;

    constructor(app: App, onGenerate: (result: string) => void) {
        super(app);
        this.generator = new Quest();
        this.onGenerate = onGenerate;
    }

    onOpen() {
        const { contentEl } = this;
        contentEl.empty();
        contentEl.createEl('h2', { text: 'Quest Generator' });

        contentEl.createEl('p', {
            text: 'Generate a complete quest with automatic expansion of italicized entries.'
        });

        // Generate Quest
        new Setting(contentEl)
            .setName('Generate Quest')
            .setDesc('Roll for complete quest (objective + description + focus + preposition + location)')
            .addButton(btn => btn
                .setButtonText('Generate Quest')
                .setCta()
                .onClick(() => {
                    const result = this.generator.generate();
                    this.onGenerate(result.text);
                    this.close();
                }));
    }

    onClose() {
        const { contentEl } = this;
        contentEl.empty();
    }
}
