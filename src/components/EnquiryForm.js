"use client";

import { useRef, useState } from "react";
import { Icon } from "./Icon";
import { types } from "@/data/properties";
import { site } from "@/data/site";
import { emailUrl, enquiryErrors, enquiryText, jobText, whatsappUrl } from "@/lib/enquiry";

// Pass `jobs` to turn the property enquiry into a job application.
export function EnquiryForm({ deal, type, jobs }) {
  const form = useRef(null);
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(null);

  // There is no server to store enquiries: the visitor's own WhatsApp or email
  // sends the message, so nothing can get lost on the way.
  function submit(e) {
    e.preventDefault();
    const via = e.nativeEvent.submitter?.value === "email" ? "email" : "whatsapp";
    const values = Object.fromEntries(new FormData(form.current));
    const found = enquiryErrors(values, via);
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) {
      setSent(null);
      form.current.elements[first].focus();
      return;
    }
    const text = jobs ? jobText(values) : enquiryText(values);
    if (via === "email")
      window.location.href = emailUrl(site.email, text, jobs ? "Job application" : undefined);
    else window.open(whatsappUrl(site.phone, text), "_blank", "noopener,noreferrer");
    setSent(via);
  }

  const field = (name) => ({
    id: name,
    name,
    "aria-invalid": Boolean(errors[name]),
    "aria-describedby": errors[name] ? `${name}-error` : undefined,
    onChange: () => errors[name] && setErrors({ ...errors, [name]: undefined }),
  });
  const error = (name) =>
    errors[name] && (
      <p className="error" id={`${name}-error`}>
        {errors[name]}
      </p>
    );

  return (
    <form ref={form} className="form" onSubmit={submit} noValidate>
      <div className="field">
        <label htmlFor="name">Your name</label>
        <input {...field("name")} autoComplete="name" required maxLength={80} />
        {error("name")}
      </div>
      <div className="field">
        <label htmlFor="phone">
          Mobile number <span>(only needed for email)</span>
        </label>
        <input {...field("phone")} type="tel" inputMode="tel" autoComplete="tel" maxLength={20} />
        {error("phone")}
      </div>
      {jobs ? (
        <div className="field">
          <label htmlFor="position">Job you want</label>
          <select id="position" name="position">
            <option value="">Any job</option>
            {jobs.map((j) => (
              <option key={j}>{j}</option>
            ))}
          </select>
        </div>
      ) : (
        <>
          <div className="field half">
            <label htmlFor="deal">I want to</label>
            <select id="deal" name="deal" defaultValue={deal}>
              <option value="buy">Buy</option>
              <option value="rent">Rent</option>
              <option value="sell">Sell or let out</option>
            </select>
          </div>
          <div className="field half">
            <label htmlFor="type">Type of property</label>
            <select id="type" name="type" defaultValue={type}>
              <option value="">Not sure yet</option>
              {types.map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>
          </div>
        </>
      )}
      <div className="field">
        <label htmlFor="message">
          Anything else? <span>(optional)</span>
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          maxLength={1000}
          placeholder={
            jobs ? "Your experience, and when you can start" : "Budget, area, when you want to move"
          }
        />
      </div>
      <div className="form-actions">
        <button className="button" value="whatsapp">
          <Icon name="whatsapp" />
          Send on WhatsApp
        </button>
        <button className="button outline" value="email">
          Send by email
        </button>
      </div>
      <p className="form-status" role="status">
        {sent &&
          `Your message is ready in ${sent === "email" ? "your email app" : "WhatsApp"}. Press send there to finish. If nothing opened, call ${site.phoneLabel}.`}
      </p>
    </form>
  );
}
