import { App, Modal, Setting } from 'obsidian';
import { MonsterEncounter } from '../logic/MonsterEncounter';
import { environmentNames } from '../data/MonsterEncounterData';

export class MonsterEncounterModal extends Modal {
    private generator: MonsterEncounter;
    private onGenerate: (result: string) => void;
    private selectedEnvironment: string = 'Arctic';
    private selectedEnvironmentIndex: number = 1;

    constructor(app: App, onGenerate: (result: string) => void) {
        super(app);
        this.generator = new MonsterEncounter();
        this.onGenerate = onGenerate;
    }

    onOpen() {
        const { contentEl } = this;
        contentEl.empty();
        contentEl.createEl('h2', { text: 'Monster Encounter Generator' });

        // Environment Dropdown
        new Setting(contentEl)
            .setName('Environment')
            .setDesc('Select the terrain type')
            .addDropdown(dropdown => {
                environmentNames.forEach((name, index) => {
                    dropdown.addOption(name, name);
                });
                dropdown.setValue(this.selectedEnvironment);
                dropdown.onChange(async (value) => {
                    this.selectedEnvironment = value;
                    this.selectedEnvironmentIndex = environmentNames.indexOf(value) + 1;
                });
            });

        // Generate Encounter Button
        new Setting(contentEl)
            .setName('Generate Encounter')
            .setDesc('Rolls for monsters based on environment and difficulty')
            .addButton(btn => btn
                .setButtonText('Generate Encounter')
                .setCta()
                .onClick(() => {
                    this.close();
                    const result = this.generator.generateFullEncounter(this.selectedEnvironmentIndex);
                    this.onGenerate(result.text);
                }));

        // Generate Tracks Button
        new Setting(contentEl)
            .setName('Generate Tracks')
            .setDesc('Rolls for monster tracks (1d6-1@)')
            .addButton(btn => btn
                .setButtonText('Generate Tracks')
                .onClick(() => {
                    this.close();
                    const result = this.generator.rollTracks();
                    this.onGenerate(result.text);
                }));
    }

    onClose() {
        const { contentEl } = this;
        contentEl.empty();
    }
}
