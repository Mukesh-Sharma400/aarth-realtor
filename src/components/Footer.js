import Link from "next/link";
import { mapUrl, pages, site } from "@/data/site";
import { whatsappUrl } from "@/lib/enquiry";

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-grid">
        <div>
          <p className="footer-name">{site.name}</p>
          <p>{site.parent}</p>
        </div>
        <address>
          {site.address.lines.map((l) => (
            <span key={l}>{l}</span>
          ))}
          <a href={mapUrl} target="_blank" rel="noopener noreferrer">
            Open in Google Maps
          </a>
        </address>
        <ul>
          <li>
            <a href={`tel:${site.phone}`}>{site.phoneLabel}</a>
          </li>
          <li>
            <a href={`mailto:${site.email}`}>{site.email}</a>
          </li>
          <li>
            <a href={whatsappUrl(site.phone)} target="_blank" rel="noopener noreferrer">
              WhatsApp
            </a>
          </li>
          <li>
            <a href={site.instagram} target="_blank" rel="noopener noreferrer">
              Instagram
            </a>
          </li>
          <li>
            <a href={site.facebook} target="_blank" rel="noopener noreferrer">
              Facebook
            </a>
          </li>
        </ul>
        <ul>
          {pages.map((p) => (
            <li key={p.href}>
              <Link href={p.href}>{p.label}</Link>
            </li>
          ))}
          <li>
            <Link href="/terms-and-conditions">Terms and conditions</Link>
          </li>
        </ul>
      </div>
      <div className="wrap footer-end">
        <p>
          © {new Date().getFullYear()} {site.name}
        </p>
        <p>
          Designed and developed by{" "}
          <a href="https://mukesh-sharma.vercel.app/" target="_blank" rel="noopener">
            Mukesh Sharma
          </a>
          {" and "}
          <a href="https://nitin-prajapati.vercel.app" target="_blank" rel="noopener">
            Nitin Prajapati
          </a>
        </p>
      </div>
    </footer>
  );
}
