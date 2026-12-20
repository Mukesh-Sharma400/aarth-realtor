import { site } from "@/data/site";

export const metadata = {
  title: "Terms and conditions",
  description: `The terms for using the ${site.name} website and services.`,
  alternates: { canonical: "/terms-and-conditions" },
};

const terms = [
  [
    "Services",
    "We provide real estate services including property listings, marketing, buyer and seller representation, and consulting, subject to availability and written agreements.",
  ],
  [
    "Property listings",
    "All property information, including pricing and availability, is provided for general informational purposes only and may change without notice.",
  ],
  [
    "No professional advice",
    "Information on this website does not constitute legal, financial, or investment advice. Clients should seek independent professional guidance.",
  ],
  [
    "Client responsibilities",
    "Clients agree to provide accurate information and cooperate throughout the buying, selling, or leasing process.",
  ],
  [
    "Fees and commissions",
    "Our commission structure will be outlined in written agreements. We may charge up to 1% commission from both the buyer and the seller unless otherwise agreed in writing.",
  ],
  [
    "Intellectual property",
    "All website content, including text, images, and branding, is our property and may not be reproduced without permission.",
  ],
  [
    "Limitation of liability",
    "We are not liable for any direct or indirect losses arising from the use of our website or services, except as required by law.",
  ],
  [
    "Third-party links",
    "We are not responsible for the content or practices of third-party websites linked from our site.",
  ],
  [
    "Privacy",
    "This website does not store what you type in the enquiry form. The form opens your own WhatsApp or email app, and your message is sent from there.",
  ],
  [
    "Changes to terms",
    "We reserve the right to update these Terms and Conditions at any time. Continued use of our services indicates acceptance.",
  ],
  [
    "Governing law",
    "These Terms and Conditions are governed by the applicable laws of your state or country.",
  ],
];

export default function Terms() {
  return (
    <div className="wrap terms">
      <h1>Terms and conditions</h1>
      <p className="lead">By using this website or our services, you agree to these terms.</p>
      {terms.map(([t, d]) => (
        <section key={t}>
          <h2>{t}</h2>
          <p>{d}</p>
        </section>
      ))}
    </div>
  );
}
