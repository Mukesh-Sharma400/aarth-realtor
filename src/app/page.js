import Link from "next/link";
import { Icon } from "@/components/Icon";
import { LoanCalculator } from "@/components/LoanCalculator";
import { PropertyCard } from "@/components/PropertyCard";
import { RateBoard } from "@/components/RateBoard";
import { properties } from "@/data/properties";
import { reviews, services, site, strengths } from "@/data/site";
import { whatsappUrl } from "@/lib/enquiry";

export const metadata = { alternates: { canonical: "/" } };

const featured = ["buy-2-bhk", "buy-1-bhk", "rent-1-bhk", "rent-office"].map((id) =>
  properties.find((p) => p.id === id),
);

export default function Home() {
  return (
    <>
      <div className="hero">
        <div className="wrap hero-grid">
          <div>
            <h1>Buy or rent in Navi Mumbai</h1>
            <p>
              Flats and offices at honest prices, from people who have worked in this market for{" "}
              {site.experience}. Visit our shop in Ulwe, or just call.
            </p>
            <div className="hero-actions">
              <a className="button white" href={`tel:${site.phone}`}>
                <Icon name="phone" />
                Call {site.phoneLabel}
              </a>
              <a
                className="button ghost"
                href={whatsappUrl(site.phone)}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Icon name="whatsapp" />
                WhatsApp
              </a>
            </div>
          </div>
          <RateBoard />
        </div>
      </div>

      <section className="wrap section">
        <div className="section-head">
          <h2>Homes and offices</h2>
          <Link className="text-link" href="/properties">
            See all properties
          </Link>
        </div>
        <div className="cards">
          {featured.map((p) => (
            <PropertyCard key={p.id} property={p} />
          ))}
        </div>
      </section>

      <section className="tint">
        <div className="wrap section">
          <h2>What would the loan cost each month?</h2>
          <LoanCalculator />
        </div>
      </section>

      <section className="wrap section split">
        <h2>What we can do for you</h2>
        <div>
          <dl className="strengths">
            {strengths.map((s) => (
              <div key={s.title}>
                <dt>{s.title}</dt>
                <dd>{s.text}</dd>
              </div>
            ))}
          </dl>
          <p className="also">Also: {services.slice(3).join(", ").toLowerCase()}.</p>
        </div>
      </section>

      <section className="wrap section reviews-section">
        <h2>What clients say</h2>
        <div className="reviews">
          {reviews.map((r) => (
            <figure key={r.name}>
              <blockquote>{r.text}</blockquote>
              <figcaption>
                {r.name}
                <span>, {r.role.toLowerCase()}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="closing">
        <div className="wrap">
          <h2>Tell us what you are looking for</h2>
          <p>We will help you from the first visit until you have the keys.</p>
          <Link className="button white" href="/contact">
            Send an enquiry
          </Link>
        </div>
      </section>
    </>
  );
}
