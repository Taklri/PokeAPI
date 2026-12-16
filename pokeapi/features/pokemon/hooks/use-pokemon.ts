import { useQuery } from "@tanstack/react-query";
import { getPokemonList, getPokemon } from "@/features/pokemon/api";

export function usePokemonList(limit : number, offset : number){
    return useQuery({
        queryKey: ["pokemon","list", limit, offset],
        queryFn: () => getPokemonList(limit, offset)
    });
}

export function usePokemon(name: string){
    return useQuery({
        queryKey: ["pokemon", "detail", name],
        queryFn: () => getPokemon(name)
    });
}