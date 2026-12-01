import type { Card, CardList, Section } from "@gatehouse/shared";

interface Picture {
  src: string;
  width: number;
  height: number;
}

export type PageCard = Omit<Card, "part" | "image"> & {
  address: string;
  ownAddress: boolean;
  image: Picture | null;
};

export type PageSection = Omit<Section, "cards" | "compact"> & { compact: boolean; cards: PageCard[] };

export interface PageData {
  site: CardList["site"];
  access: CardList["access"];
  sections: PageSection[];
  ownerSection: string | null;
}
