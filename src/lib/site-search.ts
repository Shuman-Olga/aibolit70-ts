import { MIGRATED_PAGES } from "@/data/migrated-pages";
import { routes } from "@/routing/route-registry";

export type SiteSearchResult = {
  path: string;
  label: string;
  excerpt: string;
};

function normalize(value: string): string {
  return value
    .toLocaleLowerCase("ru")
    .replace(/ё/g, "е")
    .replace(/[’'"`]/g, "")
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim();
}

export function searchSitePages(query: string, limit = 30): SiteSearchResult[] {
  const terms = normalize(query).split(/\s+/).filter(Boolean);
  if (!terms.length) return [];

  return routes
    .filter((route) => route.contentKey !== "SearchPage" && route.path !== "/")
    .map((route) => {
      const page = MIGRATED_PAGES[route.contentKey];
      const snippets = [
        page?.intro,
        ...(page?.cards ?? []).flatMap((card) => [card.title, card.description]),
        ...(page?.highlights ?? []).flatMap((item) => [item.title, item.description]),
        ...(page?.profile ? [page.profile.name, page.profile.role, ...page.profile.specialties] : []),
        ...(page?.sections ?? []).flatMap((section) => [
          section.heading,
          ...(section.paragraphs ?? []),
          ...(section.bullets ?? []),
          ...(section.links ?? []).flatMap((link) => [link.label, link.href]),
          section.note,
        ]),
      ].filter((value): value is string => Boolean(value));
      const searchable = normalize([
        route.label,
        route.title,
        route.description,
        ...(route.keywords ?? []),
        ...snippets,
      ].join(" "));
      const searchableWords = searchable.split(" ");
      const matches = terms.every((term) =>
        searchable.includes(term) ||
        (term.length >= 5 && searchableWords.some((word) => word.startsWith(term.slice(0, -1)) || term.startsWith(word.slice(0, -1)))),
      );
      if (!matches) return null;

      const matchingSnippet = snippets.find((snippet) =>
        terms.some((term) => normalize(snippet).includes(term)),
      );
      const excerpt = (matchingSnippet ?? page?.intro ?? route.description)
        .replace(/\s+/g, " ")
        .trim();

      return { path: route.path, label: route.label, excerpt };
    })
    .filter((result): result is SiteSearchResult => result !== null)
    .slice(0, limit);
}
