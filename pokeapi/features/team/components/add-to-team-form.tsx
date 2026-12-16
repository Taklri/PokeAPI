"use client"

import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { teamMemberSchema, type TeamMemberForm } from "@/features/team/schema"
import { useTeam, MAX_TEAM_SIZE } from "@/features/team/team-provider"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export function AddToTeamForm({ pokemonName }: { pokemonName: string }) {
  const { team, addMember } = useTeam();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<TeamMemberForm>({
    resolver: zodResolver(teamMemberSchema),
    defaultValues: { nickname: "", level: 5 },
  });

  const isFull = team.length >= MAX_TEAM_SIZE;

  function onSubmit(values: TeamMemberForm) {
    addMember(pokemonName, values);
    reset();
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
      <div className="flex flex-col gap-2">
        <Label htmlFor="nickname">Nickname</Label>
        <Input id="nickname" {...register("nickname")} aria-invalid={!!errors.nickname} />
        {errors.nickname && (
          <p className="text-sm text-destructive">{errors.nickname.message}</p>
        )}
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="level">Level</Label>
        <Input
          id="level"
          type="number"
          {...register("level", { valueAsNumber: true })}
          aria-invalid={!!errors.level}
        />
        {errors.level && (
          <p className="text-sm text-destructive">{errors.level.message}</p>
        )}
      </div>

      <Button type="submit" disabled={isFull}>
        {isFull ? "Your team is full" : "Add to team"}
      </Button>

      <p className="text-sm text-muted-foreground">
        Team: {team.length}/{MAX_TEAM_SIZE}
      </p>
    </form>
  );
}