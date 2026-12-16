"use client"

import Image from "next/image"
import Link from "next/link"
import { useParams } from "next/navigation"
import { ArrowLeft } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { buttonVariants } from "@/components/ui/button"
import { usePokemon } from "@/features/pokemon/hooks/use-pokemon"
import { AddToTeamForm } from "@/features/team/components/add-to-team-form"

export function PokemonDetail() {
  const { name } = useParams<{ name: string }>();
  const { data, isPending, isError, error } = usePokemon(name);

  if (isPending) return <p>Loading...</p>;
  if (isError) return <p>Something went wrong: {error.message}</p>;

  return (
    <div className="mx-auto w-full max-w-md px-4 py-8">
      <Link href="/" className={buttonVariants({ variant: "outline" })}>
        <ArrowLeft /> Back
      </Link>

      <Card className="mt-4">
        <CardHeader>
          <CardTitle className="capitalize font-arcade text-sm">
            #{data.id} {data.name}
          </CardTitle>
        </CardHeader>

        <CardContent className="flex flex-col items-center gap-4">
          {data.sprites.front_default && (
            <Image
              src={data.sprites.front_default}
              alt={data.name}
              width={192}
              height={192}
              loading="eager"
            />
          )}

          <p>Types: {data.types.map((t) => t.type.name).join(", ")}</p>
          <p>Height: {data.height / 10} m</p>
          <p>Weight: {data.weight / 10} kg</p>
        </CardContent>
      </Card>

      <Card className="mt-4">
        <CardHeader>
          <CardTitle className="capitalize">Add {data.name} to your team</CardTitle>
        </CardHeader>
        <CardContent>
          <AddToTeamForm pokemonName={data.name} />
        </CardContent>
      </Card>

    </div>
  );
}