import type { Metadata } from "next";
import { ContactPageContent } from "@/components/contact/ContactPageContent";

export const metadata: Metadata = {
  title: { absolute: "Contact Us | House of Nooranaa" },
  description:
    "Get in touch with House of Nooranaa for jewellery enquiries, order assistance and customer support. We're here to help you with your Nooranaa experience.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return <ContactPageContent />;
}
