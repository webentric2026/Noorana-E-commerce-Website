import type { Metadata } from "next";
import { InfoPage } from "@/components/InfoPage";

export const metadata: Metadata = {
  title: "Returns & Refunds",
  description: "Returns and refunds information for House of Nooranaa orders.",
};

export default function ReturnsPage() {
  return (
    <InfoPage
      eyebrow="Customer Care"
      title="Returns & Refunds"
      sections={[
        {
          heading: "Our Promise",
          paragraphs: [
            "We want you to love every piece you receive from House of Nooranaa. If something isn't right, our care team will help you arrange a return or exchange for eligible items.",
          ],
        },
        {
          heading: "Eligibility",
          paragraphs: [
            "To be eligible for a return or exchange, items should be unworn, undamaged, and returned with all original tags and packaging. For hygiene and craftsmanship reasons, certain pieces may not be eligible — our team will confirm eligibility when you contact us.",
          ],
        },
        {
          heading: "How to Start a Return",
          bullets: [
            "Write to hello@nooranaa.com with your order reference",
            "Tell us which item(s) you would like to return or exchange",
            "We will confirm next steps and share return instructions",
            "Pack the item securely in its original packaging",
          ],
        },
        {
          heading: "Refunds",
          paragraphs: [
            "Once your return reaches us and is checked, approved refunds are returned to your original payment method. The timing of the credit depends on your bank or payment provider. Shipping charges paid at checkout are generally non-refundable unless the return is due to an error on our side.",
          ],
        },
        {
          heading: "Damaged or Incorrect Items",
          paragraphs: [
            "If your piece arrives damaged or is not what you ordered, please contact us within a few days of delivery with a photo of the item and packaging, and we will arrange a replacement or refund for the affected item.",
          ],
        },
      ]}
    />
  );
}
