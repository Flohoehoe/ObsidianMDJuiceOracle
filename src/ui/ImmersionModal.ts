import { App, Modal, Setting } from 'obsidian';
import { Immersion, SkewType } from '../logic/Immersion';

export class ImmersionModal extends Modal {
    private generator: Immersion;
    private onGenerate: (result: string) => void;

    constructor(app: App, onGenerate: (result: string) => void) {
        super(app);
        this.generator = new Immersion();
        this.onGenerate = onGenerate;
    }

    onOpen() {
        const { contentEl } = this;
        contentEl.empty();
        contentEl.createEl('h2', { text: 'Immersion Generator' });

        // Sensory Detail Section
        contentEl.createEl('h3', { text: 'Sensory Detail (3d10)' });
        const sensoryContainer = contentEl.createDiv({ cls: 'juice-oracle-button-container' });

        new Setting(sensoryContainer)
            .setName('Standard')
            .addButton(btn => btn
                .setButtonText('Standard')
                .onClick(() => {
                    this.close();
                    const result = this.generator.generateSensoryDetail(10, SkewType.none);
                    this.onGenerate(`Sensory Detail: ${result.text}`);
                }));

        new Setting(sensoryContainer)
            .setName('Closer')
            .addButton(btn => btn
                .setButtonText('Closer (Advantage)')
                .onClick(() => {
                    this.close();
                    const result = this.generator.generateSensoryDetail(10, SkewType.advantage);
                    this.onGenerate(`Sensory Detail (Closer): ${result.text}`);
                }));

        new Setting(sensoryContainer)
            .setName('Further')
            .addButton(btn => btn
                .setButtonText('Further (Disadvantage)')
                .onClick(() => {
                    this.close();
                    const result = this.generator.generateSensoryDetail(10, SkewType.disadvantage);
                    this.onGenerate(`Sensory Detail (Further): ${result.text}`);
                }));

        // Emotional Atmosphere Section
        contentEl.createEl('h3', { text: 'Emotional Atmosphere (2d10 + 1dF)' });
        const emotionContainer = contentEl.createDiv({ cls: 'juice-oracle-button-container' });

        new Setting(emotionContainer)
            .setName('Standard')
            .addButton(btn => btn
                .setButtonText('Standard')
                .onClick(() => {
                    this.close();
                    const result = this.generator.generateEmotionalAtmosphere(10, SkewType.none);
                    this.onGenerate(`Emotional Atmosphere: ${result.text}`);
                }));

        new Setting(emotionContainer)
            .setName('Positive Skew')
            .addButton(btn => btn
                .setButtonText('Positive (Advantage)')
                .onClick(() => {
                    this.close();
                    const result = this.generator.generateEmotionalAtmosphere(10, SkewType.advantage);
                    this.onGenerate(`Emotional Atmosphere (Positive): ${result.text}`);
                }));

        new Setting(emotionContainer)
            .setName('Negative Skew')
            .addButton(btn => btn
                .setButtonText('Negative (Disadvantage)')
                .onClick(() => {
                    this.close();
                    const result = this.generator.generateEmotionalAtmosphere(10, SkewType.disadvantage);
                    this.onGenerate(`Emotional Atmosphere (Negative): ${result.text}`);
                }));

        // Full Immersion Section
        contentEl.createEl('h3', { text: 'Full Immersion' });
        new Setting(contentEl)
            .setName('Generate Full Immersion')
            .setDesc('Combines Sensory Detail and Emotional Atmosphere')
            .addButton(btn => btn
                .setButtonText('Full Immersion')
                .onClick(() => {
                    this.close();
                    const result = this.generator.generateFullImmersion();
                    this.onGenerate(`Full Immersion: ${result.text}`);
                }));
    }

    onClose() {
        const { contentEl } = this;
        contentEl.empty();
    }
}
