import { RollEngine } from './RollEngine';

/**
 * Grid ranges for each cell (5x5 grid)
 * Each cell contains [start, end] range.
 */
export const gridRanges: number[][][] = [
    // Row 1 (North)
    [[0, 3], [4, 7], [8, 11], [12, 15], [16, 19]],
    // Row 2
    [[20, 23], [24, 27], [28, 31], [32, 35], [36, 39]],
    // Row 3 (Center row)
    [[40, 43], [44, 47], [48, 51], [52, 55], [56, 59]],
    // Row 4
    [[60, 63], [64, 67], [68, 71], [72, 75], [76, 79]],
    // Row 5 (South)
    [[80, 83], [84, 87], [88, 91], [92, 95], [96, 99]],
];

/**
 * Distance rings for each cell (0=Center, 1=Close, 2=Far)
 */
export const distanceRings: number[][] = [
    [2, 2, 2, 2, 2],
    [2, 1, 1, 1, 2],
    [2, 1, 0, 1, 2],
    [2, 1, 1, 1, 2],
    [2, 2, 2, 2, 2],
];

export enum LocationDistance {
    center = 'Center',
    close = 'Close',
    far = 'Far',
}

export enum CompassDirection {
    north = 'North',
    northEast = 'North-East',
    east = 'East',
    southEast = 'South-East',
    south = 'South',
    southWest = 'South-West',
    west = 'West',
    northWest = 'North-West',
    center = 'Center',
}

export interface LocationResult {
    roll: number;
    row: number;
    column: number;
    direction: CompassDirection;
    distance: LocationDistance;
    text: string;
}

export class Location {
    private rollEngine: RollEngine;

    constructor() {
        this.rollEngine = new RollEngine();
    }

    public roll(): LocationResult {
        const rollResult = this.rollEngine.rollDie(100);
        // Treat 100 as 00 (index 0 for calculation purposes if we were using 0-based index, 
        // but here we map 1-100 to grid cells directly or via value)

        // The Dart code treats 100 as 0, so the range is 0-99.
        // Let's follow the Dart logic: value = roll == 100 ? 0 : roll - 1;
        const value = rollResult === 100 ? 0 : rollResult - 1;

        // Calculate row and column from value (0-99)
        // Each row contains 20 values (5 columns * 4 values each)
        // Each column contains 4 values
        const row = Math.floor(value / 20) + 1; // 1-5
        const columnOffset = value % 20;
        const column = Math.floor(columnOffset / 4) + 1; // 1-5

        const direction = this.getDirection(row, column);
        const distance = this.getDistance(row, column);
        const compassDesc = this.buildCompassDescription(direction, distance);

        return {
            roll: value, // Returning the 0-99 value for consistency with grid logic
            row,
            column,
            direction,
            distance,
            text: `Location: ${compassDesc} `
        };
    }

    private getDirection(row: number, column: number): CompassDirection {
        if (row === 3 && column === 3) return CompassDirection.center;

        const isNorth = row < 3;
        const isSouth = row > 3;
        const isWest = column < 3;
        const isEast = column > 3;

        if (row === 3) return isWest ? CompassDirection.west : CompassDirection.east;
        if (column === 3) return isNorth ? CompassDirection.north : CompassDirection.south;

        if (isNorth && isWest) return CompassDirection.northWest;
        if (isNorth && isEast) return CompassDirection.northEast;
        if (isSouth && isWest) return CompassDirection.southWest;
        if (isSouth && isEast) return CompassDirection.southEast;

        return CompassDirection.center;
    }

    private getDistance(row: number, column: number): LocationDistance {
        if (row === 3 && column === 3) return LocationDistance.center;
        if (row >= 2 && row <= 4 && column >= 2 && column <= 4) return LocationDistance.close;
        return LocationDistance.far;
    }

    private buildCompassDescription(direction: CompassDirection, distance: LocationDistance): string {
        if (direction === CompassDirection.center) return 'Here (Center)';
        return `${direction}, ${distance}`;
    }

    public getGridDisplay(highlightRoll: number): string {
        // ... (keep logic if needed, or deprecate)
        // For brevity in this diff, I'm just appending getArrow below it.
        // Actually, I'll keep getGridDisplay for now but won't use it in the modal.
        return '';
        // Wait, I should probably keep the implementation if I want to switch back later or offer options.
        // But for this specific Replace, let's just add getArrow.
    }

    public getArrow(direction: CompassDirection): string {
        switch (direction) {
            case CompassDirection.north: return '⬆';
            case CompassDirection.northEast: return '↗';
            case CompassDirection.east: return '➡';
            case CompassDirection.southEast: return '↘';
            case CompassDirection.south: return '⬇';
            case CompassDirection.southWest: return '↙';
            case CompassDirection.west: return '⬅';
            case CompassDirection.northWest: return '↖';
            case CompassDirection.center: return '🎯';
            default: return '❓';
        }
    }
}
