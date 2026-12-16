import { BookOpenCheck } from "lucide-react"
import { Suspense } from "react";
import { PokemonGrid } from "@/features/pokemon/components/pokemon-grid";

export default function Home() {
  return (
    <div className="flex-1 flex flex-col text-center">
      {/* Header Section */}
      <section className="mx-auto py-5 w-full max-w-200 px-4 flex justify-center items-center border-b">
        <div>
          <h1 className="text-[25px] font-arcade">Welcome to <span className="text-yellow-400">PokéAPI</span> App</h1>
          <p className="pb-5">This Web Application serves as my study about nextjs</p>
            <a
            href="https://pokeapi.co/v2"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg p-2 bg-yellow-600 hover:bg-yellow-500 hover:-translate-y-1 transition-transform text-white font-medium"
          >
            View Official Documentation <BookOpenCheck size={18} className="mr-1"/>
          </a>
        </div>
      </section>

      {/* Purpose Section */}
      <section className="text-center py-5">
          <h1 className="text-md font-arcade">List of all Pokemons</h1>
          {/* Filters */}
          <div>
            
          </div>

          <Suspense fallback={<p>Loading...</p>}>
            <PokemonGrid />
          </Suspense>
      </section>

    </div>
  );
}