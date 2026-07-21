"use client";

import { useState } from "react";

export function Newsletter() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  return (
    <section className="bg-neutral-50">
      <div className="mx-auto max-w-2xl px-4 py-14 text-center sm:px-6">
        <h2 className="text-2xl font-bold text-navy">Stay Updated</h2>
        <p className="mx-auto mt-2 max-w-md text-sm text-neutral-500">
          Subscribe to receive notifications about new arrivals and special offers.
        </p>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (email) setDone(true);
          }}
          className="mx-auto mt-6 flex max-w-md gap-2"
        >
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            className="flex-1 rounded-lg border border-neutral-300 px-4 py-2.5 text-sm focus:border-navy focus:outline-none"
          />
          <button
            type="submit"
            className="rounded-lg bg-navy px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-navy-light"
          >
            {done ? "Subscribed ✓" : "Subscribe"}
          </button>
        </form>
      </div>
    </section>
  );
}
