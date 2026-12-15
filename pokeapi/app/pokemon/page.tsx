"use client"

import { useQuery } from "@tanstack/react-query"
import { getPokemonList } from "@/lib/pokemon"

export default function PokemonListPage(){
  const limit = 100;

    const { data, isPending, isError, error } = useQuery({
        queryKey: ["pokemon", "list", limit, 0],
        queryFn: () => getPokemonList(limit, 0)
    });

    if(isPending) return <p>Loading...</p>;
    if(isError) return <p>Something went wrong: { error.message }</p>

   return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Pokémon</h1>
      <ul className="space-y-1">
        {data.results.map((pokemon) => (
          <li key={pokemon.name} className="capitalize">
            {pokemon.name}
          </li>
        ))}
      </ul>
    </div>
  );
}