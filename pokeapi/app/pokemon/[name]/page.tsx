import { Suspense } from "react";
import { PokemonDetail } from "@/components/pokemon-detail";

export default function PokemonDetailPage(){
  return(
    <Suspense>
      <PokemonDetail/>
    </Suspense>
  )
}