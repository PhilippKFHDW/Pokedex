interface Pokémon {
    id: number;
    name: string;
    height: number;
    order: number;
    abilities: Ability[];
    moves: Move[];
    types: Type[];
    description: string;
    flavorText: string;
    spriteUrl: string;
}

interface Ability {
    id: number;
    name: string;
    effect: string;
    flavorText: string;
}

interface Move {
    id: number;
    name: string;
    type: Type;
    accuracy: number;
    pp: number;
    priority: number;
    power: number;
    flavorText: string;
}

interface Type {
    id: number;
    name: string;
}

