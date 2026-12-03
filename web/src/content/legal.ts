import { productPolicies } from "./policies";

// DRAFT LEGAL TEXT: describes how the website works today. Lisam (ideally with a lawyer)
// must review and approve it before launch.
export type LegalSection = { id: string; title: string; body?: string[]; list?: string[] };

export const legalUpdated = "December 2026";

export const privacySections: LegalSection[] = [
  {
    id: "who-we-are",
    title: "Who we are",
    body: ["Lisam Biomedicals supplies IVF equipment, consumables and culture media, and provides training, laboratory setup and maintenance. This policy explains what we collect through this website, why we collect it and the choices you have."],
  },
  {
    id: "what-we-collect",
    title: "What we collect",
    body: ["We collect the details you choose to give us, and a small amount of technical information needed to keep the site safe."],
    list: [
      "Account details: your name, email address, phone number and organisation. Your password is stored only in a scrambled form that we cannot read.",
      "Order details: the items you buy, delivery address, delivery notes, payment reference and order progress.",
      "Bookings and messages: the information you type into our booking and contact forms.",
      "Technical details: your IP address and browser type with some form submissions, used to limit spam and misuse.",
    ],
  },
  {
    id: "how-we-use-it",
    title: "How we use it",
    list: [
      "To process, deliver and support your orders.",
      "To arrange appointments and reply to your questions.",
      "To send emails about your account, bookings and orders.",
      "To protect the website against fraud and abuse.",
      "To meet our legal, tax and record keeping duties.",
    ],
  },
  {
    id: "payments",
    title: "Payments",
    body: ["Payments are handled by Paystack on its own secure pages. Your card and bank details go directly to Paystack, and we never see or store them. We receive confirmation of the amount and a payment reference. Paystack processes your information under its own privacy policy."],
  },
  {
    id: "sharing",
    title: "Who we share it with",
    body: ["We do not sell your information. We share only what is needed with the services that help us run the business, such as our payment provider, our website and email hosts, and the couriers who deliver your order. We may also disclose information where the law requires it."],
  },
  {
    id: "cookies",
    title: "Cookies and browser storage",
    body: ["When you sign in we set one essential cookie that keeps you signed in for up to 30 days. Your shopping cart is saved in your own browser so it is still there when you return. We do not use advertising or tracking cookies."],
  },
  {
    id: "keeping-it",
    title: "Keeping your information safe",
    body: ["We limit who can access customer information and protect accounts with secure sign in. We keep information only as long as we need it for the purposes above or as the law requires."],
  },
  {
    id: "your-rights",
    title: "Your rights",
    body: ["Under the Nigeria Data Protection Act 2023 you may ask to see the information we hold about you, correct it, delete it or object to how we use it. Contact us and we will respond. If you are not satisfied, you may complain to the Nigeria Data Protection Commission."],
  },
];

export const termsSections: LegalSection[] = [
  {
    id: "using-the-site",
    title: "Using this website",
    body: ["These terms apply when you browse this website, create an account, place an order or request an appointment. If you do not agree with them, please do not use these services."],
  },
  {
    id: "accounts",
    title: "Your account",
    body: ["Please give accurate details and keep your password private. You are responsible for activity on your account, so tell us promptly if you think someone else has used it."],
  },
  {
    id: "products",
    title: "Products and professional use",
    body: ["Our products are intended for use by qualified laboratory and clinical professionals. You are responsible for choosing items suited to your work, following the manufacturer's instructions and storage conditions, and holding any licence or approval your activity requires. Photographs are for guidance and packaging may differ."],
  },
  {
    id: "prices",
    title: "Prices and payment",
    body: ["Prices are shown in naira. The delivery fee is added at checkout before you pay. Some equipment is sold by quotation. An order is confirmed once we receive full payment through Paystack or under an invoice we have agreed with you. If an item was listed at a wrong price or cannot be supplied, we will tell you and refund any payment for it."],
  },
  {
    id: "appointments",
    title: "Appointments, training and services",
    body: ["A booking request is not confirmed until we reply to agree the date and time. Fees, scope and conditions for training, consultation, laboratory setup and maintenance are set out in the quotation or agreement we give you."],
  },
  {
    id: "delivery",
    title: "Delivery, returns and cancellations",
    body: ["Delivery, returns and cancellations follow our shipping and returns policy, which forms part of these terms."],
  },
  {
    id: "content",
    title: "Content and liability",
    body: [
      "The text, design and branding on this site belong to Lisam Biomedicals or are used with permission. Please do not copy them without asking.",
      "Information on this website is general and is not medical advice. To the extent the law allows, we are not liable for indirect losses arising from use of the site. Nothing in these terms limits rights you have under Nigerian consumer protection law.",
    ],
  },
  {
    id: "law",
    title: "Changes and governing law",
    body: ["We may update these terms from time to time. The version in force when you place an order applies to that order. These terms are governed by the laws of the Federal Republic of Nigeria."],
  },
];

const [shipping, returns, cancellations] = productPolicies;

export const shippingSections: LegalSection[] = [
  { id: "delivery", title: "Delivery", body: [shipping.body] },
  {
    id: "fees",
    title: "Delivery fees",
    body: ["The fee depends on the delivery state and is shown at checkout before you pay. For delivery outside Nigeria, contact us for a quotation."],
  },
  {
    id: "tracking",
    title: "Tracking your order",
    body: ["Sign in and open Track a shipment to follow your order from payment to delivery. We also email you when we update it, including courier details where they are available."],
  },
  {
    id: "on-order",
    title: "Items on order",
    body: ["Items marked as on order cannot be paid for online. Ask us for a proforma invoice and we will confirm the expected delivery date."],
  },
  { id: "returns", title: "Returns and refunds", body: [returns.body] },
  { id: "cancellations", title: "Cancellations", body: [cancellations.body] },
];
