import { Suspense } from "react";
import { PokemonDetail } from "@/features/pokemon/components/pokemon-detail";

export default function PokemonDetailPage(){
  return(
    <Suspense>
      <PokemonDetail/>
    </Suspense>
  )
}