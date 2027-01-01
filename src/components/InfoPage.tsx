import Link from "next/link";
import { SimplePage } from "@/components/SimplePage";

export interface InfoSection {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
}

/**
 * Shared layout for customer-information pages. All copy rendered
 * through this component is DEMO information (see the note below)
 * until House of Nooranaa supplies approved policy text.
 */
export function InfoPage({
  eyebrow,
  title,
  sections,
}: {
  eyebrow: string;
  title: string;
  sections: InfoSection[];
}) {
  return (
    <SimplePage eyebrow={eyebrow} title={title}>
      <p
        role="note"
        className="mt-8 max-w-[760px] rounded-md border border-dashed border-bronze/50 bg-beige/40 px-5 py-4 text-[12.5px] leading-relaxed text-bronze"
      >
        <span className="font-semibold tracking-[0.08em] uppercase">
          Demo information&nbsp;
        </span>
        The content on this page is placeholder copy for design and frontend
        testing. It will be replaced with House of Nooranaa&apos;s approved text
        before launch — please don&apos;t rely on it for live orders yet.
      </p>

      <div className="mt-4 max-w-[760px]">
        {sections.map((section) => (
          <section key={section.heading} className="mt-10">
            <h2 className="font-display text-[26px] leading-tight text-espresso">
              {section.heading}
            </h2>
            {section.paragraphs?.map((paragraph) => (
              <p
                key={paragraph}
                className="mt-3 text-[14px] leading-[1.85] text-espresso/80"
              >
                {paragraph}
              </p>
            ))}
            {section.bullets && (
              <ul className="mt-3 list-disc space-y-2 pl-5 text-[14px] leading-[1.8] text-espresso/80 marker:text-bronze">
                {section.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            )}
          </section>
        ))}

        <p className="mt-12 border-t border-champagne/70 pt-6 text-[13.5px] leading-relaxed text-espresso/75">
          Questions in the meantime? Write to{" "}
          <Link
            href="mailto:hello@nooranaa.com"
            className="text-espresso underline underline-offset-4 transition-colors hover:text-bronze"
          >
            hello@nooranaa.com
          </Link>{" "}
          or call{" "}
          <Link
            href="tel:+919315703428"
            className="text-espresso underline underline-offset-4 transition-colors hover:text-bronze"
          >
            +91 93157 03428
          </Link>
          .
        </p>
      </div>
    </SimplePage>
  );
}
