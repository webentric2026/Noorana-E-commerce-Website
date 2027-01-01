import type { Metadata } from "next";
import { InfoPage } from "@/components/InfoPage";

export const metadata: Metadata = {
  title: "Size Guide",
  description: "Sizing guidance for House of Nooranaa jewellery.",
};

export default function SizeGuidePage() {
  return (
    <InfoPage
      eyebrow="Customer Care"
      title="Size Guide"
      sections={[
        {
          heading: "Necklaces",
          paragraphs: [
            "Each necklace listing shows its length on the product page. As a guide, a choker sits high on the neck, a standard necklace sits at the collarbone, and longer necklaces fall below the collarbone. If you are between sizes, choose the longer length for a relaxed fit.",
          ],
        },
        {
          heading: "Earrings and Naths",
          paragraphs: [
            "Earrings are one-size unless a product page says otherwise — check the product's length and weight notes before ordering if you prefer lighter pieces. For nose jewellery (naths), choose a style with a comfortable hoop diameter for all-day wear.",
          ],
        },
        {
          heading: "Measuring at Home",
          bullets: [
            "Necklace length: loop a measuring tape around your neck and add the drape you prefer",
            "Check the clasp position: the total length includes the chain and extender, if any",
            "When in doubt, compare with a necklace you already own and love",
          ],
        },
        {
          heading: "Still Unsure?",
          paragraphs: [
            "Send us the length of a necklace you already own, or a photo of how it sits, and we will help you choose. Write to hello@nooranaa.com or call +91 93157 03428.",
          ],
        },
      ]}
    />
  );
}
