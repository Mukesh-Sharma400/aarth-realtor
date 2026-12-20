"use client";

import { useState } from "react";
import { properties } from "@/data/properties";
import { monthlyPayment, rupees, shortRupees } from "@/lib/money";

const homes = properties.filter((p) => p.deal === "buy");

function Slider({ id, label, value, shown, set, ...range }) {
  return (
    <div className="slider">
      <label htmlFor={id}>{label}</label>
      <output htmlFor={id}>{shown}</output>
      <input
        id={id}
        type="range"
        value={value}
        aria-valuetext={shown}
        onChange={(e) => set(Number(e.target.value))}
        {...range}
      />
    </div>
  );
}

export function LoanCalculator() {
  const [price, setPrice] = useState(homes[0].price);
  const [down, setDown] = useState(20);
  const [rate, setRate] = useState(8.5);
  const [years, setYears] = useState(20);
  const loan = price * (1 - down / 100);
  const month = monthlyPayment({ loan, yearlyRate: rate, years });

  return (
    <div className="loan">
      <div className="loan-controls">
        <fieldset>
          <legend>Start from a price on our list</legend>
          <div className="chips">
            {homes.map((h) => (
              <button
                key={h.id}
                type="button"
                aria-pressed={price === h.price}
                onClick={() => setPrice(h.price)}
              >
                {h.type}
              </button>
            ))}
          </div>
        </fieldset>
        <Slider
          id="price"
          label="Price"
          value={price}
          shown={shortRupees(price)}
          set={setPrice}
          min={2000000}
          max={30000000}
          step={100000}
        />
        <Slider
          id="down"
          label="You pay first"
          value={down}
          shown={`${down}% (${shortRupees((price * down) / 100)})`}
          set={setDown}
          min={10}
          max={80}
          step={5}
        />
        <Slider
          id="rate"
          label="Interest a year"
          value={rate}
          shown={`${rate}%`}
          set={setRate}
          min={6}
          max={14}
          step={0.1}
        />
        <Slider
          id="years"
          label="Years to repay"
          value={years}
          shown={`${years} years`}
          set={setYears}
          min={5}
          max={30}
          step={1}
        />
      </div>
      <div className="loan-result" aria-live="polite">
        <p>Each month you would pay about</p>
        <p className="loan-figure">{rupees(month)}</p>
        <p>
          on a loan of {shortRupees(loan)}. Over {years} years the interest adds up to{" "}
          {shortRupees(month * years * 12 - loan)}.
        </p>
        <p className="small">
          An estimate only. The starting rate of 8.5% is an example; your bank decides the real one.
          Stamp duty, registration and other charges are not included.
        </p>
      </div>
    </div>
  );
}
