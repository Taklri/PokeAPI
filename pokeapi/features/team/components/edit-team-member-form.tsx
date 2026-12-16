"use client"

import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { teamMemberSchema, type TeamMember, type TeamMemberForm } from "@/features/team/schema"
import { useTeam } from "@/features/team/team-provider"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"

type Props = {
    member: TeamMember;
    onDone: ()=> void;
};

export function EditTeamMemberForm({ member, onDone }: Props){
    const { updateMember } = useTeam();

    const {register, handleSubmit, formState: {errors},} = useForm<TeamMemberForm>({
        resolver: zodResolver(teamMemberSchema),
        defaultValues: { nickname: member.nickname, level: member.level },
    });

    function onSubmit(values: TeamMemberForm){
        updateMember(member.id, values);
        onDone();
    }

return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
      <div className="flex flex-col gap-2">
        <Label htmlFor={`nickname-${member.id}`}>Nickname</Label>
        <Input
          id={`nickname-${member.id}`}
          {...register("nickname")}
          aria-invalid={!!errors.nickname}
        />
        {errors.nickname && (
          <p className="text-sm text-destructive">{errors.nickname.message}</p>
        )}
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor={`level-${member.id}`}>Level</Label>
        <Input
          id={`level-${member.id}`}
          type="number"
          {...register("level", { valueAsNumber: true })}
          aria-invalid={!!errors.level}
        />
        {errors.level && (
          <p className="text-sm text-destructive">{errors.level.message}</p>
        )}
      </div>

      <div className="flex gap-2">
        <Button type="submit" size="sm">Save</Button>
        <Button type="button" variant="ghost" size="sm" onClick={onDone}>
          Cancel
        </Button>
      </div>
    </form>
  );
}