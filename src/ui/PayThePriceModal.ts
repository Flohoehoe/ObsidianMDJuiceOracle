import { App, Modal, Setting } from 'obsidian';
import { PayThePrice } from '../logic/PayThePrice';

export class PayThePriceModal extends Modal {
    private generator: PayThePrice;
    private onGenerate: (result: string) => void;

    private isCriticalFail: boolean = false;

    constructor(app: App, onGenerate: (result: string) => void) {
        super(app);
        this.generator = new PayThePrice();
        this.onGenerate = onGenerate;
    }

    onOpen() {
        const { contentEl } = this;
        contentEl.empty();
        contentEl.createEl('h2', { text: 'Pay the Price' });

        new Setting(contentEl)
            .setName('Major Plot Twist')
            .setDesc('Trigger a Major Plot Twist (Critical Failure)')
            .addToggle(toggle => toggle
                .setValue(this.isCriticalFail)
                .onChange(value => this.isCriticalFail = value));

        new Setting(contentEl)
            .addButton(btn => btn
                .setButtonText('Pay the Price')
                .setCta()
                .onClick(() => {
                    this.close();
                    const result = this.generator.rollWithCriticalCheck(this.isCriticalFail);
                    this.onGenerate(result.text);
                }));
    }

    onClose() {
        const { contentEl } = this;
        contentEl.empty();
    }
}
