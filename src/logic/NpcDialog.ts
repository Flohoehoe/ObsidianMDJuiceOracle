import { RollEngine } from './RollEngine';

export class NpcDialog {
    private rollEngine: RollEngine;
    private currentRow: number = 2;
    private currentCol: number = 2;
    private conversationActive: boolean = false;

    private grid: string[][] = [
        ['Fact', 'Denial', 'Query', 'Denial', 'Action'],
        ['Want', 'Query', 'Need', 'Query', 'Fact'],
        ['Action', 'Need', 'Fact', 'Action', 'Denial'],
        ['Need', 'Query', 'Denial', 'Query', 'Want'],
        ['Query', 'Support', 'Query', 'Support', 'Need'],
    ];

    private fragmentDescriptions: Record<string, string> = {
        'Fact': 'NPC states a fact or observation',
        'Query': 'NPC asks a question',
        'Need': 'NPC expresses a need or requirement',
        'Want': 'NPC expresses a desire or wish',
        'Action': 'NPC describes or suggests an action',
        'Denial': 'NPC denies, refuses, or disagrees',
        'Support': 'NPC offers support or agreement',
    };

    constructor() {
        this.rollEngine = new RollEngine();
    }

    public reset(): string {
        this.currentRow = 2;
        this.currentCol = 2;
        this.conversationActive = false;
        return "Conversation reset to start (Fact).";
    }

    public setPosition(row: number, col: number): string {
        if (row >= 0 && row < 5 && col >= 0 && col < 5) {
            this.currentRow = row;
            this.currentCol = col;
            this.conversationActive = true;
            const fragment = this.grid[row][col];
            return `Conversation started at **${fragment}** (${row <= 1 ? 'Past' : 'Present'}).`;
        }
        return "Invalid position.";
    }

    public getGrid(): string[][] {
        return this.grid;
    }

    public getCurrentPosition(): { row: number, col: number } {
        return { row: this.currentRow, col: this.currentCol };
    }

    public generate(): string {
        if (!this.conversationActive) {
            this.conversationActive = true;
            this.currentRow = 2;
            this.currentCol = 2;
        }

        const directionRoll = this.rollEngine.rollDie(10);
        const subjectRoll = this.rollEngine.rollDie(10);
        const isDoubles = directionRoll === subjectRoll;

        const direction = this.getDirection(directionRoll);
        const tone = this.getTone(directionRoll);
        const subject = this.getSubject(subjectRoll);

        const oldFragment = this.grid[this.currentRow][this.currentCol];

        if (!isDoubles) {
            this.move(direction);
        } else {
            this.conversationActive = false;
        }

        const newFragment = this.grid[this.currentRow][this.currentCol];
        const isPast = this.currentRow <= 1;
        const tense = isPast ? 'Past' : 'Present';
        const description = this.fragmentDescriptions[newFragment];

        let result = `(${tone} / ${subject}) `;

        if (isDoubles) {
            result += `**DOUBLES! Conversation Ends.**`;
        } else {
            result += `${oldFragment} -> **${newFragment}** (${tense})`;
            result += `\n*${description}*`;
        }

        return result;
    }

    private getDirection(roll: number): string {
        const r = roll === 10 ? 0 : roll;
        if (r >= 1 && r <= 2) return 'up';
        if (r >= 3 && r <= 5) return 'left';
        if (r >= 6 && r <= 8) return 'right';
        return 'down';
    }

    private getTone(roll: number): string {
        const r = roll === 10 ? 0 : roll;
        if (r >= 1 && r <= 2) return 'Neutral';
        if (r >= 3 && r <= 5) return 'Defensive';
        if (r >= 6 && r <= 8) return 'Aggressive';
        return 'Helpful';
    }

    private getSubject(roll: number): string {
        const r = roll === 10 ? 0 : roll;
        if (r >= 1 && r <= 2) return 'Them';
        if (r >= 3 && r <= 5) return 'Me';
        if (r >= 6 && r <= 8) return 'You';
        return 'Us';
    }

    private move(direction: string) {
        switch (direction) {
            case 'up':
                this.currentRow = (this.currentRow - 1 + 5) % 5;
                break;
            case 'down':
                this.currentRow = (this.currentRow + 1) % 5;
                break;
            case 'left':
                this.currentCol = (this.currentCol - 1 + 5) % 5;
                break;
            case 'right':
                this.currentCol = (this.currentCol + 1) % 5;
                break;
        }
    }
}
