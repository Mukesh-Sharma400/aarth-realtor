import { EnquiryForm } from "@/components/EnquiryForm";
import { properties } from "@/data/properties";
import { mapUrl, site } from "@/data/site";

export const metadata = {
  title: "Contact us",
  description: `Call, WhatsApp or visit ${site.name} in Ulwe, ${site.area}.`,
  alternates: { canonical: "/contact" },
};

export default async function Contact({ searchParams }) {
  const { for: id } = await searchParams;
  const wanted = properties.find((p) => p.id === id);

  return (
    <div className="wrap contact">
      <div>
        <h1>Tell us what you are looking for</h1>
        <p className="lead">Your message opens in WhatsApp or your email app, ready to send.</p>
        <EnquiryForm key={wanted?.id} deal={wanted?.deal ?? "buy"} type={wanted?.type ?? ""} />
      </div>
      <aside className="visit">
        <h2>Call or visit</h2>
        <p className="visit-phone">
          <a href={`tel:${site.phone}`}>{site.phoneLabel}</a>
        </p>
        <p>
          <a href={`mailto:${site.email}`}>{site.email}</a>
        </p>
        <address>
          {site.address.lines.map((l) => (
            <span key={l}>{l}</span>
          ))}
        </address>
        <a className="button white" href={mapUrl} target="_blank" rel="noopener noreferrer">
          Open in Google Maps
        </a>
      </aside>
    </div>
  );
}
