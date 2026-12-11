import Link from "next/link";
import Shell from "@/components/Shell";
import { CARS, waLink } from "@/lib/data";

export const metadata = { title: "Gallery — Gengz Automobile, Kumasi" };

const extra = [
  { src: "/img/lot.jpg", cap: "On the lot" },
  { src: "/img/interior.jpg", cap: "Interiors" },
  { src: "/img/engine.jpg", cap: "Engine checks" },
  { src: "/img/keys.jpg", cap: "Keys in hand" },
];

export default function Gallery() {
  return (
    <Shell>
      <section className="page-hero">
        <div className="wrap">
          <div className="crumbs"><Link href="/">Home</Link> / Gallery</div>
          <h1>Gallery</h1>
          <p>
            The kind of cars we carry on our Kumasi lot. Photos are sample photos of the
            same models — come and see the actual cars in person.
          </p>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <div className="sec-head">
            <div className="eyebrow">Sample stock</div>
            <h2>Cars we carry</h2>
            <p>Tap any car to see its details and enquire on WhatsApp.</p>
          </div>
          <div className="gallery-grid">
            {CARS.map((car) => (
              <Link key={car.slug} href={`/cars/${car.slug}`} className="g-item" style={{ display: "block" }}>
                <img src={car.img} alt={`${car.name} (sample photo)`} loading="lazy" />
                <span className="sample-tag">Sample photo</span>
                <span className="g-cap">{car.name}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="sec" style={{ background: "#fff", borderTop: "1px solid var(--line)" }}>
        <div className="wrap">
          <div className="sec-head">
            <div className="eyebrow">At the lot</div>
            <h2>Inspect, test drive, drive away</h2>
            <p>
              Prefer video? Watch our lot tour on Facebook to see the cars lined up —
              then come and inspect your favourite in person.
            </p>
          </div>
          <div className="gallery-grid">
            {extra.map((g) => (
              <div key={g.cap} className="g-item">
                <img src={g.src} alt={`${g.cap} (sample photo)`} loading="lazy" />
                <span className="sample-tag">Sample photo</span>
                <span className="g-cap">{g.cap}</span>
              </div>
            ))}
            <a
              href="https://www.facebook.com/reel/1788547738757942/"
              target="_blank"
              rel="noreferrer"
              className="g-item"
              style={{ display: "flex", alignItems: "center", justifyContent: "center", background: "var(--ink)", color: "#fff", minHeight: 240, textAlign: "center", padding: 24 }}
            >
              <span>
                <span style={{ fontSize: 40, display: "block", marginBottom: 10 }}>▶</span>
                <b style={{ fontFamily: "'Archivo',sans-serif", fontSize: 18 }}>Watch our lot video</b>
                <span style={{ display: "block", color: "#C9CDD4", fontSize: 14, marginTop: 6 }}>
                  See the cars on the lot on Facebook
                </span>
              </span>
            </a>
            <Link
              href="/cars"
              className="g-item"
              style={{ display: "flex", alignItems: "center", justifyContent: "center", background: "var(--red)", color: "#fff", minHeight: 240, textAlign: "center", padding: 24 }}
            >
              <span>
                <b style={{ fontFamily: "'Archivo',sans-serif", fontSize: 20 }}>Browse all cars in stock →</b>
                <span style={{ display: "block", color: "#FBD3DA", fontSize: 14, marginTop: 6 }}>
                  Filter by brand and body type
                </span>
              </span>
            </Link>
          </div>
        </div>
      </section>

      <section className="cta-band">
        <div className="wrap">
          <div>
            <h2>Seen a car you like?</h2>
            <p>Message us the model name and we will confirm availability and price.</p>
          </div>
          <div className="cta-actions">
            <a className="btn btn-white" href={waLink("Hello Gengz Automobile, I saw a car in your gallery that I like.")} target="_blank" rel="noreferrer">
              WhatsApp Us
            </a>
          </div>
        </div>
      </section>
    </Shell>
  );
}
