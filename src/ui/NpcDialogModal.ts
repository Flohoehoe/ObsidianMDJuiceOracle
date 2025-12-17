import { App, Modal, Notice } from 'obsidian';
import { NpcDialog } from '../logic/NpcDialog';

export class NpcDialogModal extends Modal {
    private npcDialog: NpcDialog;
    private onSelect: (result: string) => void;

    constructor(app: App, npcDialog: NpcDialog, onSelect: (result: string) => void) {
        super(app);
        this.npcDialog = npcDialog;
        this.onSelect = onSelect;
    }

    onOpen() {
        const { contentEl } = this;
        contentEl.empty();
        contentEl.createEl('h2', { text: 'Select Starting Position' });

        const gridContainer = contentEl.createDiv({ cls: 'juice-oracle-grid-container' });
        const grid = this.npcDialog.getGrid();
        const currentPos = this.npcDialog.getCurrentPosition();

        for (let r = 0; r < 5; r++) {
            for (let c = 0; c < 5; c++) {
                const fragment = grid[r][c];
                const isPast = r <= 1;
                const isCurrent = r === currentPos.row && c === currentPos.col;

                const item = gridContainer.createDiv({
                    cls: `juice-oracle-grid-item ${isPast ? 'past-tense' : ''} ${isCurrent ? 'current-pos' : ''}`,
                    text: fragment
                });

                item.addEventListener('click', () => {
                    const result = this.npcDialog.setPosition(r, c);
                    this.onSelect(result);
                    this.close();
                });
            }
        }
    }

    onClose() {
        const { contentEl } = this;
        contentEl.empty();
    }
}
