import type { Metadata } from "next";
import { MapPin, Phone } from "lucide-react";
import { SimplePage } from "@/components/SimplePage";
import { SITE_CONTACT } from "@/lib/navigation";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact House of Nooranaa.",
};

export default function ContactPage() {
  const phoneLabel = SITE_CONTACT.phoneDisplay ?? "Contact Number";

  return (
    <SimplePage eyebrow="House of Nooranaa" title="Contact">
      <div className="mt-10 grid max-w-2xl gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-champagne/70 bg-beige/30 px-6 py-6">
          <MapPin
            className="size-[18px] text-bronze"
            strokeWidth={1.5}
            aria-hidden="true"
          />
          <h2 className="mt-4 text-sm font-medium tracking-[0.04em] text-espresso uppercase">
            {SITE_CONTACT.storesLabel}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-espresso/75">
            Store addresses will be displayed here once confirmed.
          </p>
        </div>
        <div className="rounded-2xl border border-champagne/70 bg-beige/30 px-6 py-6">
          <Phone
            className="size-[18px] text-bronze"
            strokeWidth={1.5}
            aria-hidden="true"
          />
          <h2 className="mt-4 text-sm font-medium tracking-[0.04em] text-espresso uppercase">
            {phoneLabel}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-espresso/75">
            Official contact details will be displayed here once confirmed.
          </p>
        </div>
      </div>
    </SimplePage>
  );
}
