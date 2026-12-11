"use client";
import { useState } from "react";
import Link from "next/link";
import Shell from "@/components/Shell";
import Faq from "@/components/Faq";
import { CARS, FAQS, PHONE_DISPLAY, waLink } from "@/lib/data";

export default function Contact() {
  const [form, setForm] = useState({ name: "", car: "", budget: "", message: "" });
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  function submit(e) {
    e.preventDefault();
    const lines = [
      "Hello Gengz Automobile, I want to enquire about a car.",
      form.name && `My name is ${form.name}.`,
      form.car && `Car I am interested in: ${form.car}.`,
      form.budget && `My budget is around ${form.budget}.`,
      form.message && form.message,
    ].filter(Boolean);
    window.open(waLink(lines.join(" ")), "_blank");
  }

  return (
    <Shell>
      <section className="page-hero">
        <div className="wrap">
          <div className="crumbs"><Link href="/">Home</Link> / Contact</div>
          <h1>Contact Gengz Automobile</h1>
          <p>
            Call or WhatsApp us for prices and availability, or send an enquiry below —
            it opens straight in WhatsApp with your message ready.
          </p>
        </div>
      </section>

      <section className="sec">
        <div className="wrap contact-grid">
          <div>
            <div className="contact-card">
              <h3>📞 Call us</h3>
              <p>Speak to us directly about any car on the lot.</p>
              <a className="btn btn-dark" href="tel:+233246679348">{PHONE_DISPLAY}</a>
            </div>
            <div className="contact-card">
              <h3>💬 WhatsApp us</h3>
              <p>Fastest way to get a price. Tell us the car or your budget.</p>
              <a className="btn btn-wa" href={waLink("Hello Gengz Automobile, I want to enquire about a car.")} target="_blank" rel="noreferrer">
                Chat on WhatsApp
              </a>
            </div>
            <div className="contact-card">
              <h3>📍 Visit the lot</h3>
              <p>
                Our lot is in Kumasi, Ghana. Call or WhatsApp us and we will direct you
                so you can inspect and test drive before you buy.
              </p>
              <a className="btn btn-outline" href={waLink("Hello Gengz Automobile, please direct me to your lot in Kumasi.")} target="_blank" rel="noreferrer">
                Get Directions
              </a>
            </div>
            <div className="contact-card">
              <h3>▶ Watch the lot video</h3>
              <p>See the cars lined up on our lot in our Facebook video tour.</p>
              <a className="btn btn-outline" href="https://www.facebook.com/reel/1788547738757942/" target="_blank" rel="noreferrer">
                Open Facebook Video
              </a>
            </div>
          </div>

          <form className="form-card" onSubmit={submit}>
            <h3>Send an enquiry</h3>
            <p>Fill this in and it opens in WhatsApp with your message ready to send. No account needed.</p>
            <div className="field">
              <label htmlFor="name">Your name</label>
              <input id="name" value={form.name} onChange={set("name")} placeholder="e.g. Kwame Mensah" />
            </div>
            <div className="field">
              <label htmlFor="car">Car you are interested in</label>
              <select id="car" value={form.car} onChange={set("car")}>
                <option value="">Not sure yet — advise me</option>
                {CARS.map((c) => (
                  <option key={c.slug} value={c.name}>{c.name}</option>
                ))}
                <option value="Another model (I will describe it)">Another model</option>
              </select>
            </div>
            <div className="field">
              <label htmlFor="budget">Your budget (optional)</label>
              <input id="budget" value={form.budget} onChange={set("budget")} placeholder="e.g. GH₵ 60,000" />
            </div>
            <div className="field">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                rows={4}
                value={form.message}
                onChange={set("message")}
                placeholder="Anything else we should know? Year, colour, when you want to come and inspect…"
              />
            </div>
            <button type="submit" className="btn btn-wa" style={{ width: "100%", justifyContent: "center" }}>
              Send via WhatsApp
            </button>
            <p style={{ fontSize: 13, color: "var(--steel)", marginTop: 14 }}>
              Prefer to talk? Call us on <a href="tel:+233246679348" style={{ fontWeight: 700 }}>{PHONE_DISPLAY}</a>.
            </p>
          </form>
        </div>
      </section>

      <section className="sec" style={{ background: "#fff", borderTop: "1px solid var(--line)" }}>
        <div className="wrap" style={{ maxWidth: 820 }}>
          <div className="sec-head">
            <div className="eyebrow">Before you come</div>
            <h2>Frequently asked questions</h2>
          </div>
          <Faq items={FAQS} />
        </div>
      </section>
    </Shell>
  );
}
