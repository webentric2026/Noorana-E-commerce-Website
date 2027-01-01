import type { Metadata } from "next";
import { InfoPage } from "@/components/InfoPage";

export const metadata: Metadata = {
  title: "Jewellery Care Guide",
  description: "How to care for and store your House of Nooranaa jewellery.",
};

export default function JewelleryCarePage() {
  return (
    <InfoPage
      eyebrow="Customer Care"
      title="Jewellery Care Guide"
      sections={[
        {
          heading: "Everyday Care",
          bullets: [
            "Put jewellery on after perfume, hairspray and makeup",
            "Remove pieces before bathing, swimming or exercise",
            "Wipe gently with a soft, dry cloth after wearing",
            "Handle pearl and stone settings by their edges, not the stones",
          ],
        },
        {
          heading: "Storage",
          paragraphs: [
            "Store each piece separately in the pouch or box it arrived in. Keeping pieces apart prevents tangling, scratches and chains from catching on stone settings. Store in a cool, dry place away from direct sunlight.",
          ],
        },
        {
          heading: "Cleaning",
          bullets: [
            "Use a soft microfibre cloth for everyday polishing",
            "Never soak pearl, enamel or stone-set pieces in water or cleaners",
            "For a deeper clean, ask our team first — some finishes need specialist care",
          ],
        },
        {
          heading: "When to Seek Help",
          paragraphs: [
            "If a clasp loosens, a stone feels unstable or a chain kinks, stop wearing the piece and contact us before attempting repairs at home. Write to hello@nooranaa.com with a photo and your order reference and we will advise on the best next step.",
          ],
        },
      ]}
    />
  );
}
