"use client"

import { createContext, useContext, useState, type ReactNode } from "react"
import type { TeamMember, TeamMemberForm } from "@/features/team/schema"

export const MAX_TEAM_SIZE = 6;

type TeamContextValue = {
    team: TeamMember [];
    addMember: (pokemonName: string, values: TeamMemberForm) => void;
    updateMember: (id: string, values: TeamMemberForm) => void;
    removeMember: (id: string) => void;
};

const TeamContext = createContext<TeamContextValue | null>(null);

export function TeamProvider({ children }: { children: ReactNode }){
    const [team, setTeam] = useState<TeamMember[]>([]);

    function addMember(pokemonName: string, values: TeamMemberForm){
        setTeam((prev) => [...prev, {id: crypto.randomUUID(), pokemonName, ...values}])
    }

    function updateMember(id: string, values: TeamMemberForm){
        setTeam((prev) => prev.map((m)=> (m.id === id ? {
            ...m, ...values 
        }: m
    )))
    }

    function removeMember(id: string){
        setTeam((prev) => prev.filter((m) => m.id !== id));
    }

    return (
        <TeamContext value={{ team, addMember, updateMember, removeMember }}>
            {children}
        </TeamContext>
    );
}

export function useTeam() {
  const context = useContext(TeamContext);
  if (!context) throw new Error("useTeam must be used inside <TeamProvider>");
  return context;
}