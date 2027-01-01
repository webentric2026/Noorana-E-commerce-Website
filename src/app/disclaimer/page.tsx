import type { Metadata } from "next";
import { InfoPage } from "@/components/InfoPage";

export const metadata: Metadata = {
  title: "Disclaimer",
  description: "Website disclaimer for House of Nooranaa.",
};

export default function DisclaimerPage() {
  return (
    <InfoPage
      eyebrow="Information"
      title="Disclaimer"
      sections={[
        {
          heading: "Product Imagery",
          paragraphs: [
            "Photographs on this website are captured to represent each piece as faithfully as possible. Colours may vary slightly between screens and lighting conditions, and small handmade variations are part of the character of crafted jewellery.",
          ],
        },
        {
          heading: "Materials and Descriptions",
          paragraphs: [
            "Product descriptions summarise the materials, stones and finish visible for each piece. If a detail matters to your purchase — a stone type, a metal finish, a dimension — please ask us before ordering and we will confirm it for your specific piece.",
          ],
        },
        {
          heading: "Demonstration Content",
          paragraphs: [
            "Parts of this website may contain demonstration pricing, shipping or payment flows for testing purposes while our online store is being finalised. Only orders confirmed through live payment verification are treated as real purchases.",
          ],
        },
        {
          heading: "External Links",
          paragraphs: [
            "This website may link to external services (for example, our Instagram profile or payment providers). We are not responsible for the content of external websites and encourage you to review their own terms and privacy practices.",
          ],
        },
      ]}
    />
  );
}
