"use client"

import { Button } from "@/components/ui/button";
import { BookOpenCheck } from "lucide-react"
import { useRouter } from "next/navigation";
import pokeAPIimage from "../public/PokeApiLogo.png"
import { Card, CardContent, CardDescription, CardTitle } from "@/components/ui/card";
import { useQuery } from "@tanstack/react-query"
import { getPokemonList, getPokemonImage } from "@/lib/pokemon";
import Image from "next/image";
import { PokemonTypes } from "@/components/pokemon-types";


export default function Home() {
  const limit = 200;

  const router = useRouter();

  const { data, isPending, isError, error } = useQuery({
    queryKey: ["pokemon", "list", limit, 0],
    queryFn: () => getPokemonList(limit,0)
  });

  return (
    <main className="flex-1 flex flex-col text-center">
      {/* Header Section */}
      <section className="mx-auto py-5 w-200 flex justify-center items-center border-b border-w" >
        <div>
          <h1 className="text-[25px] font-arcade">Welcome to <span className="text-yellow-400">PokéAPI</span> App</h1>
          <p className="pb-5">This Web Application serves as my study about nextjs</p>
            <Button size="lg" className="p-5 bg-yellow-600 hover:bg-yellow-500 hover:-translate-y-0.5 text-white font-medium" onClick={()=> router.push("https://pokeapi.co/v2")}>
              View Official Documentation <BookOpenCheck />
            </Button>
        </div>
      </section>

      {/* Purpose Section */}
      <section className="text-center py-5">
        <div>
          <h1 className="text-md font-arcade">List of all Pokemons</h1>
        </div>

        {/* Card Section */}
        {isPending && <p>Loading...</p>}
        {isError && <p>Something went wrong: {error.message}</p>}

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4 py-5 px-50">
          {data?.results.map((pokemon) => (
            <Card key={pokemon.name} >
              <CardContent className="flex flex-col items-center">
                <Image
                  src={getPokemonImage(pokemon.url)}
                  alt={pokemon.name}
                  width={96}
                  height={96}
                />
                <CardTitle className="capitalize font-arcade text-[10px]">{pokemon.name}</CardTitle>
                <CardDescription> <PokemonTypes name={pokemon.name} /> </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
        
      </section>

    </main>
  );
}