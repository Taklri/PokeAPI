"use client";

import { usePokemon } from "@/features/pokemon/hooks/use-pokemon";

export function PokemonTypes({ name }: { name: string }){
    const { data } = usePokemon(name);

    return <span>{data?.types.map((t) => t.type.name).join(", ")?? "..."}</span>;
}