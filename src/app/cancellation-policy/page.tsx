import type { Metadata } from "next";
import { InfoPage } from "@/components/InfoPage";

export const metadata: Metadata = {
  title: "Cancellation Policy",
  description: "How order cancellations work at House of Nooranaa.",
};

export default function CancellationPolicyPage() {
  return (
    <InfoPage
      eyebrow="Information"
      title="Cancellation Policy"
      sections={[
        {
          heading: "Cancelling an Order",
          paragraphs: [
            "You may request cancellation of an order before it has been dispatched. As soon as you realise you would like to cancel, contact us at hello@nooranaa.com with your order reference so we can check its status right away.",
          ],
        },
        {
          heading: "Orders Already Dispatched",
          paragraphs: [
            "Once an order has been dispatched it can no longer be cancelled, but eligible items can still be returned under our Returns & Refunds guidance once they arrive.",
          ],
        },
        {
          heading: "Refunds for Cancelled Orders",
          paragraphs: [
            "If we confirm your cancellation before dispatch, any amount you paid for that order will be refunded to your original payment method. The timing of the credit depends on your bank or payment provider.",
          ],
        },
        {
          heading: "Cancellations by House of Nooranaa",
          paragraphs: [
            "Occasionally an item may become unavailable after you order. If that happens we will contact you promptly to offer an alternative, a replacement from an upcoming batch, or a full refund for the affected item.",
          ],
        },
      ]}
    />
  );
}
