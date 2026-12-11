import Link from "next/link";
import Shell from "@/components/Shell";
import CarCard from "@/components/CarCard";
import Faq from "@/components/Faq";
import { CARS, FAQS, PHONE_DISPLAY, waLink } from "@/lib/data";

const featured = ["toyota-corolla", "toyota-rav4", "toyota-camry", "nissan-juke", "hyundai-elantra", "range-rover-sport"]
  .map((s) => CARS.find((c) => c.slug === s));

export default function Home() {
  return (
    <Shell>
      {/* Hero — full-bleed background photo, maker style */}
      <section className="hero-bg">
        <img className="hero-bg-img" src="/img/hero.jpg" alt="Red SUV driving on an open road (sample photo)" />
        <div className="hero-overlay" aria-hidden="true" />
        <div className="wrap hero-content">
          <div className="hero-badge">Gengz Automobile · Kumasi, Ghana</div>
          <h1>Good Cars.<br /><span>Affordable Prices.</span></h1>
          <p className="lead">
            Quality used cars on our Kumasi lot — Toyota, Nissan, Hyundai, Kia,
            Renault and more. See the car, inspect it, test drive it, then decide.
          </p>
          <div className="hero-ctas">
            <Link className="btn btn-red" href="/cars">Browse Cars in Stock</Link>
            <a className="btn btn-ghostlight" href={waLink("Hello Gengz Automobile, I want to enquire about a car.")} target="_blank" rel="noreferrer">
              WhatsApp {PHONE_DISPLAY}
            </a>
          </div>
          <div className="hero-trust">
            <span>Inspect in person</span>
            <span>Cars for every budget</span>
            <span>Price on enquiry</span>
          </div>
        </div>
        <span className="sample-tag hero-sample">Sample photo</span>
      </section>

      {/* Quick search strip */}
      <section className="hero-search">
        <div className="wrap">
          <form className="search-card" action="/cars" method="get">
            <div className="sc-title">Find your car</div>
            <label>
              <span>Brand</span>
              <select name="brand" defaultValue="All">
                <option value="All">All brands</option>
                {["Toyota", "Nissan", "Hyundai", "Kia", "Renault", "Range Rover"].map((b) => (
                  <option key={b} value={b}>{b}</option>
                ))}
              </select>
            </label>
            <label>
              <span>Body type</span>
              <select name="body" defaultValue="All">
                <option value="All">All body types</option>
                {["Sedan", "SUV", "Hatchback", "Minivan"].map((b) => (
                  <option key={b} value={b}>{b}</option>
                ))}
              </select>
            </label>
            <button className="btn btn-red" type="submit">Search Stock</button>
          </form>
        </div>
      </section>

      {/* Brand band */}
      <section className="brand-band">
        <div className="wrap">
          <span className="bb-label">Browse by brand</span>
          {["Toyota", "Nissan", "Hyundai", "Kia", "Renault", "Range Rover"].map((b) => (
            <Link key={b} className="brand-pill" href={`/cars?brand=${encodeURIComponent(b)}`}>{b}</Link>
          ))}
        </div>
      </section>

      {/* Featured cars */}
      <section className="sec">
        <div className="wrap">
          <div className="sec-head">
            <div className="eyebrow">On the lot</div>
            <h2>Featured cars</h2>
            <p>
              A sample of the kind of stock we carry. Cars move fast — message us to confirm
              what is available today and get the current price.
            </p>
          </div>
          <div className="grid-cars">
            {featured.map((car) => <CarCard key={car.slug} car={car} />)}
          </div>
          <div style={{ marginTop: 30, textAlign: "center" }}>
            <Link className="btn btn-dark" href="/cars">See All Cars in Stock</Link>
          </div>
        </div>
      </section>

      {/* Why buy from Gengz */}
      <section className="sec" style={{ background: "#fff", borderTop: "1px solid var(--line)", borderBottom: "1px solid var(--line)" }}>
        <div className="wrap">
          <div className="sec-head">
            <div className="eyebrow">Why Gengz</div>
            <h2>Why buy from Gengz Automobile?</h2>
            <p>Simple, honest car buying — no pressure, come and see for yourself.</p>
          </div>
          <div className="grid-3">
            <div className="feature">
              <div className="f-ico">₵</div>
              <h3>Affordable prices</h3>
              <p>Our slogan says it all: good cars with affordable prices. Tell us your budget and we will show you what fits.</p>
            </div>
            <div className="feature">
              <div className="f-ico">👀</div>
              <h3>Inspect before you buy</h3>
              <p>Every car is on our Kumasi lot for you to see, check and test drive. Bring your mechanic if you like.</p>
            </div>
            <div className="feature">
              <div className="f-ico">💬</div>
              <h3>Fast WhatsApp replies</h3>
              <p>Ask about any car on WhatsApp and get the price and availability without travelling first.</p>
            </div>
            <div className="feature">
              <div className="f-ico">🚗</div>
              <h3>Choice of brands</h3>
              <p>Toyota, Nissan, Hyundai, Kia, Renault and more — sedans, hatchbacks, SUVs and family minivans.</p>
            </div>
            <div className="feature">
              <div className="f-ico">📍</div>
              <h3>Right here in Kumasi</h3>
              <p>No need to travel to Accra to find a car. Our lot is in Kumasi — call us and we will direct you.</p>
            </div>
            <div className="feature">
              <div className="f-ico">🤝</div>
              <h3>Straightforward dealing</h3>
              <p>See the car, agree the price, complete your paperwork. We keep the process simple and clear.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Split: inspect */}
      <section className="sec">
        <div className="wrap split">
          <div className="split-photo">
            <img src="/img/engine.jpg" alt="Checking a car engine bay (sample photo)" loading="lazy" />
            <span className="sample-tag">Sample photo</span>
          </div>
          <div>
            <div className="eyebrow">Buy with confidence</div>
            <h2 style={{ fontSize: 32, marginBottom: 12 }}>Check the car properly before you pay</h2>
            <p style={{ color: "var(--steel)" }}>
              A used car is a big purchase, so take your time. On our lot you can go over
              the car from bumper to bumper before you commit to anything.
            </p>
            <ul className="check-list">
              <li>Open the bonnet and check the engine with us</li>
              <li>Sit inside, test the air conditioning and electrics</li>
              <li>Take the car for a test drive around the area</li>
              <li>Bring your own mechanic for a second opinion</li>
            </ul>
            <div style={{ marginTop: 26 }}>
              <a className="btn btn-red" href={waLink("Hello Gengz Automobile, I want to come and inspect a car. Please direct me to your lot in Kumasi.")} target="_blank" rel="noreferrer">
                Plan My Visit on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* How buying works */}
      <section className="sec" style={{ background: "#fff", borderTop: "1px solid var(--line)", borderBottom: "1px solid var(--line)" }}>
        <div className="wrap">
          <div className="sec-head">
            <div className="eyebrow">Simple process</div>
            <h2>How buying works</h2>
            <p>Four easy steps from enquiry to driving away.</p>
          </div>
          <div className="grid-4">
            <div className="step">
              <div className="s-num">01</div>
              <h3>Enquire</h3>
              <p>Browse the cars here, then call or WhatsApp us with the car you like — or tell us your budget.</p>
            </div>
            <div className="step">
              <div className="s-num">02</div>
              <h3>Inspect</h3>
              <p>Come to our Kumasi lot, inspect the car thoroughly and take it for a test drive.</p>
            </div>
            <div className="step">
              <div className="s-num">03</div>
              <h3>Agree the price</h3>
              <p>We agree a fair price face to face. No hidden surprises after you have seen the car.</p>
            </div>
            <div className="step">
              <div className="s-num">04</div>
              <h3>Drive away</h3>
              <p>Complete the paperwork with us and drive your car home the same day.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Body types */}
      <section className="sec">
        <div className="wrap">
          <div className="sec-head">
            <div className="eyebrow">Find your fit</div>
            <h2>Shop by body type</h2>
            <p>From small town hatchbacks to family SUVs and 8-seat minivans.</p>
          </div>
          <div className="grid-4">
            {[
              ["Sedan", "/img/corolla.jpg", "Camry, Corolla, Elantra and more"],
              ["SUV", "/img/rav4.jpg", "RAV4, Juke, Range Rover Sport"],
              ["Hatchback", "/img/rio.jpg", "Yaris, Rio, Clio — cheap to run"],
              ["Minivan", "/img/noah.jpg", "Toyota Noah — seats up to 8"],
            ].map(([body, img, note]) => (
              <Link key={body} href={`/cars?body=${body}`} className="g-item" style={{ display: "block" }}>
                <img src={img} alt={`${body} cars (sample photo)`} loading="lazy" style={{ height: 210 }} />
                <span className="sample-tag">Sample photo</span>
                <span className="g-cap">{body} · {note}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="sec" style={{ background: "#fff", borderTop: "1px solid var(--line)" }}>
        <div className="wrap split" style={{ alignItems: "start" }}>
          <div>
            <div className="eyebrow">Questions</div>
            <h2 style={{ fontSize: 32, marginBottom: 12 }}>Frequently asked questions</h2>
            <p style={{ color: "var(--steel)", marginBottom: 22 }}>
              Anything else on your mind? Message us on WhatsApp — we are happy to help
              you find the right car for your budget.
            </p>
            <div className="split-photo">
              <img src="/img/keys.jpg" alt="Car key remote (sample photo)" loading="lazy" style={{ height: 280 }} />
              <span className="sample-tag">Sample photo</span>
            </div>
          </div>
          <Faq items={FAQS} />
        </div>
      </section>

      {/* CTA */}
      <section className="cta-band">
        <div className="wrap">
          <div>
            <h2>Ready to find your car?</h2>
            <p>Tell us the car you want or the budget you have — we will check the lot and reply with what is available.</p>
          </div>
          <div className="cta-actions">
            <a className="btn btn-white" href={waLink("Hello Gengz Automobile, I am looking for a car. My budget is...")} target="_blank" rel="noreferrer">
              WhatsApp {PHONE_DISPLAY}
            </a>
            <Link className="btn btn-ghostlight" href="/cars">Browse Stock</Link>
          </div>
        </div>
      </section>
    </Shell>
  );
}
