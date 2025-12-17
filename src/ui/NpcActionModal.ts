import { App, Modal, Setting } from 'obsidian';
import { NpcAction, NpcDisposition, NpcContext, NpcFocus, NpcObjective, NeedSkew } from '../logic/NpcAction';

export class NpcActionModal extends Modal {
    private generator: NpcAction;
    private onGenerate: (result: string) => void;

    // Action State
    private disposition: NpcDisposition = NpcDisposition.active;
    private context: NpcContext = NpcContext.active;

    // Combat State
    private focus: NpcFocus = NpcFocus.active;
    private objective: NpcObjective = NpcObjective.offensive;

    // Profile State
    private needSkew: NeedSkew = NeedSkew.none;

    constructor(app: App, onGenerate: (result: string) => void) {
        super(app);
        this.generator = new NpcAction();
        this.onGenerate = onGenerate;
    }

    onOpen() {
        const { contentEl } = this;
        contentEl.empty();
        contentEl.createEl('h2', { text: 'NPC Action Generator' });

        // --- Action Section ---
        contentEl.createEl('h3', { text: 'NPC Action' });

        new Setting(contentEl)
            .setName('Disposition')
            .setDesc('Active (d10) or Passive (d6)')
            .addDropdown(dropdown => dropdown
                .addOption(NpcDisposition.active, 'Active')
                .addOption(NpcDisposition.passive, 'Passive')
                .setValue(this.disposition)
                .onChange(value => this.disposition = value as NpcDisposition));

        new Setting(contentEl)
            .setName('Context')
            .setDesc('Active (Advantage) or Passive (Disadvantage)')
            .addDropdown(dropdown => dropdown
                .addOption(NpcContext.active, 'Active')
                .addOption(NpcContext.passive, 'Passive')
                .setValue(this.context)
                .onChange(value => this.context = value as NpcContext));

        new Setting(contentEl)
            .addButton(btn => btn
                .setButtonText('Roll Action')
                .setCta()
                .onClick(() => {
                    this.close();
                    const result = this.generator.rollAction(this.disposition, this.context);
                    this.onGenerate(result.text);
                }));

        // --- Combat Section ---
        contentEl.createEl('h3', { text: 'NPC Combat' });

        new Setting(contentEl)
            .setName('Focus')
            .setDesc('Active (d10) or Passive (d6)')
            .addDropdown(dropdown => dropdown
                .addOption(NpcFocus.active, 'Active')
                .addOption(NpcFocus.passive, 'Passive')
                .setValue(this.focus)
                .onChange(value => this.focus = value as NpcFocus));

        new Setting(contentEl)
            .setName('Objective')
            .setDesc('Offensive (Advantage) or Defensive (Disadvantage)')
            .addDropdown(dropdown => dropdown
                .addOption(NpcObjective.offensive, 'Offensive')
                .addOption(NpcObjective.defensive, 'Defensive')
                .setValue(this.objective)
                .onChange(value => this.objective = value as NpcObjective));

        new Setting(contentEl)
            .addButton(btn => btn
                .setButtonText('Roll Combat Action')
                .onClick(() => {
                    this.close();
                    const result = this.generator.rollCombatAction(this.focus, this.objective);
                    this.onGenerate(result.text);
                }));

        // --- Profile Section ---
        contentEl.createEl('h3', { text: 'NPC Profile' });

        new Setting(contentEl)
            .setName('Need Skew')
            .setDesc('Adjust for Primitive or Complex needs')
            .addDropdown(dropdown => dropdown
                .addOption(NeedSkew.none, 'None')
                .addOption(NeedSkew.primitive, 'Primitive (Disadvantage)')
                .addOption(NeedSkew.complex, 'Complex (Advantage)')
                .setValue(this.needSkew)
                .onChange(value => this.needSkew = value as NeedSkew));

        new Setting(contentEl)
            .addButton(btn => btn
                .setButtonText('Generate Simple Profile')
                .onClick(() => {
                    this.close();
                    const result = this.generator.generateSimpleProfile(this.needSkew);
                    this.onGenerate(result.text);
                }));
    }

    onClose() {
        const { contentEl } = this;
        contentEl.empty();
    }
}
