import type { FaqItem } from "@/components/ui/Faq";

// Answers describe how the website works. Lisam should review them before launch.
export const faqGroups: { id: string; title: string; items: FaqItem[] }[] = [
  {
    id: "ordering",
    title: "Ordering and payment",
    items: [
      { q: "Do I need an account to buy?", a: "Yes. An account keeps your orders, delivery progress and appointments together. You can add items to your cart first and sign in when you check out." },
      { q: "How can I pay?", a: "Online orders are paid through Paystack, by card or the other options Paystack offers at the time. Your card details go straight to Paystack and are never stored by us." },
      { q: "Can my clinic pay against an invoice?", a: "Yes. Send us a proforma invoice request from the cart or the contact page and tell us what you need." },
      { q: "My payment did not go through. What should I do?", a: "Your order is saved under My orders, where you can try again. If your account was debited but the order still shows as awaiting payment, contact us before paying a second time." },
    ],
  },
  {
    id: "delivery",
    title: "Delivery and returns",
    items: [
      { q: "Where do you deliver?", a: "We deliver across Nigeria through checkout. International orders are quoted individually, so please contact us." },
      { q: "How do I track my order?", a: "Sign in and open Track a shipment. You will see each stage of your order and the courier details once it is dispatched." },
      { q: "What if something arrives damaged?", a: "Tell us within 48 hours of delivery and we will arrange a replacement or a full refund. Our shipping and returns page explains the conditions." },
    ],
  },
  {
    id: "services",
    title: "Training, services and appointments",
    items: [
      { q: "How do I book a consultation or demonstration?", a: "Use Book a consultation, choose what you need and suggest a weekday and time. We will reply to confirm." },
      { q: "Do you train embryologists?", a: "Yes. We offer hands-on training in areas such as ICSI, vitrification and embryo culture. The training page has the details." },
      { q: "Can you set up or maintain our laboratory?", a: "Yes. We help with lab design, equipment supply, installation and maintenance. Book a consultation so we can understand your space and plans." },
      { q: "Do you work with companies outside Nigeria?", a: "Yes. We partner with manufacturers and organisations at home and abroad, and we handle import and export." },
    ],
  },
];
