import { App, Modal, Setting } from 'obsidian';
import { ExtendedNpcConversation, SkewType } from '../logic/ExtendedNpcConversation';

export class ExtendedNpcConversationModal extends Modal {
    private generator: ExtendedNpcConversation;
    private onGenerate: (result: string) => void;

    constructor(app: App, onGenerate: (result: string) => void) {
        super(app);
        this.generator = new ExtendedNpcConversation();
        this.onGenerate = onGenerate;
    }

    onOpen() {
        const { contentEl } = this;
        contentEl.empty();
        contentEl.createEl('h2', { text: 'Extended NPC Conversation' });

        // Information Section
        contentEl.createEl('h3', { text: 'Information' });
        new Setting(contentEl)
            .setName('Generate Information')
            .setDesc('Rolls Type + Topic (2d100)')
            .addButton(btn => btn
                .setButtonText('Generate Info')
                .onClick(() => {
                    this.close();
                    const result = this.generator.rollInformation();
                    this.onGenerate(`NPC Information: ${result.text}`);
                }));

        // Companion Response Section
        contentEl.createEl('h3', { text: 'Companion Response' });
        const responseContainer = contentEl.createDiv({ cls: 'juice-oracle-button-container' });

        new Setting(responseContainer)
            .setName('Standard')
            .addButton(btn => btn
                .setButtonText('Standard (1d100)')
                .onClick(() => {
                    this.close();
                    const result = this.generator.rollCompanionResponse(SkewType.none);
                    this.onGenerate(`Companion Response: ${result.response} (${result.favorLevel})`);
                }));

        new Setting(responseContainer)
            .setName('In Favor')
            .addButton(btn => btn
                .setButtonText('Advantage')
                .onClick(() => {
                    this.close();
                    const result = this.generator.rollCompanionResponse(SkewType.advantage);
                    this.onGenerate(`Companion Response (Advantage): ${result.response} (${result.favorLevel})`);
                }));

        new Setting(responseContainer)
            .setName('Opposed')
            .addButton(btn => btn
                .setButtonText('Disadvantage')
                .onClick(() => {
                    this.close();
                    const result = this.generator.rollCompanionResponse(SkewType.disadvantage);
                    this.onGenerate(`Companion Response (Disadvantage): ${result.response} (${result.favorLevel})`);
                }));

        // Dialog Topic Section
        contentEl.createEl('h3', { text: 'Dialog Topic' });
        new Setting(contentEl)
            .setName('Generate Topic')
            .setDesc('Rolls Dialog Topic (1d100)')
            .addButton(btn => btn
                .setButtonText('Generate Topic')
                .onClick(() => {
                    this.close();
                    const result = this.generator.rollDialogTopic();
                    this.onGenerate(`Dialog Topic: ${result.topic}`);
                }));
    }

    onClose() {
        const { contentEl } = this;
        contentEl.empty();
    }
}
