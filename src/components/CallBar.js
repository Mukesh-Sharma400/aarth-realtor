import { Icon } from "./Icon";
import { site } from "@/data/site";
import { whatsappUrl } from "@/lib/enquiry";

// Call and WhatsApp stay within thumb reach on phones.
export function CallBar() {
  return (
    <div className="call-bar">
      <a href={`tel:${site.phone}`}>
        <Icon name="phone" />
        Call
      </a>
      <a href={whatsappUrl(site.phone)} target="_blank" rel="noopener noreferrer">
        <Icon name="whatsapp" />
        WhatsApp
      </a>
    </div>
  );
}
