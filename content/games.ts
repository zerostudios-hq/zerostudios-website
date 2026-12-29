import type { ComponentType } from "react";
import { CloserTileArt } from "@/components/closer/art";
import type { RouteKey } from "@/lib/routes";

// Alle Spiele. Sie erscheinen als Kachel auf der Startseite und in der Fußzeile.
export type Game = {
  name: string;
  route: RouteKey;
  support: RouteKey;
  info: string;
  comingSoon: boolean;
  Art: ComponentType;
};

export const games: Game[] = [
  { name: "Closer!", route: "closer", support: "closerSupport", info: "Arcade · iPhone", comingSoon: true, Art: CloserTileArt },
];
