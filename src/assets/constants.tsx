export const ALL_SHAPES = [
    ["default", "red", "blue"],
    ["⚪", "🔴", "🔵"],
    ["⬜", "🟥", "🟦"],
];

export enum Shape {
    ANY = 0,
    CIRCLE = 1,
    SQUARE = 2,
}

export enum Color {
    DEFAULT = 0,
    RED = 1,
    BLUE = 2,
}

export class Food {
    shape: Shape;
    color: Color;

    constructor(empty = false, loadFrom: Food | null = null) {
        if (empty) {
            this.shape = Shape.ANY;
            this.color = Color.DEFAULT;
        } else if (loadFrom) {
            this.shape = loadFrom.shape;
            this.color = loadFrom.color;
        } else {
            let rand = Math.floor(Math.random() * 2 + 1);
            this.shape = rand;
            `-`;
            rand = Math.floor(Math.random() * 2 + 1);
            this.color = rand;
        }
    }

    equals(otherFood: Food) {
        for (const property in this) {
            if (this[property] != otherFood[property as keyof Food]) {
                return false;
            }
        }
        return true;
    }
}

// template
