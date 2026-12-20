import Link from "next/link";
import { LoanCalculator } from "@/components/LoanCalculator";
import { PropertyCard } from "@/components/PropertyCard";
import { budgets, types } from "@/data/properties";
import { site } from "@/data/site";
import { shortRupees } from "@/lib/money";
import { filterHref, findProperties, readFilters } from "@/lib/search";

export const metadata = {
  title: "Flats and offices to buy or rent",
  description: `Starting prices for 1, 2 and 3 BHK flats and offices to buy or rent in ${site.area}.`,
  alternates: { canonical: "/properties" },
};

function Choice({ filters, change, children }) {
  const next = { ...filters, ...change };
  const on = Object.entries(change).every(([k, v]) => filters[k] === v);
  return (
    <Link href={filterHref(next)} scroll={false} replace aria-current={on ? "true" : undefined}>
      {children}
    </Link>
  );
}

export default async function Properties({ searchParams }) {
  const filters = readFilters(await searchParams);
  const found = findProperties(filters);
  const { deal } = filters;

  return (
    <>
      <div className="wrap page-head">
        <h1>Properties</h1>
        <p>
          Starting prices for each type of property. Call us for the flats and offices available
          today.
        </p>
      </div>

      <div className="wrap">
        <div className="filters" role="group" aria-label="Filters">
          <div className="chips big" role="group" aria-label="Buy or rent">
            <Choice
              filters={filters}
              change={{ deal: "buy", max: deal === "buy" ? filters.max : null }}
            >
              Buy
            </Choice>
            <Choice
              filters={filters}
              change={{ deal: "rent", max: deal === "rent" ? filters.max : null }}
            >
              Rent
            </Choice>
          </div>
          <div className="filter">
            <span id="f-type">Type</span>
            <div className="chips" role="group" aria-labelledby="f-type">
              <Choice filters={filters} change={{ type: null }}>
                Any
              </Choice>
              {types.map((t) => (
                <Choice key={t} filters={filters} change={{ type: t }}>
                  {t}
                </Choice>
              ))}
            </div>
          </div>
          <div className="filter">
            <span id="f-max">{deal === "rent" ? "Rent a month up to" : "Price up to"}</span>
            <div className="chips" role="group" aria-labelledby="f-max">
              <Choice filters={filters} change={{ max: null }}>
                Any
              </Choice>
              {budgets[deal].map((b) => (
                <Choice key={b} filters={filters} change={{ max: b }}>
                  {shortRupees(b)}
                </Choice>
              ))}
            </div>
          </div>
        </div>

        <p className="count" role="status">
          {found.length > 0 &&
            `${found.length} ${found.length === 1 ? "type" : "types"} of property to ${deal}`}
        </p>

        {found.length ? (
          <div className="cards">
            {found.map((p, i) => (
              <PropertyCard key={p.id} property={p} eager={i < 2} />
            ))}
          </div>
        ) : (
          <div className="empty">
            <h2>Nothing on our list starts that low</h2>
            <p>Try a higher price, or call and ask us.</p>
            <div className="form-actions">
              <Link className="button" href={filterHref({ ...filters, max: null })} scroll={false}>
                Show any price
              </Link>
              <a className="button outline" href={`tel:${site.phone}`}>
                Call {site.phoneLabel}
              </a>
            </div>
          </div>
        )}
      </div>

      {deal === "buy" ? (
        <section className="tint after-list">
          <div className="wrap section">
            <h2>What would the loan cost each month?</h2>
            <LoanCalculator />
          </div>
        </section>
      ) : (
        <div className="after-list" />
      )}
    </>
  );
}
