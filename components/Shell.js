"use client";
import { useState } from "react";
import Link from "next/link";
import { PHONE_DISPLAY, waLink } from "@/lib/data";

export function Wordmark() {
  return (
    <Link href="/" aria-label="Gengz Automobile home">
      <img src="/logo/logo-header.png" alt="Gengz Automobile logo" style={{ height: 64, width: "auto" }} />
    </Link>
  );
}

export default function Shell({ children }) {
  const [open, setOpen] = useState(false);
  const links = [
    ["/", "Home"],
    ["/cars", "Cars in Stock"],
    ["/gallery", "Gallery"],
    ["/about", "About Us"],
    ["/contact", "Contact"],
  ];
  return (
    <>
      <div className="topbar">
        <div className="wrap">
          <span>Good cars with affordable prices — Kumasi, Ghana</span>
          <span className="tb-right">
            Call / WhatsApp: <a href={`tel:+233246679348`}>{PHONE_DISPLAY}</a>
          </span>
        </div>
      </div>
      <header className="site">
        <div className="wrap">
          <Wordmark />
          <nav className="main">
            {links.map(([href, label]) => (
              <Link key={href} href={href}>{label}</Link>
            ))}
          </nav>
          <div className="header-cta">
            <a className="btn btn-wa" href={waLink("Hello Gengz Automobile, I want to enquire about a car.")} target="_blank" rel="noreferrer">
              WhatsApp Us
            </a>
            <button className="burger" aria-label="Open menu" onClick={() => setOpen(!open)}>
              {open ? "✕" : "☰"}
            </button>
          </div>
        </div>
        <div className={`mobile-menu${open ? " open" : ""}`}>
          {links.map(([href, label]) => (
            <Link key={href} href={href} onClick={() => setOpen(false)}>{label}</Link>
          ))}
          <a href={waLink("Hello Gengz Automobile, I want to enquire about a car.")} target="_blank" rel="noreferrer">
            WhatsApp: {PHONE_DISPLAY}
          </a>
        </div>
      </header>

      <main>{children}</main>

      <footer className="site">
        <div className="wrap">
          <div className="foot-grid">
            <div>
              <img src="/logo/logo-on-dark.png" alt="Gengz Automobile logo" style={{ width: 190, height: "auto", marginBottom: 14 }} loading="lazy" />
              <p style={{ fontSize: 14.5 }}>
                Good cars with affordable prices. A used-car lot in Kumasi, Ghana —
                come and inspect before you buy.
              </p>
            </div>
            <div>
              <h4>Explore</h4>
              <Link href="/cars">Cars in Stock</Link>
              <Link href="/gallery">Gallery</Link>
              <Link href="/about">About Us</Link>
              <Link href="/contact">Contact</Link>
            </div>
            <div>
              <h4>Popular Brands</h4>
              <Link href="/cars?brand=Toyota">Toyota</Link>
              <Link href="/cars?brand=Nissan">Nissan</Link>
              <Link href="/cars?brand=Hyundai">Hyundai</Link>
              <Link href="/cars?brand=Kia">Kia</Link>
              <Link href="/cars?brand=Renault">Renault</Link>
            </div>
            <div>
              <h4>Get in Touch</h4>
              <p style={{ fontSize: 14.5, marginBottom: 8 }}>Kumasi, Ghana</p>
              <a href="tel:+233246679348">{PHONE_DISPLAY}</a>
              <a href={waLink("Hello Gengz Automobile, I want to enquire about a car.")} target="_blank" rel="noreferrer">
                Chat on WhatsApp
              </a>
              <a href="https://www.facebook.com/reel/1788547738757942/" target="_blank" rel="noreferrer">
                Watch our lot video
              </a>
            </div>
          </div>
          <div className="foot-bottom">
            <span>© Gengz Automobile, Kumasi. All cars price on enquiry.</span>
            <span>Sample listings shown — confirm current stock with us.</span>
          </div>
        </div>
      </footer>

      <a
        className="wa-float"
        href={waLink("Hello Gengz Automobile, I want to enquire about a car.")}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat with Gengz Automobile on WhatsApp"
      >
        💬 WhatsApp Us
      </a>
    </>
  );
}
