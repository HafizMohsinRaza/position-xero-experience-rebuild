"use client";
import { useState } from "react";
const currency = (v: number) => "R" + Math.round(v).toLocaleString("en-US");
const fields = [
  ["What’s a new customer worth to you?", 250, 20000, 250, currency],
  ["How many qualified leads a month?", 5, 100, 1, String],
  ["What share of those do you close?", 1, 50, 1, (v: number) => v + "%"],
] as const;
export default function Calculator() {
  const [values, set] = useState([2500, 30, 15]);
  const customers = (values[1] * values[2]) / 100,
    revenue = values[0] * customers;
  return (
    <div className="calc">
      <small>Free tool</small>
      <h2>How much revenue are missed leads costing you?</h2>
      <p>
        Set your own three numbers to see what a month of qualified leads would
        be worth to your business.
      </p>
      {fields.map(([name, min, max, step, fmt], i) => (
        <label key={name}>
          {name}
          <strong>{fmt(values[i])}</strong>
          <input
            type="range"
            aria-label={name}
            min={min}
            max={max}
            step={step}
            value={values[i]}
            style={{
              background:
                "linear-gradient(to right,var(--orange) " +
                (100 * (values[i] - min)) / (max - min) +
                "%,#dadde0 0)",
            }}
            onChange={(e) => set(values.with(i, +e.target.value))}
          />
          <span>
            {fmt(min)}
            <span>
              {fmt(max)}
              {i === 0 && "+"}
            </span>
          </span>
        </label>
      ))}
      <div aria-live="polite">
        <output>{currency(revenue * 12)}</output> /year
        <br />
        in revenue at the numbers you entered
        <div className="monthly">
          <em>{currency(revenue)}</em>/mo · <em>{+customers.toFixed(2)}</em> new
          customers/mo
        </div>
      </div>
      <aside>
        This is arithmetic on the three numbers you set above (customer value ×
        leads × close rate), not a projection of what we would deliver. If you
        don’t know your close rate yet, that’s the first thing worth measuring.
        See{" "}
        <a href="https://www.positionxero.com/blog/conversion-tracking-for-lead-generation">
          how to count your enquiries
        </a>{" "}
        for realistic starting inputs.
      </aside>
      <a href="https://www.positionxero.com/contact">
        Talk through your numbers →
      </a>
    </div>
  );
}
