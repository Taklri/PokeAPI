import type { Metadata } from "next";
import {
  Geist,
  Geist_Mono,
  Lilita_One,
  Press_Start_2P,
} from "next/font/google";
import "./globals.css";
import Image from "next/image";
import PokeAPILogo from "../public/PokeApiLogo.png";
import { ThemeProvider } from "@/components/providers/theme-provider";
import { ModeToogle } from "@/components/mode-toogle";
import { QueryProvider } from "@/components/providers/query-provider";
import { TeamProvider } from "@/features/team/team-provider";
import { TeamLink } from "@/features/team/components/team-link";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "PokeAPI ",
  description: "Basic CRUD operation for learning Next Js",
};

const lilita = Lilita_One({
  variable: "--font-lilita",
  weight: "400",
  subsets: ["latin"],
});

const arcade = Press_Start_2P({
  variable: "--font-press-start",
  weight: "400",
  subsets: ["latin"],
});

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${lilita.variable} ${arcade.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col">
        <QueryProvider>
          <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
            <TeamProvider>
              <header className="flex items-center justify-between flex-row px-5 py-4 border-b">
                <Image
                  src={PokeAPILogo}
                  alt="POKEAPI"
                  width={95}
                  loading="eager"
                />
                <div className="flex items-center gap-2">
                  <TeamLink />
                  <ModeToogle />
                </div>
              </header>
              <main className="flex-1 flex flex-col">{children}</main>
            </TeamProvider>
          </ThemeProvider>
        </QueryProvider>
      </body>
    </html>
  );
}
