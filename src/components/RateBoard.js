"use client";

import Link from "next/link";
import { useState } from "react";
import { properties } from "@/data/properties";
import { shortRupees } from "@/lib/money";
import { filterHref } from "@/lib/search";

const deals = [
  ["buy", "Buy"],
  ["rent", "Rent"],
];

export function RateBoard() {
  const [deal, setDeal] = useState("buy");
  return (
    <section className="board" aria-labelledby="board-title">
      <div className="board-top">
        <h2 id="board-title">Prices start from</h2>
        <div className="switch" role="group" aria-label="Buy or rent">
          {deals.map(([id, label]) => (
            <button key={id} type="button" aria-pressed={deal === id} onClick={() => setDeal(id)}>
              {label}
            </button>
          ))}
        </div>
      </div>
      <ul>
        {properties
          .filter((p) => p.deal === deal)
          .map((p) => (
            <li key={p.id}>
              <Link href={filterHref(p)}>
                <span>{p.type}</span>
                <strong>
                  {shortRupees(p.price)}
                  {deal === "rent" && <small> a month</small>}
                </strong>
              </Link>
            </li>
          ))}
      </ul>
    </section>
  );
}
