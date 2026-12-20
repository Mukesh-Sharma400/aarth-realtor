import assert from "node:assert/strict";
import test from "node:test";
import {
  emailUrl,
  enquiryErrors,
  enquiryText,
  indianMobile,
  jobText,
  whatsappUrl,
} from "../src/lib/enquiry.js";
import { monthlyPayment, rupees, shortRupees } from "../src/lib/money.js";
import { filterHref, findProperties, readFilters } from "../src/lib/search.js";

test("prices read the Indian way", () => {
  assert.equal(shortRupees(4000000), "₹40 lakh");
  assert.equal(shortRupees(10000000), "₹1 crore");
  assert.equal(shortRupees(12500000), "₹1.25 crore");
  assert.equal(shortRupees(9999999), "₹1 crore");
  assert.equal(shortRupees(17000), "₹17,000");
  assert.equal(rupees(4000000), "₹40,00,000");
});

test("loan payment matches the standard formula", () => {
  assert.equal(Math.round(monthlyPayment({ loan: 3200000, yearlyRate: 8.5, years: 20 })), 27770);
  assert.equal(monthlyPayment({ loan: 120000, yearlyRate: 0, years: 1 }), 10000);
  assert.equal(monthlyPayment({ loan: 0, yearlyRate: 8, years: 20 }), 0);
});

test("filters come from the address, and unknown values are ignored", () => {
  assert.deepEqual(readFilters({}), { deal: "buy", type: null, max: null });
  assert.deepEqual(readFilters({ deal: "rent", type: "1-bhk", max: "20000" }), {
    deal: "rent",
    type: "1 BHK",
    max: 20000,
  });
  assert.deepEqual(readFilters({ deal: "x", type: ["2-bhk", "y"], max: "20000" }), {
    deal: "buy",
    type: "2 BHK",
    max: null,
  });
});

test("buying and renting are never mixed", () => {
  assert.equal(findProperties(readFilters({ deal: "rent" })).length, 4);
  const cheap = findProperties(readFilters({ deal: "rent", max: "20000" }));
  assert.deepEqual(
    cheap.map((p) => p.id),
    ["rent-1-bhk", "rent-office"],
  );
  assert.equal(
    findProperties(readFilters({ deal: "buy", type: "office", max: "5000000" })).length,
    0,
  );
});

test("a filter link reads back as the same filter", () => {
  const f = { deal: "rent", type: "3 BHK", max: 100000 };
  const q = new URL(filterHref(f), "http://x").searchParams;
  assert.deepEqual(readFilters(Object.fromEntries(q)), f);
});

test("phone numbers in the usual Indian forms are accepted", () => {
  for (const n of ["9876543210", "98765 43210", "+91-98765 43210", "919876543210", "098765-43210"])
    assert.equal(indianMobile(n), "9876543210", n);
  for (const n of ["", "12345", "1234567890", "98765432101", "abcdefghij"])
    assert.equal(indianMobile(n), null, n);
});

test("short names are fine, and email needs a number", () => {
  assert.deepEqual(enquiryErrors({ name: "Raj", phone: "" }, "whatsapp"), {});
  assert.ok(enquiryErrors({ name: "  ", phone: "" }, "whatsapp").name);
  assert.ok(enquiryErrors({ name: "Raj", phone: "" }, "email").phone);
  assert.ok(enquiryErrors({ name: "Raj", phone: "123" }, "whatsapp").phone);
});

test("the message carries what was typed", () => {
  const text = enquiryText({
    name: " Raj  K ",
    phone: "98765 43210",
    deal: "rent",
    type: "2 BHK",
    message: "Near station & school",
  });
  assert.equal(
    text,
    "Hello Aarth Realtor, I'm Raj K.\nI'm looking for a 2 BHK flat to rent.\nNear station & school\nMy number: +91 9876543210",
  );
  const url = new URL(whatsappUrl("+918976630666", text));
  assert.equal(url.pathname, "/918976630666");
  assert.equal(url.searchParams.get("text"), text);
  assert.match(emailUrl("a@b.c", "x\ny & z"), /body=x%0D%0Ay%20%26%20z$/);
});

test("a job application names the job", () => {
  assert.equal(
    jobText({ name: "Asha", phone: "9876543210", position: "Pre-sales" }),
    "Hello Aarth Realtor, I'm Asha.\nI'd like to apply for this job: Pre-sales.\nMy number: +91 9876543210",
  );
  assert.match(jobText({ name: "Asha", position: "" }), /work with you/);
  assert.match(emailUrl("a@b.c", "x", "Job application"), /subject=Job%20application/);
});
