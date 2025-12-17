import { App, Modal, Setting } from 'obsidian';
import { Settlement, SettlementType } from '../logic/Settlement';

export class SettlementModal extends Modal {
    private generator: Settlement;
    private onGenerate: (result: string) => void;

    constructor(app: App, onGenerate: (result: string) => void) {
        super(app);
        this.generator = new Settlement();
        this.onGenerate = onGenerate;
    }

    onOpen() {
        const { contentEl } = this;
        contentEl.empty();
        contentEl.createEl('h2', { text: 'Settlement Generator' });

        // Name Generation
        new Setting(contentEl)
            .setName('Settlement Name')
            .setDesc('Generate a settlement name')
            .addButton(btn => btn
                .setButtonText('Generate Name')
                .setCta()
                .onClick(() => {
                    const result = this.generator.generateName();
                    this.onGenerate(result.text);
                    this.close();
                }));

        // Single Establishment
        new Setting(contentEl)
            .setName('Establishment')
            .setDesc('Roll for a single establishment')
            .addToggle(toggle => {
                toggle.setTooltip('Village (d6) / City (d10)');
                toggle.onChange(value => {
                    const isVillage = !value; // false = village, true = city
                    const result = this.generator.rollEstablishment(isVillage);
                    this.onGenerate(result.text);
                });
            })
            .addButton(btn => btn
                .setButtonText('Village (d6)')
                .onClick(() => {
                    const result = this.generator.rollEstablishment(true);
                    this.onGenerate(result.text);
                    this.close();
                }))
            .addButton(btn => btn
                .setButtonText('City (d10)')
                .onClick(() => {
                    const result = this.generator.rollEstablishment(false);
                    this.onGenerate(result.text);
                    this.close();
                }));

        // Artisan
        new Setting(contentEl)
            .setName('Artisan')
            .setDesc('Roll for an artisan type')
            .addButton(btn => btn
                .setButtonText('Roll Artisan')
                .onClick(() => {
                    const result = this.generator.rollArtisan();
                    this.onGenerate(result.text);
                    this.close();
                }));

        // News
        new Setting(contentEl)
            .setName('News')
            .setDesc('Roll for settlement news/events')
            .addButton(btn => btn
                .setButtonText('Roll News')
                .onClick(() => {
                    const result = this.generator.rollNews();
                    this.onGenerate(result.text);
                    this.close();
                }));

        // Establishment Name
        new Setting(contentEl)
            .setName('Establishment Name')
            .setDesc('Generate Color + Object name')
            .addButton(btn => btn
                .setButtonText('Generate Name')
                .onClick(() => {
                    const result = this.generator.generateEstablishmentName();
                    this.onGenerate(result.text);
                    this.close();
                }));

        // Properties
        new Setting(contentEl)
            .setName('Properties')
            .setDesc('Roll two settlement properties')
            .addButton(btn => btn
                .setButtonText('Roll Properties')
                .onClick(() => {
                    const result = this.generator.generateProperties();
                    this.onGenerate(result.text);
                    this.close();
                }));

        // Simple NPC
        new Setting(contentEl)
            .setName('NPC')
            .setDesc('Generate simple NPC for establishment')
            .addButton(btn => btn
                .setButtonText('Generate NPC')
                .onClick(() => {
                    const result = this.generator.generateSimpleNpc();
                    this.onGenerate(result.text);
                    this.close();
                }));

        // Complete Village
        new Setting(contentEl)
            .setName('Complete Village')
            .setDesc('Generate full village with establishments')
            .addButton(btn => btn
                .setButtonText('Generate Village')
                .setCta()
                .onClick(() => {
                    const result = this.generator.generateVillage();
                    this.onGenerate(result.text);
                    this.close();
                }));

        // Complete City
        new Setting(contentEl)
            .setName('Complete City')
            .setDesc('Generate full city with establishments')
            .addButton(btn => btn
                .setButtonText('Generate City')
                .setCta()
                .onClick(() => {
                    const result = this.generator.generateCity();
                    this.onGenerate(result.text);
                    this.close();
                }));
    }

    onClose() {
        const { contentEl } = this;
        contentEl.empty();
    }
}
