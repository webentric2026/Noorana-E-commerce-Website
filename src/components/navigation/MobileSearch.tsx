import { SearchBar } from "./SearchBar";

/**
 * Expandable full-width search panel shown under the header when the
 * inline search field is not visible — mobile/tablet always, and any
 * width in the compact scrolled state. Toggled from the search icon
 * in HeaderActions.
 */
export function MobileSearch({ open }: { open: boolean }) {
  if (!open) return null;

  return (
    <div
      id="mobile-search-panel"
      className="animate-menu-in border-t border-champagne/50"
    >
      <div className="mx-auto max-w-[1280px] px-4 py-3 sm:px-6">
        <SearchBar
          id="mobile-site-search"
          autoFocus
          className="flex h-10 w-full"
        />
      </div>
    </div>
  );
}
