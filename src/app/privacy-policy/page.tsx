import type { Metadata } from "next";
import { InfoPage } from "@/components/InfoPage";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How House of Nooranaa handles your personal information.",
};

export default function PrivacyPolicyPage() {
  return (
    <InfoPage
      eyebrow="Information"
      title="Privacy Policy"
      sections={[
        {
          heading: "Information We Collect",
          paragraphs: [
            "When you place an order or create an account, we collect the details needed to process and deliver it: your name, email address, phone number, delivery address and order details. Payment is processed by our payment providers — full card details never reach our servers.",
          ],
        },
        {
          heading: "How We Use Your Information",
          bullets: [
            "To process, confirm and deliver your orders",
            "To communicate about your order, delivery and returns",
            "To respond to enquiries you send us",
            "To improve our store, products and customer experience",
          ],
        },
        {
          heading: "What We Never Do",
          paragraphs: [
            "We never sell your personal information. We do not store passwords or card details in your browser, and account credentials are handled securely by our authentication provider.",
          ],
        },
        {
          heading: "Cookies and Local Storage",
          paragraphs: [
            "This website uses browser storage to remember your bag, wishlist and demo sign-in state so the shopping experience survives a page refresh. These stay on your device and are not used to track you across other websites.",
          ],
        },
        {
          heading: "Your Choices",
          paragraphs: [
            "You may shop as a guest without an account, and you may contact us at any time to ask what information we hold about you, or to request its correction or deletion. Write to hello@nooranaa.com and we will help.",
          ],
        },
      ]}
    />
  );
}
