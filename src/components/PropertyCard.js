import Image from "next/image";
import Link from "next/link";
import { photos } from "@/data/photos";
import { site } from "@/data/site";
import { shortRupees } from "@/lib/money";

export function PropertyCard({ property: p, eager }) {
  const name = p.type === "Office" ? "Office" : `${p.type} flat`;
  return (
    <article className="card">
      <Image
        src={photos[p.id]}
        alt=""
        placeholder="blur"
        priority={eager}
        sizes="(max-width: 640px) 92vw, (max-width: 1240px) 46vw, 580px"
      />
      <div className="card-body">
        <h3>
          {name} to {p.deal}
        </h3>
        <p className="card-price">
          <span>From </span>
          {shortRupees(p.price)}
          {p.deal === "rent" && <span> a month</span>}
        </p>
        <div className="card-actions">
          <Link className="button" href={`/contact?for=${p.id}`}>
            Ask about this
            <span className="sr">
              {" "}
              {name} to {p.deal}
            </span>
          </Link>
          <a className="text-link" href={`tel:${site.phone}`}>
            Call
          </a>
        </div>
      </div>
    </article>
  );
}
