import type { Metadata } from "next";
import { InfoPage } from "@/components/InfoPage";

export const metadata: Metadata = {
  title: "Shipping & Delivery",
  description:
    "Shipping and delivery information for House of Nooranaa orders.",
};

export default function ShippingPage() {
  return (
    <InfoPage
      eyebrow="Customer Care"
      title="Shipping & Delivery"
      sections={[
        {
          heading: "Where We Ship",
          paragraphs: [
            "House of Nooranaa ships across India and to selected international destinations. During checkout you will choose your delivery country first — shipping options are then shown for that destination only.",
          ],
        },
        {
          heading: "Shipping Charges",
          paragraphs: [
            "Shipping charges depend on your delivery country and the method you select at checkout. The exact charge is always shown in your order summary before you pay — there are no surprise fees added afterwards.",
          ],
          bullets: [
            "India — Standard and Express options at checkout",
            "International — Standard and Express options at checkout",
            "Final charges are confirmed in your order summary and confirmation",
          ],
        },
        {
          heading: "Delivery Timelines",
          paragraphs: [
            "Orders are prepared and dispatched after payment confirmation. Delivery estimates range by destination and method and will be shared with your confirmation once live dispatch begins; if anything about your order changes, we will contact you at the email or phone number provided at checkout.",
          ],
        },
        {
          heading: "International Duties (DDU)",
          paragraphs: [
            "International orders are delivered on DDU (Delivered Duty Unpaid) terms. Applicable import duties and taxes may be payable by the recipient in the delivery country, in addition to the shipping charge shown at checkout.",
          ],
        },
        {
          heading: "Tracking Your Order",
          paragraphs: [
            "Use our Track Order page with your order reference and access token to see your payment and delivery status. Shipment tracking details will appear there once your order has been dispatched.",
          ],
        },
      ]}
    />
  );
}
