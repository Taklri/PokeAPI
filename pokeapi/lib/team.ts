import { z } from 'zod';

export const teamMemberSchema = z.object({
    nickname: z
    .string()
    .trim()
    .min(1, "Nickname is required")
    .max(12, "Nickname can be at most 12 characters"),
    level: z
    .number({ error: "Level must be a number" })
    .int("Level must be a whole number")
    .min(1, "Level must be atleast 1")
    .max(100, "Level can be at most 100")
});

export type TeamMemberForm = z.infer<typeof teamMemberSchema>;
export type TeamMember = TeamMemberForm &{
    id: string,
    pokemonName: string;
};