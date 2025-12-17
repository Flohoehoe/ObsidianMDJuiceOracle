import { App, Modal, Setting } from 'obsidian';
import { Location } from '../logic/Location';

export class LocationModal extends Modal {
    private generator: Location;
    private onGenerate: (result: string) => void;

    constructor(app: App, onGenerate: (result: string) => void) {
        super(app);
        this.generator = new Location();
        this.onGenerate = onGenerate;
    }

    onOpen() {
        const { contentEl } = this;
        contentEl.empty();
        contentEl.createEl('h2', { text: 'Location Generator' });

        new Setting(contentEl)
            .setName('Generate Location')
            .setDesc('Rolls 1d100 for Grid Position')
            .addButton(btn => btn
                .setButtonText('Generate')
                .onClick(() => {
                    this.close();
                    const result = this.generator.roll();
                    const arrow = this.generator.getArrow(result.direction);
                    const finalOutput = `${result.text} ${arrow}`;
                    this.onGenerate(finalOutput);
                }));
    }

    onClose() {
        const { contentEl } = this;
        contentEl.empty();
    }
}
