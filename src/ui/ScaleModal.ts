import { App, Modal, Setting } from 'obsidian';
import { Scale } from '../logic/Scale';

export class ScaleModal extends Modal {
    private generator: Scale;
    private onGenerate: (result: string) => void;
    private baseValue: string = '100';

    constructor(app: App, onGenerate: (result: string) => void) {
        super(app);
        this.generator = new Scale();
        this.onGenerate = onGenerate;
    }

    onOpen() {
        const { contentEl } = this;
        contentEl.empty();
        contentEl.createEl('h2', { text: 'Scale Generator' });

        contentEl.createEl('p', {
            text: 'Roll 2dF + 1d6 to generate percentage modifiers for adjusting values.'
        });

        // Roll Scale
        new Setting(contentEl)
            .setName('Roll Scale')
            .setDesc('Roll for percentage modifier (2dF + 1d6)')
            .addButton(btn => btn
                .setButtonText('Roll Scale')
                .setCta()
                .onClick(() => {
                    const result = this.generator.roll();
                    this.onGenerate(result.text);
                    this.close();
                }));

        // Apply to Value
        new Setting(contentEl)
            .setName('Apply to Value')
            .setDesc('Roll scale and apply to a base value')
            .addText(text => text
                .setPlaceholder('Base value')
                .setValue(this.baseValue)
                .onChange(value => this.baseValue = value))
            .addButton(btn => btn
                .setButtonText('Apply Scale')
                .onClick(() => {
                    const base = parseFloat(this.baseValue);
                    if (isNaN(base)) {
                        this.onGenerate('Error: Invalid base value');
                    } else {
                        const result = this.generator.applyToValue(base);
                        this.onGenerate(result.text);
                    }
                    this.close();
                }));
    }

    onClose() {
        const { contentEl } = this;
        contentEl.empty();
    }
}
