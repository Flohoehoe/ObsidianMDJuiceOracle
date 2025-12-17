export class RollEngine {
    /**
     * Rolls a die with the given number of sides.
     * @param sides Number of sides (default 6)
     * @returns Random integer between 1 and sides (inclusive)
     */
    rollDie(sides: number = 6): number {
        return Math.floor(Math.random() * sides) + 1;
    }

    /**
     * Rolls multiple dice of the same side count.
     * @param count Number of dice to roll
     * @param sides Number of sides per die
     * @returns Array of results
     */
    rollDice(count: number, sides: number = 6): number[] {
        const results: number[] = [];
        for (let i = 0; i < count; i++) {
            results.push(this.rollDie(sides));
        }
        return results;
    }

    /**
     * Rolls a single Fate die.
     * @returns -1, 0, or 1
     */
    rollFateDie(): number {
        return this.rollDie(3) - 2;
    }

    /**
     * Rolls multiple Fate dice.
     * Fate dice have values -1, 0, 1.
     * @param count Number of dice to roll
     * @returns Array of results
     */
    rollFateDice(count: number): number[] {
        const results: number[] = [];
        for (let i = 0; i < count; i++) {
            // Roll 1d3: 1 -> -1, 2 -> 0, 3 -> 1
            const roll = this.rollDie(3);
            results.push(roll - 2);
        }
        return results;
    }

    /**
     * Rolls with advantage (roll 2, keep highest).
     * @param sides Number of sides
     * @returns The higher of the two rolls
     */
    rollWithAdvantage(sides: number = 20): number {
        const roll1 = this.rollDie(sides);
        const roll2 = this.rollDie(sides);
        return Math.max(roll1, roll2);
    }

    /**
     * Rolls with disadvantage (roll 2, keep lowest).
     * @param sides Number of sides
     * @returns The lower of the two rolls
     */
    rollWithDisadvantage(sides: number = 20): number {
        const roll1 = this.rollDie(sides);
        const roll2 = this.rollDie(sides);
        return Math.min(roll1, roll2);
    }

    /**
     * Rolls with advantage and returns detailed results.
     */
    rollWithAdvantageDetailed(sides: number = 20): { chosenSum: number, sum1: number, sum2: number } {
        const roll1 = this.rollDie(sides);
        const roll2 = this.rollDie(sides);
        return {
            chosenSum: Math.max(roll1, roll2),
            sum1: roll1,
            sum2: roll2
        };
    }

    /**
     * Rolls with disadvantage and returns detailed results.
     */
    rollWithDisadvantageDetailed(sides: number = 20): { chosenSum: number, sum1: number, sum2: number } {
        const roll1 = this.rollDie(sides);
        const roll2 = this.rollDie(sides);
        return {
            chosenSum: Math.min(roll1, roll2),
            sum1: roll1,
            sum2: roll2
        };
    }
}
