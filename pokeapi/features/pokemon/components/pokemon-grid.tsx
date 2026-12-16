"use client"

import Image from "next/image"
import { useSearchParams } from "next/navigation"
import { Card, CardContent, CardDescription, CardTitle } from '@/components/ui/card'
import { PokemonTypes } from '@/features/pokemon/components/pokemon-types'
import { usePokemonList } from "@/features/pokemon/hooks/use-pokemon"
import { getPokemonImage } from "@/features/pokemon/api"
import Link from "next/link"
import { buttonVariants } from "@/components/ui/button"


const PAGE_SIZE = 40;

export function PokemonGrid(){
    const searchParams = useSearchParams();
    const page = Math.max(1, Number(searchParams.get("page")) || 1);
    const offset = (page - 1) * PAGE_SIZE;

    const { data, isPending, isError, error } = usePokemonList(PAGE_SIZE, offset);

    if(isPending) return <p>Loading...</p>;
    if(isError) return <p>Something went wrong: {error.message} </p>;

    const totalPages = Math.ceil(data.count / PAGE_SIZE);

    return(
        <>
        <div className="mx-auto max-w-6xl grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4 py-5 px-4">
          {data?.results.map((pokemon) => (
            <Link key={pokemon.name} href={`/pokemon/${pokemon.name}`}>
              <Card className="hover:-translate-y-1 transition-transform hover:bg-slate-800 hover:text-white duration-300">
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
            </Link>
          ))}
        </div>

        <div className="flex items-center justify-center gap-4 pb-8">
        {page > 1 && (
          <Link href={`/?page=${page - 1}`} className={buttonVariants({ variant: "outline" })}>
            Previous
          </Link>
        )}

        <span className="font-arcade text-[10px]">
          Page {page} of {totalPages}
        </span>

        {page < totalPages && (
          <Link href={`/?page=${page + 1}`} className={buttonVariants({ variant: "outline" })}>
            Next
          </Link>
        )}
      </div>
        </>
    )

}