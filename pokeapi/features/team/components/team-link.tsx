"use client"

import Link from "next/link"
import { useTeam, MAX_TEAM_SIZE } from "@/features/team/team-provider"
import { buttonVariants } from "@/components/ui/button"

export function TeamLink(){
    const { team } = useTeam();

    return(
        <Link href="/team" className={buttonVariants({variant: "outline"})}>
            My Team ({team.length}/{MAX_TEAM_SIZE})
        </Link>
    );
}