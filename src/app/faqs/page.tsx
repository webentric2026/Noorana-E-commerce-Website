import type { Metadata } from "next";
import { InfoPage } from "@/components/InfoPage";

export const metadata: Metadata = {
  title: "FAQs",
  description:
    "Frequently asked questions about House of Nooranaa jewellery, orders and delivery.",
};

export default function FaqsPage() {
  return (
    <InfoPage
      eyebrow="Customer Care"
      title="Frequently Asked Questions"
      sections={[
        {
          heading: "How do I place an order?",
          paragraphs: [
            "Browse the collection, add the pieces you love to your bag and proceed to checkout as a guest — no account is required. You will be asked for your contact details, delivery address and payment method, and your order summary will be shown at every step.",
          ],
        },
        {
          heading: "Where do you deliver?",
          paragraphs: [
            "We ship across India and to selected international destinations. Shipping charges are calculated during checkout based on your delivery country, and international orders are delivered on DDU (Delivered Duty Unpaid) terms.",
          ],
        },
        {
          heading: "How can I track my order?",
          paragraphs: [
            "Use the Track Order page with your order reference and the access token shown on your confirmation. Your payment status, delivery status and items will be shown there without needing an account.",
          ],
        },
        {
          heading: "What payment methods do you accept?",
          paragraphs: [
            "For deliveries within India we use Razorpay (cards, UPI and net banking). For international deliveries we use PayPal Business. The available method is selected automatically from your delivery country at checkout.",
          ],
        },
        {
          heading: "Can I return or exchange a piece?",
          paragraphs: [
            "Yes — eligible, unworn pieces in their original condition can be returned or exchanged. See our Returns & Refunds page for the current demo guidance, or contact us and we will help you arrange it.",
          ],
        },
        {
          heading: "How do I care for my jewellery?",
          paragraphs: [
            "Store each piece separately in a soft pouch, keep it away from perfume and moisture, and wipe it gently with a dry cloth after wearing. Our Jewellery Care Guide has the full routine we recommend.",
          ],
        },
        {
          heading: "Still need help?",
          paragraphs: [
            "Write to hello@nooranaa.com or call +91 93157 03428 and our team will be happy to assist you with orders, sizing, care or anything else.",
          ],
        },
      ]}
    />
  );
}
