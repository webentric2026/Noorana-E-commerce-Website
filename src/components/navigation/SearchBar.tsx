import { Search } from "lucide-react";
import { cn } from "@/lib/utils";
import { ROUTES } from "@/lib/navigation";

interface SearchBarProps {
  /** Extra classes for the form (width, responsive visibility). */
  className?: string;
  /** Stable input id (the desktop and mobile searches coexist in the DOM). */
  id?: string;
  autoFocus?: boolean;
  /** When true, the field is removed from tab order and AT (compact header). */
  inert?: boolean;
}

/**
 * Minimal pill search field. Native GET form — Enter or the icon button
 * submits to /search?q=…, so it works with or without JavaScript.
 */
export function SearchBar({
  className,
  id = "site-search",
  autoFocus,
  inert = false,
}: SearchBarProps) {
  return (
    <form
      role="search"
      aria-hidden={inert || undefined}
      inert={inert || undefined}
      action={ROUTES.search}
      method="get"
      className={cn(
        "h-[30px] items-center overflow-hidden rounded-full border border-champagne bg-ivory transition-[width,height,border-color,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] focus-within:border-satin-gold",
        className,
      )}
    >
      <label htmlFor={id} className="sr-only">
        Search jewellery
      </label>
      <input
        id={id}
        name="q"
        type="search"
        placeholder="Search jewellery..."
        autoComplete="off"
        autoFocus={autoFocus}
        className="h-full w-full min-w-0 bg-transparent pr-1 pl-3.5 text-[11px] text-espresso outline-none placeholder:text-bronze [&::-webkit-search-cancel-button]:hidden"
      />
      <button
        type="submit"
        aria-label="Search"
        className="mr-2.5 inline-flex size-6 shrink-0 cursor-pointer items-center justify-center rounded-full text-espresso transition-colors duration-200 hover:text-bronze"
      >
        <Search className="size-[15px]" strokeWidth={1.6} aria-hidden="true" />
      </button>
    </form>
  );
}
