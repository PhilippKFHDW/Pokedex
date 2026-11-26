


import fire from "../assets/types/fire.svg";
import water from "../assets/types/water.svg";
import grass from "../assets/types/grass.svg";
import electric from "../assets/types/electric.svg";
import ice from "../assets/types/ice.svg";
import fighting from "../assets/types/fighting.svg";
import poison from "../assets/types/poison.svg";
import ground from "../assets/types/ground.svg";
import flying from "../assets/types/flying.svg";
import psychic from "../assets/types/psychic.svg";
import bug from "../assets/types/bug.svg";
import rock from "../assets/types/rock.svg";
import ghost from "../assets/types/ghost.svg";
import dragon from "../assets/types/dragon.svg";
import dark from "../assets/types/dark.svg";
import steel from "../assets/types/steel.svg";
import fairy from "../assets/types/fairy.svg";
import normal from "../assets/types/normal.svg";

export const pokemonTypeMap = {
    normal,
    fire,
    water,
    grass,
    electric,
    ice,
    fighting,
    poison,
    ground,
    flying,
    psychic,
    bug,
    rock,
    ghost,
    dragon,
    dark,
    steel,
    fairy,
} as const;

export type PokemonType = keyof typeof pokemonTypeMap;