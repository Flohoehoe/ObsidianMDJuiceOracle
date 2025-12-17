import { App, Modal, Setting } from 'obsidian';
import { NameGenerator, NameStyle } from '../logic/NameGenerator';

export class NameGeneratorModal extends Modal {
    private generator: NameGenerator;
    private onGenerate: (result: string) => void;

    constructor(app: App, onGenerate: (result: string) => void) {
        super(app);
        this.generator = new NameGenerator();
        this.onGenerate = onGenerate;
    }

    onOpen() {
        const { contentEl } = this;
        contentEl.empty();
        contentEl.createEl('h2', { text: 'Name Generator' });

        new Setting(contentEl)
            .setName('Simple Method')
            .setDesc('Roll 3d20 on columns 1, 2, 3')
            .addButton(btn => btn
                .setButtonText('Generate Simple')
                .onClick(() => {
                    this.close();
                    this.onGenerate(this.generator.generateSimple());
                }));

        new Setting(contentEl)
            .setName('Pattern Method (Neutral)')
            .setDesc('Roll for a pattern and follow it')
            .addButton(btn => btn
                .setButtonText('Generate Neutral')
                .onClick(() => {
                    this.close();
                    this.onGenerate(this.generator.generatePattern(NameStyle.Neutral));
                }));

        new Setting(contentEl)
            .setName('Pattern Method (Masculine)')
            .setDesc('Roll pattern with disadvantage (@-)')
            .addButton(btn => btn
                .setButtonText('Generate Masculine')
                .onClick(() => {
                    this.close();
                    this.onGenerate(this.generator.generatePattern(NameStyle.Masculine));
                }));

        new Setting(contentEl)
            .setName('Pattern Method (Feminine)')
            .setDesc('Roll pattern with advantage (@+)')
            .addButton(btn => btn
                .setButtonText('Generate Feminine')
                .onClick(() => {
                    this.close();
                    this.onGenerate(this.generator.generatePattern(NameStyle.Feminine));
                }));

        new Setting(contentEl)
            .setName('Column 1 Only')
            .setDesc('Roll 3d20 on column 1 only')
            .addButton(btn => btn
                .setButtonText('Generate Col 1')
                .onClick(() => {
                    this.close();
                    this.onGenerate(this.generator.generateColumn1Only());
                }));
    }

    onClose() {
        const { contentEl } = this;
        contentEl.empty();
    }
}
