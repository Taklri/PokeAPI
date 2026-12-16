"use client"

import Link from "next/link"
import { Pencil, Trash2 } from "lucide-react"
import { useTeam, MAX_TEAM_SIZE } from "@/features/team/team-provider"
import { Button, buttonVariants } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { useState } from "react"
import { EditTeamMemberForm } from "@/features/team/components/edit-team-member-form"

export function TeamList() {
  const { team, removeMember } = useTeam();
  const [editingId, setEditingId] = useState<string | null>(null);

  if (team.length === 0) {
    return (
      <div className="flex flex-col items-center gap-4 py-10">
        <p>Your team is empty.</p>
        <Link href="/" className={buttonVariants({ variant: "outline" })}>
          Find Pokémon
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-2xl px-4 py-8 flex flex-col gap-4">
      <h1 className="font-arcade text-sm">
        My Team ({team.length}/{MAX_TEAM_SIZE})
      </h1>

      {team.map((member) => (
        <Card key={member.id}>
          <CardContent>
            {editingId === member.id ? (
              <EditTeamMemberForm member={member} onDone={() => setEditingId(null)} />
            ) : (
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="font-medium">{member.nickname}</p>
                  <p className="text-sm text-muted-foreground capitalize">
                    <Link href={`/pokemon/${member.pokemonName}`} className="underline">
                      {member.pokemonName}
                    </Link>{" "}
                    · Lv. {member.level}
                  </p>
                </div>

                <div className="flex gap-2">
                  <Button variant="outline" size="sm" onClick={() => setEditingId(member.id)}>
                    <Pencil /> Edit
                  </Button>
                  <Button variant="destructive" size="sm" onClick={() => removeMember(member.id)}>
                    <Trash2 /> Remove
                  </Button>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      ))}
      
    </div>
  );
}