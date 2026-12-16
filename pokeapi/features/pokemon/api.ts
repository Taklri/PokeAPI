import { pokeApi } from "@/lib/api";
import type { Pokemon, PokemonListResponse } from "@/features/pokemon/types";

export async function getPokemonList(limit = 100, offset = 0) {
  const { data } = await pokeApi.get<PokemonListResponse>("/pokemon", {
    params: { limit, offset },
  });
  return data;
}

export async function getPokemon(nameOrId: string | number) {
  const { data } = await pokeApi.get<Pokemon>(`/pokemon/${nameOrId}`);
  return data;
}

export function getPokemonImage(url: string){
  const id = url.split("/").at(-2);
  return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`;
}
