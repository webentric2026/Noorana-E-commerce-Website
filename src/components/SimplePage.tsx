import type { ReactNode } from "react";

interface SimplePageProps {
  eyebrow?: string;
  title: string;
  description?: string;
  children?: ReactNode;
}

/** Shared heading layout for catalogue/account destination pages. */
export function SimplePage({
  eyebrow,
  title,
  description,
  children,
}: SimplePageProps) {
  return (
    <div className="mx-auto w-full max-w-[1280px] px-4 py-12 sm:px-6 md:py-16 lg:px-10">
      {eyebrow && (
        <p className="text-[11px] font-medium tracking-[0.2em] text-bronze uppercase">
          {eyebrow}
        </p>
      )}
      <h1 className="mt-3 font-display text-4xl text-espresso md:text-5xl">
        {title}
      </h1>
      {description && (
        <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-espresso/75">
          {description}
        </p>
      )}
      {children}
    </div>
  );
}

/** Muted empty-state panel used until catalogue content is connected. */
export function EmptyState({ children }: { children: ReactNode }) {
  return (
    <div className="mt-10 rounded-2xl border border-champagne/70 bg-beige/40 px-6 py-16 text-center">
      <div className="mx-auto max-w-md space-y-4 text-[15px] leading-relaxed text-espresso/75">
        {children}
      </div>
    </div>
  );
}
