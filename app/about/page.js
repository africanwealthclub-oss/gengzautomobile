import Link from "next/link";
import Shell from "@/components/Shell";
import Faq from "@/components/Faq";
import { FAQS, PHONE_DISPLAY, waLink } from "@/lib/data";

export const metadata = { title: "About Us — Gengz Automobile, Kumasi" };

export default function About() {
  return (
    <Shell>
      <section className="page-hero">
        <div className="wrap">
          <div className="crumbs"><Link href="/">Home</Link> / About Us</div>
          <h1>About Gengz Automobile</h1>
          <p>Good cars with affordable prices — that is the promise behind our Kumasi car lot.</p>
        </div>
      </section>

      <section className="sec">
        <div className="wrap split">
          <div>
            <div className="eyebrow">Who we are</div>
            <h2 style={{ fontSize: 32, marginBottom: 14 }}>A Kumasi car lot built on fair prices</h2>
            <p style={{ color: "var(--steel)", marginBottom: 14 }}>
              Gengz Automobile sells affordable used cars from our lot in Kumasi, Ghana.
              Most of our stock is the kind of car Ghanaians trust every day — Toyota Camry,
              Corolla, RAV4, Avensis, Yaris and Noah, alongside Nissan, Hyundai, Kia,
              Renault and the occasional premium SUV.
            </p>
            <p style={{ color: "var(--steel)", marginBottom: 14 }}>
              We keep it simple: come to the lot, inspect the car properly, take it for a
              test drive, and agree a fair price face to face. No pressure and no stories —
              the car speaks for itself.
            </p>
            <p style={{ color: "var(--steel)" }}>
              Stock changes often, so the best way to know what is available today is to
              call or WhatsApp us on <b style={{ color: "var(--ink)" }}>{PHONE_DISPLAY}</b>.
            </p>
            <div style={{ marginTop: 26, display: "flex", gap: 12, flexWrap: "wrap" }}>
              <Link className="btn btn-red" href="/cars">Browse Cars in Stock</Link>
              <a className="btn btn-outline" href="https://www.facebook.com/reel/1788547738757942/" target="_blank" rel="noreferrer">
                Watch Our Lot Video
              </a>
            </div>
          </div>
          <div className="split-photo">
            <img src="/img/lot.jpg" alt="Cars on a dealership lot (sample photo)" />
            <span className="sample-tag">Sample photo</span>
          </div>
        </div>
      </section>

      <section className="sec" style={{ background: "#fff", borderTop: "1px solid var(--line)", borderBottom: "1px solid var(--line)" }}>
        <div className="wrap">
          <div className="sec-head">
            <div className="eyebrow">What we sell</div>
            <h2>Cars for every need and budget</h2>
            <p>From first cars to family SUVs — tell us your budget and we will point you to the right car.</p>
          </div>
          <div className="grid-4">
            <div className="feature">
              <div className="f-ico">🚙</div>
              <h3>Family sedans</h3>
              <p>Camry, Corolla, Avensis, Sentra and Elantra — comfortable, economical and easy to maintain.</p>
            </div>
            <div className="feature">
              <div className="f-ico">⛰️</div>
              <h3>SUVs & crossovers</h3>
              <p>RAV4 and Juke for raised seating and rough-road confidence, plus premium SUVs when available.</p>
            </div>
            <div className="feature">
              <div className="f-ico">🏙️</div>
              <h3>Town hatchbacks</h3>
              <p>Yaris, Rio and Clio — small, cheap to fuel and easy to park. Perfect first cars.</p>
            </div>
            <div className="feature">
              <div className="f-ico">👨‍👩‍👧‍👦</div>
              <h3>Family minivans</h3>
              <p>Toyota Noah with up to 8 seats for big families, church groups and business use.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap split">
          <div className="split-photo">
            <img src="/img/interior.jpg" alt="Car interior (sample photo)" loading="lazy" />
            <span className="sample-tag">Sample photo</span>
          </div>
          <div>
            <div className="eyebrow">Our promise</div>
            <h2 style={{ fontSize: 32, marginBottom: 12 }}>Inspect first. Decide after.</h2>
            <p style={{ color: "var(--steel)" }}>
              We want you to be sure before you spend your money. That is why every buyer
              is welcome to go over the car properly on our lot.
            </p>
            <ul className="check-list">
              <li>Check the engine, body and interior in person</li>
              <li>Test drive before you commit</li>
              <li>Bring your mechanic for a second opinion</li>
              <li>Agree the price face to face — price on enquiry</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="sec" style={{ background: "#fff", borderTop: "1px solid var(--line)" }}>
        <div className="wrap" style={{ maxWidth: 820 }}>
          <div className="sec-head">
            <div className="eyebrow">Questions</div>
            <h2>Frequently asked questions</h2>
          </div>
          <Faq items={FAQS} />
        </div>
      </section>

      <section className="cta-band">
        <div className="wrap">
          <div>
            <h2>Come and see the cars yourself</h2>
            <p>Call or WhatsApp us and we will direct you to the lot in Kumasi.</p>
          </div>
          <div className="cta-actions">
            <a className="btn btn-white" href={waLink("Hello Gengz Automobile, please direct me to your lot in Kumasi.")} target="_blank" rel="noreferrer">
              WhatsApp {PHONE_DISPLAY}
            </a>
            <Link className="btn btn-ghostlight" href="/contact">Contact Page</Link>
          </div>
        </div>
      </section>
    </Shell>
  );
}
