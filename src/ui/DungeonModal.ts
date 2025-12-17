import { App, Modal, Setting } from 'obsidian';
import { DungeonGenerator, DungeonSkew, DungeonState, DetailedResult, DiceResult } from '../logic/DungeonGenerator';

export class DungeonModal extends Modal {
    private generator: DungeonGenerator;
    private onGenerate: (result: string) => void;
    private state: DungeonState;

    // ... (Constructor and props remain same, but avoiding retyping them for brevity if not strictly needed in this replacement chunk, but assuming this is top file)
    // Wait, replacing handling code.

    constructor(app: App, state: DungeonState, onGenerate: (result: string) => void) {
        super(app);
        this.generator = new DungeonGenerator();
        this.state = state;
        this.onGenerate = onGenerate;
    }

    // Helper to format detailed results
    private formatResult(result: DetailedResult): string {
        const diceInfo = result.dice.map(d => {
            const rollsStr = d.rolls.length > 1 ? `[${d.rolls.join(', ')}]` : d.result;
            return `🎲 ${d.formula}: ${rollsStr} -> ${d.result}`;
        }).join('\n');

        return `${result.output}\n<small>${diceInfo}</small>\n`;
    }

    onOpen() {
        const { contentEl } = this;
        contentEl.empty();
        contentEl.createEl('h2', { text: 'Dungeon Generator' });

        // --- Interactive Status Header ---
        const isPhase1 = this.state.mode === 'one-pass' ? this.state.isEntering : !this.state.twoPassHasFirstDoubles;
        // One Pass: Entering (Phase 1) is Disadvantage. Exploring (Phase 2) is Advantage.
        // Two Pass: Phase 1 is Advantage. Phase 2 is Disadvantage.

        // Let's normalize "Good Phase" (@+) vs "Bad Phase" (@-)
        // One Pass: Entering (@-) -> Exploring (@+)
        // Two Pass: Phase 1 (@+) -> Phase 2 (@-)

        let isAdvantagePhase = false;
        let phaseText = "";

        if (this.state.mode === 'one-pass') {
            if (this.state.isEntering) {
                isAdvantagePhase = false;
                phaseText = "1d10@- Entering (until doubles)";
            } else {
                isAdvantagePhase = true;
                phaseText = "1d10@+ Exploring";
            }
        } else {
            if (!this.state.twoPassHasFirstDoubles) {
                isAdvantagePhase = true;
                phaseText = "1d10@+ Phase 1 (until doubles)";
            } else {
                isAdvantagePhase = false;
                phaseText = "1d10@- Phase 2 (until 2nd doubles)";
            }
        }

        const headerContainer = contentEl.createDiv({
            cls: `juice - oracle - status - header ${isAdvantagePhase ? 'status-positive' : 'status-negative'} `
        });

        // Simple inline styles to match screenshot approximation
        headerContainer.style.display = 'flex';
        headerContainer.style.alignItems = 'center';
        headerContainer.style.padding = '10px';
        headerContainer.style.marginBottom = '10px';
        headerContainer.style.borderRadius = '8px';
        headerContainer.style.backgroundColor = isAdvantagePhase ? 'rgba(76, 175, 80, 0.1)' : 'rgba(255, 87, 34, 0.1)';
        headerContainer.style.border = `1px solid ${isAdvantagePhase ? '#4caf50' : '#ff5722'} `;

        const iconDiv = headerContainer.createDiv();
        iconDiv.style.marginRight = '10px';
        // Rudimentary icon placeholder or use obsidian icon if available
        // Setting icon directly is hard without setIcon, let's use text/emoji for now or just the color
        iconDiv.setText('🧭');

        const textDiv = headerContainer.createDiv();
        textDiv.style.flexGrow = '1';
        textDiv.style.fontWeight = 'bold';
        textDiv.style.color = isAdvantagePhase ? '#4caf50' : '#ff5722';
        textDiv.setText(phaseText);

        // Toggles
        const controlsDiv = headerContainer.createDiv();
        controlsDiv.style.display = 'flex';
        controlsDiv.style.gap = '5px';

        const createToggleBtn = (text: string, active: boolean, onClick: () => void) => {
            const btn = controlsDiv.createEl('button', { text: text });
            btn.style.padding = '2px 6px';
            btn.style.fontSize = '0.8em';
            btn.style.cursor = 'pointer';
            btn.style.backgroundColor = active ? (isAdvantagePhase ? '#4caf50' : '#ff5722') : 'transparent';
            btn.style.color = active ? 'white' : 'var(--text-muted)';
            btn.style.border = `1px solid ${isAdvantagePhase ? '#4caf50' : '#ff5722'} `;
            btn.style.borderRadius = '4px';
            btn.addEventListener('click', onClick);
        };

        // Logic for toggles:
        // One Pass: Disadvantage (@-) is Entering. Advantage (@+) is Exploring.
        // Two Pass: Advantage (@+) is Phase 1. Disadvantage (@-) is Phase 2.

        // Button (@-)
        createToggleBtn('(@-)', !isAdvantagePhase, () => {
            if (this.state.mode === 'one-pass') {
                this.state.isEntering = true;
            } else {
                this.state.twoPassHasFirstDoubles = true;
            }
            this.onOpen();
        });

        // Button (@+)
        createToggleBtn('(@+)', isAdvantagePhase, () => {
            if (this.state.mode === 'one-pass') {
                this.state.isEntering = false;
            } else {
                this.state.twoPassHasFirstDoubles = false;
            }
            this.onOpen();
        });

        // Reset
        const resetBtn = controlsDiv.createEl('div'); // Using div as icon container
        resetBtn.setText('↻');
        resetBtn.style.cursor = 'pointer';
        resetBtn.style.marginLeft = '8px';
        resetBtn.addEventListener('click', () => {
            this.state.isEntering = true;
            this.state.twoPassHasFirstDoubles = false;
            this.onOpen();
        });


        // --- Name Section ---
        contentEl.createEl('h3', { text: 'Name' });
        new Setting(contentEl)
            .setName('Generate Name')
            .addButton(btn => btn
                .setButtonText('Generate Name')
                .onClick(() => {
                    this.close();
                    this.onGenerate(this.formatResult(this.generator.generateName()));
                }));

        // --- Map Generation Section ---
        contentEl.createEl('h3', { text: 'Map Generation' });

        // Mode Toggle
        const modeContainer = contentEl.createDiv({ cls: 'juice-oracle-flex-row' });
        new Setting(modeContainer)
            .setName('Mode')
            .setDesc(this.state.mode === 'two-pass' ? 'Two-Pass: Preview Map' : 'One-Pass: Explore as you go')
            .addToggle(toggle => toggle
                .setValue(this.state.mode === 'two-pass')
                .onChange(async (value) => {
                    this.state.mode = value ? 'two-pass' : 'one-pass';
                    this.onOpen(); // Refresh UI
                }));

        // Mode Explanation
        const modeExplanation = this.state.mode === 'two-pass'
            ? "Two-Pass: Pre-generate map, then explore\n• Start 1d10@+ → 1st doubles → 1d10@-\n• 2nd doubles → STOP (remaining = dead ends)\n• Roll encounters during exploration phase"
            : "One-Pass: Explore as you generate\n• Start 1d10@- → doubles → switch to 1d10@+\n• Roll encounters as you enter each room\n• Mimics 'Skyrim' style: long way in, shortcut out";
        this.createInfoBox(contentEl, modeExplanation);

        const areaContainer = contentEl.createDiv({ cls: 'juice-oracle-button-container' });

        new Setting(areaContainer)
            .setName('Next Area')
            .setDesc(this.state.mode === 'two-pass'
                ? 'Generate Layout Only'
                : 'Area + Passage (if applicable)')
            .addButton(btn => btn
                .setButtonText('Generate Area')
                .onClick(() => {
                    this.close();
                    if (this.state.mode === 'two-pass') {
                        const res = this.generator.generateTwoPassArea(
                            this.state.twoPassHasFirstDoubles,
                            this.state.useD6ForPassage,
                            this.state.passageSkew
                        );

                        // Update state if doubles
                        // NOTE: Logic update: if doubles call changes state, we must update persistence.
                        // But modal closes. Next time user opens, state should be updated.
                        // This assumes the `onGenerate` callback will also handle persisting the state.
                        if (res.isDoubles && !this.state.twoPassHasFirstDoubles) {
                            this.state.twoPassHasFirstDoubles = true;
                        }

                        this.onGenerate(this.formatResult(res));
                    } else {
                        const res = this.generator.generateNextArea(
                            this.state.isEntering,
                            true,
                            this.state.useD6ForPassage,
                            this.state.passageSkew
                        );

                        if (res.metadata?.isDoubles && this.state.isEntering) {
                            this.state.isEntering = false;
                        }

                        this.onGenerate(this.formatResult(res));
                    }
                }));

        new Setting(areaContainer)
            .setName('Full Area')
            .setDesc('Area + Condition')
            .addButton(btn => btn
                .setButtonText('Full Area & Condition')
                .onClick(() => {
                    this.close();
                    if (this.state.mode === 'two-pass') {
                        const res = this.generator.generateTwoPassArea(
                            this.state.twoPassHasFirstDoubles,
                            this.state.useD6ForPassage,
                            this.state.passageSkew
                        );
                        if (res.isDoubles && !this.state.twoPassHasFirstDoubles) {
                            this.state.twoPassHasFirstDoubles = true;
                        }
                        // Combine outputs? 
                        // generateTwoPassArea returns DetailedResult. generateCondition returns DetailedResult.
                        // Need to merge them or just concat text?
                        // formatResult takes ONE DetailedResult.
                        // I should probably manually merge or helper.

                        const condRes = this.generator.generateCondition(!this.state.useD6ForPassage, this.state.passageSkew);

                        // Merging logic
                        const mergedRes: DetailedResult = {
                            output: res.output + '\n' + condRes.output,
                            dice: [...res.dice, ...condRes.dice],
                            metadata: res.metadata // preserve doubles info if needed
                        };

                        this.onGenerate(this.formatResult(mergedRes));
                    } else {
                        this.onGenerate(this.formatResult(this.generator.generateFullArea(
                            this.state.isEntering,
                            !this.state.useD6ForPassage,
                            this.state.passageSkew,
                            true,
                            this.state.useD6ForPassage,
                            this.state.passageSkew
                        )));
                    }
                }));

        // --- Passage & Condition Settings ---
        contentEl.createEl('h4', { text: 'Passage/Condition Settings' });

        this.createInfoBox(contentEl, "d6 = Linear/Unoccupied • d10 = Branching/Occupied\n@- = Smaller/Worse • @+ = Larger/Better");

        const pcSettings = contentEl.createDiv({ cls: 'juice-oracle-settings-row' });

        // Die Size Toggle
        new Setting(pcSettings)
            .setName('Die Size')
            .setDesc(this.state.useD6ForPassage ? 'd6 (Linear/Unoccupied)' : 'd10 (Branching/Occupied)')
            .addToggle(toggle => toggle
                .setValue(this.state.useD6ForPassage)
                .onChange(val => {
                    this.state.useD6ForPassage = val;
                    this.onOpen();
                }));

        // Skew
        new Setting(pcSettings)
            .setName('Skew')
            .setDesc('Advantage (@+) / Disadvantage (@-)')
            .addDropdown(drop => drop
                .addOption(DungeonSkew.None, 'None')
                .addOption(DungeonSkew.Advantage, 'Advantage (@+)')
                .addOption(DungeonSkew.Disadvantage, 'Disadvantage (@-)')
                .setValue(this.state.passageSkew)
                .onChange((val: string) => {
                    this.state.passageSkew = val as DungeonSkew;
                }));

        // Manual Buttons
        const pcManual = contentEl.createDiv({ cls: 'juice-oracle-button-container' });
        new Setting(pcManual)
            .setName('Manual Roll')
            .addButton(btn => btn.setButtonText('Passage').onClick(() => {
                this.close();
                this.onGenerate(this.formatResult(this.generator.generatePassage(this.state.useD6ForPassage, this.state.passageSkew)));
            }))
            .addButton(btn => btn.setButtonText('Condition').onClick(() => {
                this.close();
                this.onGenerate(this.formatResult(this.generator.generateCondition(this.state.useD6ForPassage, this.state.passageSkew)));
            }));


        // --- Encounter Section ---
        contentEl.createEl('h3', { text: 'Encounter' });

        this.createInfoBox(contentEl, "d6 = Lingering 10+ min in unsafe area\nd10 = Entering area first time\n@+ = Better Encounters, @- = Worse");

        // Encounter Settings
        const encSettings = contentEl.createDiv({ cls: 'juice-oracle-settings-row' });

        new Setting(encSettings)
            .setName('Type')
            .setDesc(this.state.isLingering ? 'Lingering (d6)' : 'First Entry (d10)')
            .addToggle(toggle => toggle
                .setValue(this.state.isLingering)
                .onChange(val => {
                    this.state.isLingering = val;
                    this.onOpen();
                }));

        new Setting(encSettings)
            .setName('Skew')
            .addDropdown(drop => drop
                .addOption(DungeonSkew.None, 'None')
                .addOption(DungeonSkew.Advantage, 'Advantage (@+)')
                .addOption(DungeonSkew.Disadvantage, 'Disadvantage (@-)')
                .setValue(this.state.encounterSkew)
                .onChange((val: string) => {
                    this.state.encounterSkew = val as DungeonSkew;
                }));

        const encounterContainer = contentEl.createDiv({ cls: 'juice-oracle-button-container' });

        new Setting(encounterContainer)
            .setName('Generate')
            .addButton(btn => btn
                .setButtonText('Encounter Type')
                .onClick(() => {
                    this.close();
                    this.onGenerate(this.formatResult(this.generator.rollEncounterType(this.state.isLingering, this.state.encounterSkew)));
                }))
            .addButton(btn => btn
                .setButtonText('Full Encounter')
                .onClick(() => {
                    this.close();
                    this.onGenerate(this.formatResult(this.generator.rollFullEncounter(this.state.isLingering, this.state.encounterSkew)));
                }));

        // --- Trap Section ---
        contentEl.createEl('h3', { text: 'Trap' });

        const trapContainer = contentEl.createDiv({ cls: 'juice-oracle-button-container' });

        new Setting(trapContainer)
            .setName('Trap Procedure')
            .setDesc('Searching vs Passive Perception')
            .addButton(btn => btn
                .setButtonText('Searching (10 min)')
                .onClick(() => {
                    this.close();
                    this.onGenerate(this.formatResult(this.generator.rollTrapProcedure(true)));
                }));

        new Setting(trapContainer)
            .setName('Passive')
            .setDesc('Not searching')
            .addButton(btn => btn
                .setButtonText('Passive Perception')
                .onClick(() => {
                    this.close();
                    this.onGenerate(this.formatResult(this.generator.rollTrapProcedure(false)));
                }));

        // Trap Procedure Header
        const trapHeader = contentEl.createDiv({ cls: 'juice-oracle-section-header' });
        trapHeader.style.display = 'flex';
        trapHeader.style.alignItems = 'center';
        trapHeader.style.color = 'var(--text-accent)';
        trapHeader.style.marginTop = '10px';
        trapHeader.style.marginBottom = '5px';
        trapHeader.createEl('div', { text: '⏸', cls: 'icon' }).style.marginRight = '6px'; // Using simplistic icon
        trapHeader.createEl('span', { text: 'Trap Procedure', attr: { style: 'font-weight: bold; font-size: 0.9em;' } });

        this.createInfoBox(contentEl,
            "1. BEFORE encounter: decide to search (10 min) or not\n" +
            "2. If searching: Active Perception @+ vs DC\n" +
            "   • Pass = AVOID (completely bypass)\n" +
            "   • Fail = LOCATE (must disarm/bypass)\n" +
            "3. If NOT searching: Passive Perception vs DC\n" +
            "   • Pass = LOCATE (must disarm/bypass)\n" +
            "   • Fail = TRIGGER (suffer consequences)\n\n" +
            "Note: Lingering >10 min in non-Safety room = roll\n" +
            "another encounter (d6). Only 1 action per room is 'free'."
        );

        contentEl.createEl('hr');

        // Encounter Reference Header
        const refHeader = contentEl.createDiv({ cls: 'juice-oracle-section-header' });
        refHeader.style.display = 'flex';
        refHeader.style.alignItems = 'center';
        refHeader.style.color = 'var(--text-muted)';
        refHeader.style.marginTop = '10px';
        refHeader.style.marginBottom = '5px';
        refHeader.createEl('div', { text: '📖', cls: 'icon' }).style.marginRight = '6px';
        refHeader.createEl('span', { text: 'Encounter Reference', attr: { style: 'font-weight: bold; font-size: 0.9em;' } });

        // Encounter Reference
        this.createInfoBox(contentEl,
            "1: Monster    6: Known\n" +
            "2: Nat Hazard 7: Trap\n" +
            "3: Challenge  8: Feature\n" +
            "4: Immersion  9: Key\n" +
            "5: Safety     0: Treasure",
            true // isReference
        );
    }

    private createInfoBox(container: HTMLElement, text: string, isReference: boolean = false) {
        const box = container.createDiv({ cls: 'juice-oracle-info-box' });
        box.style.padding = '8px';
        box.style.margin = '4px 0';
        box.style.backgroundColor = 'var(--background-secondary)'; // Use theme var
        box.style.borderRadius = '8px';
        box.style.border = '1px solid var(--background-modifier-border)';
        box.style.fontSize = '0.8em';
        box.style.color = 'var(--text-muted)';
        box.style.whiteSpace = 'pre-wrap';
        if (isReference) {
            box.style.fontFamily = 'monospace';
        }

        // Split text for bolding logic if needed, but simple text is fine for now
        // Reference uses specific styling, we'll keep it simple
        box.setText(text);
    }

    onClose() {
        const { contentEl } = this;
        contentEl.empty();
    }
}
