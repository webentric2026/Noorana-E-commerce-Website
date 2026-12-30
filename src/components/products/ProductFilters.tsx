"use client";

import type { ReactNode } from "react";
import { ChevronDown } from "lucide-react";
import { formatINR } from "@/data/products";

export interface ProductFilterState {
  categories: string[];
  subcategories: string[];
  occasions: string[];
  styles: string[];
  colours: string[];
  priceMin: number | null;
  priceMax: number | null;
}

export const EMPTY_FILTERS: ProductFilterState = {
  categories: [],
  subcategories: [],
  occasions: [],
  styles: [],
  colours: [],
  priceMin: null,
  priceMax: null,
};

interface ProductFiltersProps {
  filters: ProductFilterState;
  onChange: (filters: ProductFilterState) => void;
  onClearAll: () => void;
  /** Category multi-select is only relevant on the All Jewellery view. */
  showCategory: boolean;
  categoryOptions: { slug: string; label: string }[];
  /** Subcategory multi-select shows on individual category pages. */
  subcategoryOptions?: { slug: string; label: string }[];
  /** Occasion-tier multi-select shows on the All Jewellery view. */
  occasionOptions?: { value: string; label: string }[];
  styleOptions: string[];
  colourOptions: string[];
  /** Present only when catalogue prices exist to derive a range from. */
  priceBounds: { min: number; max: number } | null;
  activeCount: number;
}

function FilterGroup({
  title,
  children,
  defaultOpen = true,
}: {
  title: string;
  children: ReactNode;
  defaultOpen?: boolean;
}) {
  return (
    <details
      open={defaultOpen}
      className="group border-b border-champagne/60 py-4"
    >
      <summary className="flex cursor-pointer list-none items-center justify-between text-[11px] font-semibold tracking-[0.16em] text-espresso uppercase [&::-webkit-details-marker]:hidden">
        {title}
        <ChevronDown
          className="size-4 text-bronze transition-transform duration-300 group-open:rotate-180"
          strokeWidth={1.5}
          aria-hidden="true"
        />
      </summary>
      <div className="pt-3.5">{children}</div>
    </details>
  );
}

function CheckboxRow({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: () => void;
}) {
  return (
    <label className="flex cursor-pointer items-center gap-2.5 py-1.5 text-[13px] text-espresso/85 transition-colors hover:text-espresso">
      <input
        type="checkbox"
        checked={checked}
        onChange={onChange}
        className="size-4 shrink-0 cursor-pointer rounded-[3px] border-champagne accent-espresso"
      />
      {label}
    </label>
  );
}

/**
 * Filter panel content shared by the desktop sidebar and the mobile
 * filter drawer. Every control here is wired to live filter state.
 */
export function ProductFilters({
  filters,
  onChange,
  onClearAll,
  showCategory,
  categoryOptions,
  subcategoryOptions = [],
  occasionOptions = [],
  styleOptions,
  colourOptions,
  priceBounds,
  activeCount,
}: ProductFiltersProps) {
  const toggleValues = (
    key: "categories" | "subcategories" | "occasions" | "styles" | "colours",
    value: string,
  ) => {
    const current = filters[key];
    onChange({
      ...filters,
      [key]: current.includes(value)
        ? current.filter((item) => item !== value)
        : [...current, value],
    });
  };

  const priceMin = filters.priceMin ?? priceBounds?.min ?? 0;
  const priceMax = filters.priceMax ?? priceBounds?.max ?? 0;

  return (
    <div>
      <div className="flex items-center justify-between">
        <h2 className="text-[11px] font-semibold tracking-[0.18em] text-espresso uppercase">
          Filter By
        </h2>
        {activeCount > 0 && (
          <button
            type="button"
            onClick={onClearAll}
            className="cursor-pointer text-[11px] font-medium tracking-[0.08em] text-bronze uppercase underline-offset-4 transition-colors hover:text-espresso hover:underline"
          >
            Clear All
          </button>
        )}
      </div>

      {showCategory && (
        <FilterGroup title="Category">
          {categoryOptions.map((option) => (
            <CheckboxRow
              key={option.slug}
              label={option.label}
              checked={filters.categories.includes(option.slug)}
              onChange={() => toggleValues("categories", option.slug)}
            />
          ))}
        </FilterGroup>
      )}

      {subcategoryOptions.length > 0 && (
        <FilterGroup title="Subcategory">
          {subcategoryOptions.map((option) => (
            <CheckboxRow
              key={option.slug}
              label={option.label}
              checked={filters.subcategories.includes(option.slug)}
              onChange={() => toggleValues("subcategories", option.slug)}
            />
          ))}
        </FilterGroup>
      )}

      {priceBounds && (
        <FilterGroup title="Price">
          <p className="text-[13px] font-medium text-espresso">
            {formatINR(priceMin)} – {formatINR(priceMax)}
          </p>
          <label className="mt-3 block text-[11px] tracking-[0.08em] text-bronze uppercase">
            Minimum price
            <input
              type="range"
              min={priceBounds.min}
              max={priceBounds.max}
              step={10}
              value={priceMin}
              onChange={(event) => {
                const value = Math.min(Number(event.target.value), priceMax);
                onChange({ ...filters, priceMin: value });
              }}
              className="mt-1.5 w-full accent-espresso"
            />
          </label>
          <label className="mt-3 block text-[11px] tracking-[0.08em] text-bronze uppercase">
            Maximum price
            <input
              type="range"
              min={priceBounds.min}
              max={priceBounds.max}
              step={10}
              value={priceMax}
              onChange={(event) => {
                const value = Math.max(Number(event.target.value), priceMin);
                onChange({ ...filters, priceMax: value });
              }}
              className="mt-1.5 w-full accent-espresso"
            />
          </label>
        </FilterGroup>
      )}

      {styleOptions.length > 0 && (
        <FilterGroup title="Style">
          {styleOptions.map((style) => (
            <CheckboxRow
              key={style}
              label={style}
              checked={filters.styles.includes(style)}
              onChange={() => toggleValues("styles", style)}
            />
          ))}
        </FilterGroup>
      )}

      {colourOptions.length > 0 && (
        <FilterGroup title="Colour">
          {colourOptions.map((colour) => (
            <CheckboxRow
              key={colour}
              label={colour}
              checked={filters.colours.includes(colour)}
              onChange={() => toggleValues("colours", colour)}
            />
          ))}
        </FilterGroup>
      )}

      {occasionOptions.length > 0 && (
        <FilterGroup title="Occasion">
          {occasionOptions.map((option) => (
            <CheckboxRow
              key={option.value}
              label={option.label}
              checked={filters.occasions.includes(option.value)}
              onChange={() => toggleValues("occasions", option.value)}
            />
          ))}
        </FilterGroup>
      )}
    </div>
  );
}
