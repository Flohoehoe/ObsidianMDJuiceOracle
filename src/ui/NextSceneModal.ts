import { App, Modal, Setting } from 'obsidian';
import { NextScene } from '../logic/NextScene';

export class NextSceneModal extends Modal {
    private generator: NextScene;
    private onGenerate: (result: string) => void;

    constructor(app: App, onGenerate: (result: string) => void) {
        super(app);
        this.generator = new NextScene();
        this.onGenerate = onGenerate;
    }

    onOpen() {
        const { contentEl } = this;
        contentEl.empty();
        contentEl.createEl('h2', { text: 'Next Scene Check' });

        new Setting(contentEl)
            .setName('Check Next Scene')
            .setDesc('Rolls 2dF to determine if the scene proceeds normally, is altered, or is interrupted.')
            .addButton(btn => btn
                .setButtonText('Check Scene')
                .setCta()
                .onClick(() => {
                    this.close();
                    const result = this.generator.determineSceneWithFollowUp();
                    this.onGenerate(result.text);
                }));
    }

    onClose() {
        const { contentEl } = this;
        contentEl.empty();
    }
}
