import { z } from "zod";
import { accessLabels, ownerCards, publicCards, type CardList } from "./cards.js";
import { displayAddress, resolveLink } from "./links.js";

export const ownerCardSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  href: z.string().min(1),
  address: z.string().min(1),
  ownAddress: z.boolean(),
  access: z.enum(accessLabels),
  image: z.null(),
  blurb: z.string().min(1),
  more: z.string().min(1),
  docs: z.string().min(1).nullable(),
  source: z.string().min(1).nullable(),
});

export const ownerCardsSchema = z.object({ cards: z.array(ownerCardSchema) });

export const wardStartSchema = z.object({ url: z.string().min(1) });

export const errorBodySchema = z.object({
  error: z.string().min(1),
  message: z.string().optional(),
  reason: z.string().optional(),
});

export type OwnerCard = z.infer<typeof ownerCardSchema>;
export type OwnerCards = z.infer<typeof ownerCardsSchema>;

export function ownerCardsAnswer(list: CardList, origin: string): OwnerCards {
  return {
    cards: ownerCards(list).map((card) => ({
      id: card.id,
      name: card.name,
      href: resolveLink(card.href, origin),
      address: displayAddress(card.href),
      ownAddress: card.href.startsWith("host:"),
      access: card.access,
      image: null,
      blurb: card.blurb,
      more: card.more,
      docs: card.docs,
      source: card.source,
    })),
  };
}

export function ownerSection(list: CardList): string | null {
  const holding = list.sections.filter((section) => section.cards.some((card) => card.part === "owner"));
  const [section, ...more] = holding;
  if (section === undefined) return null;
  if (more.length > 0) {
    throw new Error(`the owner part must sit in one section; it spans ${holding.map((s) => s.id).join(", ")}`);
  }
  if (!publicCards(list).some((shown) => shown.id === section.id)) {
    throw new Error(`the owner part sits in ${section.id}, which has no public card, so the page never shows it`);
  }
  return section.id;
}
