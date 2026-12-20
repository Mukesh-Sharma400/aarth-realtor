import Image from "next/image";
import Link from "next/link";
import { director, services, site, team } from "@/data/site";
import tushar from "@/images/tushar-khatri.webp";

export const metadata = {
  title: "About us",
  description: `${site.name} has ${site.experience} of experience in homes, offices and property investment across ${site.area}.`,
  alternates: { canonical: "/about" },
};

const values = [
  ["We tell you everything", "The price, the paperwork and the problems. No surprises later."],
  ["We listen first", "We look at what you need and can afford before we suggest a property."],
  ["We know the builders", "We work with active, reliable developers who keep their promises."],
  ["We stay with you", "From the first visit until the deal is done, and after it."],
];

export default function About() {
  return (
    <>
      <div className="wrap page-head">
        <h1>Over 30 years in Navi Mumbai property</h1>
        <p>
          We help families, businesses and investors find the right place in Navi Mumbai, and we are
          open with them at every step.
        </p>
      </div>

      <section>
        <div className="wrap director">
          <Image
            src={tushar}
            alt={director.name}
            placeholder="blur"
            sizes="(max-width: 860px) 92vw, 480px"
            priority
          />
          <div>
            <p className="lead">
              {director.name} leads Aarth Realtor. The team looks closely at what you need, then
              guides you to the right property or investment in Navi Mumbai.
            </p>
            <p className="who">
              <strong>{director.name}</strong>
              <br />
              {director.role}
            </p>
          </div>
        </div>
      </section>

      <section className="wrap section split">
        <h2>How we work</h2>
        <dl className="values">
          {values.map(([t, d]) => (
            <div key={t}>
              <dt>{t}</dt>
              <dd>{d}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="wrap section split last">
        <h2>The team</h2>
        <ul className="team">
          {[director, ...team].map((m) => (
            <li key={m.name}>
              <strong>{m.name}</strong>
              <span>{m.role}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="wrap section split last">
        <h2>Services</h2>
        <div>
          <ul className="services">
            {services.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
          <Link className="button" href="/contact">
            Send an enquiry
          </Link>
        </div>
      </section>
    </>
  );
}
