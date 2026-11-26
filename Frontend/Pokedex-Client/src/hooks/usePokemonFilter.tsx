import { useEffect, useMemo, useState } from "react"
import pokemonList from "../assets/pokemon.txt?raw"


const usePokemonFilter = (input: string) => {
    const [pokemon, setPokemon] = useState<string[]>([]);        

    useMemo(() => {
        const lines = pokemonList.split(/\r+\n/);
        const pokemons: string[] = []
        lines.forEach(pokemon => {
            pokemons.push(pokemon)
        });
        setPokemon(pokemons);
    } , [pokemonList])


    

    const pokemonSuggestions = input.trim()
    ? pokemon
        .filter((pokemoname) =>
          pokemoname.toLowerCase().includes(input.toLowerCase())
        )
        .slice(0, 4)
    : [];

  return {pokemonSuggestions}
}

export default usePokemonFilter