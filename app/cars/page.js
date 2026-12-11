"use client";
import { Suspense, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import Shell from "@/components/Shell";
import CarCard from "@/components/CarCard";
import { CARS, BRANDS, BODIES, waLink } from "@/lib/data";

function CarsInner() {
  const params = useSearchParams();
  const [brand, setBrand] = useState(params.get("brand") || "All");
  const [body, setBody] = useState(params.get("body") || "All");
  const [query, setQuery] = useState("");

  const filtered = useMemo(
    () =>
      CARS.filter(
        (c) =>
          (brand === "All" || c.brand === brand) &&
          (body === "All" || c.body === body) &&
          c.name.toLowerCase().includes(query.trim().toLowerCase())
      ),
    [brand, body, query]
  );

  return (
    <Shell>
      <section className="page-hero">
        <div className="wrap">
          <div className="crumbs"><a href="/">Home</a> / Cars in Stock</div>
          <h1>Cars in Stock</h1>
          <p>
            Sample listings of the kind of cars we carry on our Kumasi lot. Stock changes
            often — WhatsApp us to confirm availability and get the current price.
          </p>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <div className="filters">
            <div className="filter-row">
              <span className="fr-label">Brand</span>
              {BRANDS.map((b) => (
                <button key={b} className={`fbtn${brand === b ? " active" : ""}`} onClick={() => setBrand(b)}>{b}</button>
              ))}
            </div>
            <div className="filter-row">
              <span className="fr-label">Body</span>
              {BODIES.map((b) => (
                <button key={b} className={`fbtn${body === b ? " active" : ""}`} onClick={() => setBody(b)}>{b}</button>
              ))}
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search model…"
                aria-label="Search model"
                style={{ border: "1.5px solid var(--line)", borderRadius: 30, padding: "9px 17px", fontFamily: "inherit", fontSize: 14, minWidth: 170 }}
              />
            </div>
          </div>

          <p style={{ color: "var(--steel)", marginBottom: 20 }}>
            Showing <b style={{ color: "var(--ink)" }}>{filtered.length}</b> of {CARS.length} sample listings
            {brand !== "All" ? <> · Brand: <b style={{ color: "var(--ink)" }}>{brand}</b></> : null}
            {body !== "All" ? <> · Body: <b style={{ color: "var(--ink)" }}>{body}</b></> : null}
          </p>

          {filtered.length > 0 ? (
            <div className="grid-cars">
              {filtered.map((car) => <CarCard key={car.slug} car={car} />)}
            </div>
          ) : (
            <div className="feature" style={{ textAlign: "center", padding: 46 }}>
              <h3 style={{ marginBottom: 8 }}>No sample listing matches that filter</h3>
              <p style={{ marginBottom: 20 }}>
                That does not mean we do not have it — stock changes every week.
                Ask us on WhatsApp and we will check the lot for you.
              </p>
              <a className="btn btn-wa" href={waLink("Hello Gengz Automobile, I am looking for a specific car. Can you check your stock?")} target="_blank" rel="noreferrer">
                Ask on WhatsApp
              </a>
            </div>
          )}

          <div className="sample-note">
            <b>Please note:</b> these are sample listings with sample photos of the same models,
            showing the type of stock we carry. Confirm current availability and price with us
            on WhatsApp before travelling to the lot.
          </div>
        </div>
      </section>

      <section className="cta-band">
        <div className="wrap">
          <div>
            <h2>Don't see the car you want?</h2>
            <p>Tell us the model and your budget. If it is on the lot — or coming in — we will let you know.</p>
          </div>
          <div className="cta-actions">
            <a className="btn btn-white" href={waLink("Hello Gengz Automobile, I am looking for a car. The model I want is...")} target="_blank" rel="noreferrer">
              Tell Us on WhatsApp
            </a>
          </div>
        </div>
      </section>
    </Shell>
  );
}

export default function CarsPage() {
  return (
    <Suspense fallback={null}>
      <CarsInner />
    </Suspense>
  );
}
