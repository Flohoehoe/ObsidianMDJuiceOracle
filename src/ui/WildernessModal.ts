import { App, Modal, Setting } from 'obsidian';
import { Wilderness, WildernessState } from '../logic/Wilderness';

export class WildernessModal extends Modal {
    private generator: Wilderness;
    private onGenerate: (result: string) => void;

    private currentState: WildernessState | null = null;
    private hasDangerousTerrain: boolean = false;
    private hasMapOrGuide: boolean = false;

    private stateEl: HTMLElement;

    constructor(app: App, onGenerate: (result: string) => void) {
        super(app);
        this.generator = new Wilderness();
        this.onGenerate = onGenerate;
    }

    onOpen() {
        const { contentEl } = this;
        contentEl.empty();
        contentEl.createEl('h2', { text: 'Wilderness Generator' });

        this.stateEl = contentEl.createDiv({ cls: 'wilderness-state' });
        this.updateStateDisplay();

        // Navigation
        new Setting(contentEl)
            .setName('Navigation')
            .setDesc('Initialize or Move')
            .addButton(btn => btn
                .setButtonText('Initialize Random')
                .onClick(() => {
                    const result = this.generator.initializeRandom();
                    this.currentState = result.newState;
                    this.updateStateDisplay();
                    this.onGenerate(result.text);
                    this.close();
                }))
            .addButton(btn => btn
                .setButtonText('Transition')
                .onClick(() => {
                    const result = this.generator.transition(this.currentState);
                    this.currentState = result.newState;
                    this.updateStateDisplay();
                    this.onGenerate(result.text);
                    this.close();
                }));

        // Encounter
        new Setting(contentEl)
            .setName('Encounter')
            .setDesc('Roll for encounter')
            .addToggle(toggle => toggle
                .setTooltip('Dangerous Terrain')
                .setValue(this.hasDangerousTerrain)
                .onChange(value => this.hasDangerousTerrain = value))
            .addToggle(toggle => toggle
                .setTooltip('Map / Guide')
                .setValue(this.hasMapOrGuide)
                .onChange(value => this.hasMapOrGuide = value))
            .addButton(btn => btn
                .setButtonText('Roll Encounter')
                .setCta()
                .onClick(() => {
                    const result = this.generator.rollEncounter(this.currentState, this.hasDangerousTerrain, this.hasMapOrGuide);
                    if (result.newState) {
                        this.currentState = result.newState;
                        this.updateStateDisplay();
                    }
                    this.onGenerate(result.text);
                    this.close();
                }));

        // Details
        new Setting(contentEl)
            .setName('Details')
            .setDesc('Weather, Monsters, Features')
            .addButton(btn => btn
                .setButtonText('Weather')
                .onClick(() => {
                    if (this.currentState) {
                        const result = this.generator.rollWeather(this.currentState);
                        this.onGenerate(result.text);
                    } else {
                        this.onGenerate('Error: Initialize wilderness first.');
                    }
                    this.close();
                }))
            .addButton(btn => btn
                .setButtonText('Monster Level')
                .onClick(() => {
                    if (this.currentState) {
                        const result = this.generator.rollMonsterLevel(this.currentState);
                        this.onGenerate(result.text);
                    } else {
                        this.onGenerate('Error: Initialize wilderness first.');
                    }
                    this.close();
                }))
            .addButton(btn => btn
                .setButtonText('Feature')
                .onClick(() => {
                    const result = this.generator.rollFeature();
                    this.onGenerate(result.text);
                    this.close();
                }))
            .addButton(btn => btn
                .setButtonText('Hazard')
                .onClick(() => {
                    const result = this.generator.rollNaturalHazard();
                    this.onGenerate(result.text);
                    this.close();
                }));
    }

    private updateStateDisplay() {
        this.stateEl.empty();
        if (this.currentState) {
            const envName = Wilderness.environments[this.currentState.environmentRow - 1];
            const typeData = Wilderness.types[this.currentState.typeRow - 1];
            const lostStatus = this.currentState.isLost ? ' [LOST]' : '';
            this.stateEl.createEl('p', { text: `Current: ${typeData.name} ${envName} (+${typeData.modifier})${lostStatus}` });
        } else {
            this.stateEl.createEl('p', { text: 'Current: Not Initialized' });
        }
    }

    onClose() {
        const { contentEl } = this;
        contentEl.empty();
    }
}
