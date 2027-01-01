import type { Metadata } from "next";
import { InfoPage } from "@/components/InfoPage";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "The terms that apply to shopping with House of Nooranaa.",
};

export default function TermsPage() {
  return (
    <InfoPage
      eyebrow="Information"
      title="Terms & Conditions"
      sections={[
        {
          heading: "Welcome to House of Nooranaa",
          paragraphs: [
            "By browsing this website or placing an order, you agree to these terms. House of Nooranaa is operated by HN Luxury Designs. If you do not agree with any part of these terms, please do not use the website to place an order.",
          ],
        },
        {
          heading: "Products and Prices",
          paragraphs: [
            "We work hard to describe every piece accurately, including photographs, colours and dimensions. Minor variations in colour may occur depending on your screen. Prices are shown in the currency of your delivery country at checkout, and the amount confirmed at checkout is the amount charged.",
          ],
        },
        {
          heading: "Orders and Payment",
          paragraphs: [
            "An order is only confirmed once payment is verified by our payment provider. If payment cannot be verified, the order will not be treated as paid and we will contact you. We may cancel an order if an item becomes unavailable or details cannot be verified.",
          ],
        },
        {
          heading: "Accounts",
          paragraphs: [
            "Accounts are optional — guest checkout always remains available. If you create an account, please keep your sign-in details safe and let us know immediately if you suspect unauthorised access.",
          ],
        },
        {
          heading: "Intellectual Property",
          paragraphs: [
            "All photography, text and design on this website belong to House of Nooranaa (HN Luxury Designs) unless stated otherwise. Please do not reuse our images or copy without permission.",
          ],
        },
        {
          heading: "Contact",
          paragraphs: [
            "Questions about these terms? Write to hello@nooranaa.com or call +91 93157 03428.",
          ],
        },
      ]}
    />
  );
}
