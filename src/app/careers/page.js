import { EnquiryForm } from "@/components/EnquiryForm";
import { jobs, site } from "@/data/site";

export const metadata = {
  title: "Careers",
  description: `Sales, sourcing and customer jobs at ${site.name} in ${site.area}.`,
  alternates: { canonical: "/careers" },
};

const reasons = [
  "Training from experienced people",
  "A team that works together",
  "Full knowledge of the local market",
  "Room to grow",
  "Contacts across the industry",
  "Extra pay for good results",
];

export default function Careers() {
  return (
    <div className="wrap contact">
      <div>
        <h1>Work with us</h1>
        <p className="lead">
          We are always looking for people who enjoy selling homes and looking after clients.
        </p>
        <EnquiryForm jobs={jobs} />
      </div>
      <aside>
        <h2>Jobs we hire for</h2>
        <ul className="plain-list">
          {jobs.map((j) => (
            <li key={j}>{j}</li>
          ))}
        </ul>
        <h2 className="second">What you get</h2>
        <ul className="plain-list">
          {reasons.map((r) => (
            <li key={r}>{r}</li>
          ))}
        </ul>
      </aside>
    </div>
  );
}
