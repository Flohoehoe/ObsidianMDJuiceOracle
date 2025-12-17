import { App, Modal, Setting } from 'obsidian';
import { InterruptPlotPoint } from '../logic/InterruptPlotPoint';

export class InterruptPlotPointModal extends Modal {
    private generator: InterruptPlotPoint;
    private onGenerate: (result: string) => void;

    constructor(app: App, onGenerate: (result: string) => void) {
        super(app);
        this.generator = new InterruptPlotPoint();
        this.onGenerate = onGenerate;
    }

    onOpen() {
        const { contentEl } = this;
        contentEl.empty();
        contentEl.createEl('h2', { text: 'Interrupt / Plot Point' });

        new Setting(contentEl)
            .setName('Generate Interrupt')
            .setDesc('Rolls 2d10 for Category and Event')
            .addButton(btn => btn
                .setButtonText('Generate')
                .onClick(() => {
                    this.close();
                    const result = this.generator.generate();
                    this.onGenerate(result.text);
                }));
    }

    onClose() {
        const { contentEl } = this;
        contentEl.empty();
    }
}
