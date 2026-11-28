export const openTab = (tabs: string[], href: string): string[] =>
  tabs.includes(href) ? tabs : [...tabs, href];

export const closeTab = (
  tabs: string[],
  href: string,
  active: string
): { tabs: string[]; next: string | null } => {
  const index = tabs.indexOf(href);
  if (index === -1) return { tabs, next: null };

  const rest = tabs.filter((tab) => tab !== href);
  if (href !== active) return { tabs: rest, next: null };

  return { tabs: rest, next: rest[index - 1] ?? rest[index] ?? '/' };
};

export const parseStoredTabs = (
  raw: string | null,
  known: ReadonlySet<string>
): string[] => {
  if (!raw) return [];
  try {
    const value: unknown = JSON.parse(raw);
    if (!Array.isArray(value)) return [];
    return value.filter(
      (tab): tab is string => typeof tab === 'string' && known.has(tab)
    );
  } catch {
    return [];
  }
};
