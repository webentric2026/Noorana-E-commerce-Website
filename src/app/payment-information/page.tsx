import type { Metadata } from "next";
import { InfoPage } from "@/components/InfoPage";

export const metadata: Metadata = {
  title: "Payment Information",
  description:
    "Payment methods and security information for House of Nooranaa.",
};

export default function PaymentInformationPage() {
  return (
    <InfoPage
      eyebrow="Customer Care"
      title="Payment Information"
      sections={[
        {
          heading: "Payment Methods We Accept",
          bullets: [
            "Deliveries within India — Razorpay (cards, UPI, net banking and wallets)",
            "International deliveries — PayPal Business",
          ],
          paragraphs: [
            "The available payment method is selected automatically from your delivery country during checkout, so you only ever see the options that apply to your order.",
          ],
        },
        {
          heading: "How Payment Works",
          paragraphs: [
            "When you place your order, your payment is initiated securely with the payment provider. Your order is only confirmed as paid once the provider verifies the payment — reaching a confirmation page alone never marks an order as paid.",
          ],
        },
        {
          heading: "Security",
          paragraphs: [
            "Payments are processed on the provider's secure pages. House of Nooranaa never sees or stores your full card details, and sensitive payment credentials are never stored in your browser.",
          ],
        },
        {
          heading: "Prices and Currency",
          paragraphs: [
            "Prices are set by House of Nooranaa for each market and shown in the currency of your delivery country. We do not convert prices using live exchange rates, and the amount you confirm at checkout is the amount charged.",
          ],
        },
        {
          heading: "If a Payment Fails or Is Cancelled",
          paragraphs: [
            "If a payment fails or is cancelled, your order will not be confirmed as paid and you can safely try again from the payment step — we won't create a duplicate order for a retry.",
          ],
        },
      ]}
    />
  );
}
