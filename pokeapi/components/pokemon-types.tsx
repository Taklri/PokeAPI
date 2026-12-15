"use client";

import { useQuery } from "@tanstack/react-query";
import { getPokemon } from "@/lib/pokemon";

export function PokemonTypes({ name }: { name: string }){
    const { data } = useQuery({
        queryKey: ["pokemon", "detail", name],
        queryFn: () => getPokemon(name),
    });

    return <span>{data?.types.map((t) => t.type.name).join(", ")?? "..."}</span>;
}