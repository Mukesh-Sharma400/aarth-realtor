import { budgets, properties, types } from "../data/properties.js";

export const typeSlug = (type) => type.toLowerCase().replace(/\s+/g, "-");

const one = (v) => (Array.isArray(v) ? v[0] : v);

// Reads filters from the address and ignores anything it doesn't know.
export function readFilters(params = {}) {
  const deal = one(params.deal) === "rent" ? "rent" : "buy";
  const type = types.find((t) => typeSlug(t) === one(params.type)) ?? null;
  const max = budgets[deal].find((b) => String(b) === one(params.max)) ?? null;
  return { deal, type, max };
}

export const findProperties = ({ deal, type, max }) =>
  properties.filter(
    (p) => p.deal === deal && (!type || p.type === type) && (!max || p.price <= max),
  );

export function filterHref({ deal, type, max }) {
  const q = new URLSearchParams({ deal });
  if (type) q.set("type", typeSlug(type));
  if (max) q.set("max", String(max));
  return `/properties?${q}`;
}
