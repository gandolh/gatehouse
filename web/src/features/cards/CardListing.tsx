import type { CardList } from "@gatehouse/shared";
import { useRef, useState, type ReactNode } from "react";
import { pageWidth } from "../../components/ui/looks";
import { cn } from "../../lib/cn";
import { CardSection } from "./CardSection";
import { shows, type Filter } from "./filters";
import { SectionNav } from "./SectionNav";
import type { PageCard, PageSection } from "./types";
import { useLevelRows } from "./useLevelRows";

export interface CardListingProps {
  sections: PageSection[];
  access: CardList["access"];
  filterLabels: readonly [string, string, string];
  ownerSection: string | null;
  ownerCards: readonly PageCard[];
  ownerNote: ReactNode;
  view?: ReactNode;
}

export function CardListing({
  sections: publicSections,
  access,
  filterLabels,
  ownerSection,
  ownerCards,
  ownerNote,
  view,
}: CardListingProps) {
  const [filter, setFilter] = useState<Filter>("all");
  const [announcement, setAnnouncement] = useState("");
  const main = useRef<HTMLElement>(null);
  const sections =
    ownerCards.length === 0
      ? publicSections
      : publicSections.map((section) =>
          section.id === ownerSection ? { ...section, cards: [...section.cards, ...ownerCards] } : section,
        );
  useLevelRows(main, `${filter} ${ownerCards.length}`);

  const countsUnder = (chosen: Filter) =>
    sections.map((section) => section.cards.filter((card) => shows(chosen, card.access)).length);
  const choose = (chosen: Filter) => {
    setFilter(chosen);
    setAnnouncement(`Showing ${countsUnder(chosen).reduce((sum, count) => sum + count, 0)} cards`);
  };

  return (
    <>
      <SectionNav
        sections={sections}
        counts={countsUnder(filter)}
        filter={filter}
        onFilterChange={choose}
        filterLabels={filterLabels}
        view={view}
      />
      <main
        ref={main}
        id="cards"
        className={cn(
          pageWidth,
          "scroll-mt-(--jump-margin) [&_:is(a,button)]:scroll-mt-[calc(var(--jump-margin)+2rem)]",
        )}
      >
        {sections.map((section, index) => (
          <CardSection
            key={section.id}
            section={section}
            access={access}
            filter={filter}
            first={index === 0}
            note={section.id === ownerSection ? (shows(filter, "owner") ? ownerNote : null) : undefined}
          />
        ))}
      </main>
      <p role="status" className="sr-only">
        {announcement}
      </p>
    </>
  );
}
