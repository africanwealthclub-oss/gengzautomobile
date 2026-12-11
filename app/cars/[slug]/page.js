"use client";
import { useState } from "react";
import Link from "next/link";
import { notFound, useParams } from "next/navigation";
import Shell from "@/components/Shell";
import CarCard from "@/components/CarCard";
import { CARS, PHONE_DISPLAY, waLink } from "@/lib/data";

export default function CarDetail() {
  const params = useParams();
  const car = CARS.find((c) => c.slug === params.slug);
  const [photo, setPhoto] = useState(0);
  if (!car) notFound();

  const photos = [
    { src: car.img, label: "Exterior" },
    { src: "/img/interior.jpg", label: "Interior" },
    { src: "/img/engine.jpg", label: "Engine bay" },
  ];
  const related = CARS.filter((c) => c.slug !== car.slug && (c.brand === car.brand || c.body === car.body)).slice(0, 3);
  const msg = `Hello Gengz Automobile, I am interested in the ${car.name}. Please what is the price, and is it still available?`;

  return (
    <Shell>
      <section className="page-hero">
        <div className="wrap">
          <div className="crumbs">
            <Link href="/">Home</Link> / <Link href="/cars">Cars in Stock</Link> / {car.name}
          </div>
          <h1>{car.name}</h1>
          <p>{car.brand} · {car.body} · {car.tag} · Kumasi lot</p>
        </div>
      </section>

      <section className="sec">
        <div className="wrap detail-grid">
          <div>
            <div className="detail-photo">
              <img src={photos[photo].src} alt={`${car.name} ${photos[photo].label.toLowerCase()} (sample photo)`} />
              <span className="sample-tag">Sample photo — {photos[photo].label}</span>
            </div>
            <div className="thumbs">
              {photos.map((p, i) => (
                <button key={p.label} className={photo === i ? "active" : ""} onClick={() => setPhoto(i)} aria-label={`View ${p.label} photo`}>
                  <img src={p.src} alt="" />
                </button>
              ))}
            </div>

            <h2 style={{ fontSize: 24, margin: "34px 0 12px" }}>About this car</h2>
            <p style={{ color: "var(--steel)", marginBottom: 14 }}>{car.blurb}</p>
            <p style={{ color: "var(--steel)" }}>
              This is a sample listing. The exact car, year, mileage and condition depend on
              what is on the lot when you enquire — come and inspect it in person in Kumasi
              and take it for a test drive before you decide.
            </p>

            <h2 style={{ fontSize: 24, margin: "34px 0 14px" }}>Highlights</h2>
            <ul className="check-list">
              {car.features.map((f) => <li key={f}>{f}</li>)}
            </ul>
          </div>

          <div>
            <div className="enquiry-card">
              <div className="eyebrow" style={{ color: "#F27D8E" }}>{car.name}</div>
              <h3>Price on enquiry</h3>
              <p>
                Message us for the current price and to confirm this model is on the lot today.
                We reply on WhatsApp as fast as we can.
              </p>
              <a className="btn btn-wa" href={waLink(msg)} target="_blank" rel="noreferrer">
                Enquire on WhatsApp
              </a>
              <a className="btn btn-ghostlight" href="tel:+233246679348">
                Call {PHONE_DISPLAY}
              </a>
            </div>

            <h3 style={{ fontSize: 19, margin: "30px 0 14px" }}>Key specifications <span style={{ color: "var(--steel)", fontSize: 13, fontWeight: 600 }}>(sample)</span></h3>
            <table className="spec-table">
              <tbody>
                {Object.entries(car.specs).map(([k, v]) => (
                  <tr key={k}><td>{k}</td><td>{v}</td></tr>
                ))}
                <tr><td>Location</td><td>Kumasi, Ghana</td></tr>
                <tr><td>Price</td><td>Price on enquiry</td></tr>
              </tbody>
            </table>

            <div className="sample-note">
              <b>Sample listing:</b> photos show the same model, not the exact car.
              Confirm the actual car, condition and price with us before travelling.
            </div>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="sec" style={{ background: "#fff", borderTop: "1px solid var(--line)" }}>
          <div className="wrap">
            <div className="sec-head">
              <div className="eyebrow">Keep looking</div>
              <h2>You may also like</h2>
            </div>
            <div className="grid-cars">
              {related.map((c) => <CarCard key={c.slug} car={c} />)}
            </div>
          </div>
        </section>
      )}

      <section className="cta-band">
        <div className="wrap">
          <div>
            <h2>Interested in the {car.name}?</h2>
            <p>Send us a message now and we will confirm availability and price.</p>
          </div>
          <div className="cta-actions">
            <a className="btn btn-white" href={waLink(msg)} target="_blank" rel="noreferrer">WhatsApp Us</a>
            <Link className="btn btn-ghostlight" href="/cars">Back to Stock</Link>
          </div>
        </div>
      </section>
    </Shell>
  );
}
