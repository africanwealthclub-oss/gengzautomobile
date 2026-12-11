"use client";
import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import "./admin.css";
import { CARS } from "@/lib/data";

const SECTIONS = [
  ["overview", "Overview", "▦"],
  ["cars", "Cars", "🚗"],
  ["enquiries", "Enquiries", "💬"],
  ["gallery", "Gallery", "🖼️"],
  ["settings", "Settings", "⚙️"],
];

const SAMPLE_ENQUIRIES = [
  { id: 1, name: "Kwame M. (sample)", car: "Toyota Corolla", note: "Asked for price and whether it is still available.", stage: "New", when: "Sample" },
  { id: 2, name: "Ama S. (sample)", car: "Toyota RAV4", note: "Wants to come and inspect this weekend.", stage: "Viewing booked", when: "Sample" },
  { id: 3, name: "Yaw D. (sample)", car: "Kia Rio", note: "Budget enquiry — looking for a first car.", stage: "Replied", when: "Sample" },
  { id: 4, name: "Efua A. (sample)", car: "Toyota Noah", note: "Needs an 8-seater for family use.", stage: "New", when: "Sample" },
];
const STAGES = ["New", "Replied", "Viewing booked", "Sold / Closed"];

export default function Admin() {
  const [authed, setAuthed] = useState(false);
  const [section, setSection] = useState("overview");
  const [moreOpen, setMoreOpen] = useState(false);
  const [toast, setToast] = useState("");
  const [cars, setCars] = useState(() =>
    CARS.map((c) => ({ slug: c.slug, name: c.name, brand: c.brand, body: c.body, img: c.img, visible: true, sold: false }))
  );
  const [enquiries, setEnquiries] = useState(SAMPLE_ENQUIRIES);
  const [gallery, setGallery] = useState(() =>
    CARS.map((c) => ({ slug: c.slug, name: c.name, img: c.img, visible: true }))
  );
  const [settings, setSettings] = useState({
    business: "Gengz Automobile",
    phone: "+233 24 667 9348",
    location: "Kumasi, Ghana",
    slogan: "Good cars with affordable prices",
  });
  const [newCar, setNewCar] = useState({ name: "", brand: "Toyota", body: "Sedan" });

  useEffect(() => {
    try {
      const saved = localStorage.getItem("gengz-admin-v1");
      if (saved) {
        const s = JSON.parse(saved);
        if (s.cars) setCars(s.cars);
        if (s.enquiries) setEnquiries(s.enquiries);
        if (s.gallery) setGallery(s.gallery);
        if (s.settings) setSettings(s.settings);
      }
    } catch (e) { /* fresh demo state */ }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem("gengz-admin-v1", JSON.stringify({ cars, enquiries, gallery, settings }));
    } catch (e) { /* storage unavailable */ }
  }, [cars, enquiries, gallery, settings]);

  const stats = useMemo(
    () => ({
      listed: cars.filter((c) => c.visible && !c.sold).length,
      sold: cars.filter((c) => c.sold).length,
      hidden: cars.filter((c) => !c.visible).length,
      newEnq: enquiries.filter((e) => e.stage === "New").length,
    }),
    [cars, enquiries]
  );

  function notify(msg) {
    setToast(msg);
    window.setTimeout(() => setToast(""), 3200);
  }
  function go(id) {
    setSection(id);
    setMoreOpen(false);
  }

  if (!authed) {
    return (
      <div className="login-wrap">
        <form
          className="login-card"
          onSubmit={(e) => { e.preventDefault(); setAuthed(true); }}
        >
          <div className="lc-brand">
            <img src="/logo/logo-primary.png" alt="Gengz Automobile logo" style={{ width: 230, height: "auto", margin: "0 auto" }} />
          </div>
          <p>Admin dashboard — manage cars, enquiries and gallery. Demo login is pre-filled; just tap sign in.</p>
          <div className="field">
            <label htmlFor="email">Email</label>
            <input id="email" type="email" defaultValue="admin@gengzautomobile.demo" autoComplete="username" />
          </div>
          <div className="field">
            <label htmlFor="password">Password</label>
            <input id="password" type="password" defaultValue="gengz-demo-2026" autoComplete="current-password" />
          </div>
          <button type="submit" className="btn btn-red">Sign In to Dashboard</button>
          <p style={{ marginTop: 16 }}>
            <Link href="/" style={{ fontWeight: 700 }}>← Back to website</Link>
          </p>
        </form>
      </div>
    );
  }

  return (
    <div className="admin-shell">
      <aside className="admin-side">
        <div className="admin-brand">
          <img src="/logo/logo-on-dark.png" alt="Gengz Automobile logo" style={{ width: 150, height: "auto" }} />
        </div>
        <nav className="admin-nav">
          {SECTIONS.map(([id, label, ico]) => (
            <button key={id} className={section === id ? "active" : ""} onClick={() => go(id)}>
              <span>{ico}</span> {label}
            </button>
          ))}
        </nav>
        <div className="admin-side-foot">
          <Link href="/">🌐 View live site</Link>
          <button onClick={() => setAuthed(false)}>↩ Sign out</button>
        </div>
      </aside>

      <main className="admin-main">
        {toast && <div className="toast">{toast}</div>}

        {section === "overview" && (
          <>
            <div className="admin-head">
              <div>
                <h1>Overview</h1>
                <p>Welcome back. Here is what is happening on your lot website. (Sample data)</p>
              </div>
              <button className="btn btn-red" onClick={() => go("cars")}>+ Add a Car</button>
            </div>
            <div className="stat-grid">
              <div className="stat-card"><div className="sc-num">{stats.listed}</div><div className="sc-label">Cars listed on website</div></div>
              <div className="stat-card"><div className="sc-num">{stats.newEnq}</div><div className="sc-label">New enquiries</div></div>
              <div className="stat-card"><div className="sc-num">{stats.sold}</div><div className="sc-label">Marked sold</div></div>
              <div className="stat-card"><div className="sc-num">{stats.hidden}</div><div className="sc-label">Hidden listings</div></div>
            </div>
            <div className="panel">
              <h2>Latest enquiries</h2>
              <table className="admin-table">
                <thead><tr><th>Customer</th><th className="hide-m">Car</th><th>Stage</th><th></th></tr></thead>
                <tbody>
                  {enquiries.slice(0, 4).map((e) => (
                    <tr key={e.id}>
                      <td><b>{e.name}</b><div style={{ color: "var(--steel)", fontSize: 13 }}>{e.note}</div></td>
                      <td className="hide-m">{e.car}</td>
                      <td><span className={`pill ${e.stage === "New" ? "pill-red" : e.stage === "Sold / Closed" ? "pill-grey" : "pill-amber"}`}>{e.stage}</span></td>
                      <td><button className="small-btn" onClick={() => go("enquiries")}>Open</button></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="panel">
              <h2>Quick actions</h2>
              <div className="row-actions">
                <button className="small-btn" onClick={() => go("cars")}>Manage cars</button>
                <button className="small-btn" onClick={() => go("enquiries")}>Reply to enquiries</button>
                <button className="small-btn" onClick={() => go("gallery")}>Update gallery</button>
                <Link className="small-btn" href="/cars">Preview stock page</Link>
              </div>
            </div>
          </>
        )}

        {section === "cars" && (
          <>
            <div className="admin-head">
              <div>
                <h1>Cars</h1>
                <p>Show, hide or mark cars sold. Changes save on this device in the demo.</p>
              </div>
            </div>
            <div className="panel">
              <h2>Add a car</h2>
              <form
                className="admin-form"
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!newCar.name.trim()) return;
                  const slug = newCar.name.toLowerCase().replace(/[^a-z0-9]+/g, "-") + "-" + Date.now();
                  setCars([{ slug, name: newCar.name.trim(), brand: newCar.brand, body: newCar.body, img: "/img/corolla.jpg", visible: true, sold: false }, ...cars]);
                  setNewCar({ name: "", brand: "Toyota", body: "Sedan" });
                  notify("Car added to the list. Add its real photo at handover.");
                }}
              >
                <div className="field" style={{ marginBottom: 0 }}>
                  <label htmlFor="nc-name">Car name</label>
                  <input id="nc-name" value={newCar.name} onChange={(e) => setNewCar({ ...newCar, name: e.target.value })} placeholder="e.g. Toyota Corolla 2016" />
                </div>
                <div className="field" style={{ marginBottom: 0 }}>
                  <label htmlFor="nc-brand">Brand</label>
                  <select id="nc-brand" value={newCar.brand} onChange={(e) => setNewCar({ ...newCar, brand: e.target.value })}>
                    {["Toyota", "Nissan", "Hyundai", "Kia", "Renault", "Range Rover", "Other"].map((b) => <option key={b}>{b}</option>)}
                  </select>
                </div>
                <div className="field" style={{ marginBottom: 0 }}>
                  <label htmlFor="nc-body">Body type</label>
                  <select id="nc-body" value={newCar.body} onChange={(e) => setNewCar({ ...newCar, body: e.target.value })}>
                    {["Sedan", "SUV", "Hatchback", "Minivan"].map((b) => <option key={b}>{b}</option>)}
                  </select>
                </div>
                <div style={{ display: "flex", alignItems: "end" }}>
                  <button type="submit" className="btn btn-red">Add Car</button>
                </div>
              </form>
            </div>
            <div className="panel" style={{ overflowX: "auto" }}>
              <h2>Stock list ({cars.length})</h2>
              <table className="admin-table">
                <thead><tr><th>Photo</th><th>Car</th><th className="hide-m">Body</th><th>Status</th><th>Actions</th></tr></thead>
                <tbody>
                  {cars.map((c) => (
                    <tr key={c.slug}>
                      <td><img src={c.img} alt="" /></td>
                      <td><b>{c.name}</b><div style={{ color: "var(--steel)", fontSize: 13 }}>{c.brand} · Price on enquiry</div></td>
                      <td className="hide-m">{c.body}</td>
                      <td>
                        {c.sold ? <span className="pill pill-grey">Sold</span>
                          : c.visible ? <span className="pill pill-green">Listed</span>
                          : <span className="pill pill-amber">Hidden</span>}
                      </td>
                      <td>
                        <div className="row-actions">
                          <button className="small-btn" onClick={() => { setCars(cars.map((x) => x.slug === c.slug ? { ...x, visible: !x.visible } : x)); notify(c.visible ? `${c.name} hidden from website.` : `${c.name} is now listed.`); }}>
                            {c.visible ? "Hide" : "Show"}
                          </button>
                          <button className="small-btn" onClick={() => { setCars(cars.map((x) => x.slug === c.slug ? { ...x, sold: !x.sold } : x)); notify(c.sold ? `${c.name} back on sale.` : `${c.name} marked sold. Congratulations!`); }}>
                            {c.sold ? "Unsell" : "Mark sold"}
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}

        {section === "enquiries" && (
          <>
            <div className="admin-head">
              <div>
                <h1>Enquiries</h1>
                <p>Customer enquiries from the website and WhatsApp. (Sample data)</p>
              </div>
            </div>
            <div className="panel" style={{ overflowX: "auto" }}>
              <table className="admin-table">
                <thead><tr><th>Customer</th><th className="hide-m">Car</th><th>Stage</th><th>Move stage</th></tr></thead>
                <tbody>
                  {enquiries.map((e) => (
                    <tr key={e.id}>
                      <td><b>{e.name}</b><div style={{ color: "var(--steel)", fontSize: 13 }}>{e.note}</div></td>
                      <td className="hide-m">{e.car}</td>
                      <td><span className={`pill ${e.stage === "New" ? "pill-red" : e.stage === "Sold / Closed" ? "pill-grey" : "pill-amber"}`}>{e.stage}</span></td>
                      <td>
                        <select
                          value={e.stage}
                          aria-label={`Stage for ${e.name}`}
                          onChange={(ev) => { setEnquiries(enquiries.map((x) => x.id === e.id ? { ...x, stage: ev.target.value } : x)); notify("Enquiry stage updated."); }}
                          style={{ border: "1.5px solid var(--line)", borderRadius: 8, padding: "8px 10px", fontFamily: "inherit", fontSize: 13.5, background: "#fff" }}
                        >
                          {STAGES.map((s) => <option key={s}>{s}</option>)}
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}

        {section === "gallery" && (
          <>
            <div className="admin-head">
              <div>
                <h1>Gallery</h1>
                <p>Choose which car photos show in the website gallery. Sample photos for now — swap in your real lot photos at handover.</p>
              </div>
            </div>
            <div className="panel">
              <div className="gallery-grid">
                {gallery.map((g) => (
                  <div key={g.slug}>
                    <div className="g-item" style={{ opacity: g.visible ? 1 : 0.35 }}>
                      <img src={g.img} alt={g.name} loading="lazy" style={{ height: 170 }} />
                      <span className="g-cap">{g.name}</span>
                    </div>
                    <button
                      className="small-btn"
                      style={{ marginTop: 10 }}
                      onClick={() => { setGallery(gallery.map((x) => x.slug === g.slug ? { ...x, visible: !x.visible } : x)); notify(g.visible ? "Photo hidden from gallery." : "Photo showing in gallery."); }}
                    >
                      {g.visible ? "Hide photo" : "Show photo"}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}

        {section === "settings" && (
          <>
            <div className="admin-head">
              <div>
                <h1>Settings</h1>
                <p>Business details shown across the website.</p>
              </div>
            </div>
            <div className="panel">
              <form
                className="admin-form"
                onSubmit={(e) => { e.preventDefault(); notify("Settings saved."); }}
              >
                <div className="field" style={{ marginBottom: 0 }}>
                  <label htmlFor="s-business">Business name</label>
                  <input id="s-business" value={settings.business} onChange={(e) => setSettings({ ...settings, business: e.target.value })} />
                </div>
                <div className="field" style={{ marginBottom: 0 }}>
                  <label htmlFor="s-phone">Phone / WhatsApp</label>
                  <input id="s-phone" value={settings.phone} onChange={(e) => setSettings({ ...settings, phone: e.target.value })} />
                </div>
                <div className="field" style={{ marginBottom: 0 }}>
                  <label htmlFor="s-location">Location</label>
                  <input id="s-location" value={settings.location} onChange={(e) => setSettings({ ...settings, location: e.target.value })} />
                </div>
                <div className="field" style={{ marginBottom: 0 }}>
                  <label htmlFor="s-slogan">Slogan</label>
                  <input id="s-slogan" value={settings.slogan} onChange={(e) => setSettings({ ...settings, slogan: e.target.value })} />
                </div>
                <div className="full">
                  <button type="submit" className="btn btn-red">Save Settings</button>
                </div>
              </form>
            </div>
            <div className="panel">
              <h2>Handover checklist</h2>
              <ul className="check-list">
                <li>Confirm exact lot location in Kumasi for the contact page</li>
                <li>Send real stock list, photos and prices (or keep price on enquiry)</li>
                <li>Approve the new logo for the header and social pages</li>
                <li>Confirm opening hours for the website footer</li>
              </ul>
            </div>
          </>
        )}
      </main>

      {/* Mobile bottom tabs */}
      <nav className="admin-tabs" aria-label="Admin">
        {SECTIONS.slice(0, 4).map(([id, label, ico]) => (
          <button key={id} className={section === id ? "active" : ""} onClick={() => go(id)}>
            <span className="t-ico">{ico}</span>{label}
          </button>
        ))}
        <button className={section === "settings" ? "active" : ""} onClick={() => setMoreOpen(true)}>
          <span className="t-ico">☰</span>More
        </button>
      </nav>

      {moreOpen && (
        <>
          <div className="sheet-backdrop" onClick={() => setMoreOpen(false)} />
          <div className="more-sheet">
            <h3>More</h3>
            <button onClick={() => go("settings")}>⚙️ Settings</button>
            <Link href="/">🌐 View live site</Link>
            <button onClick={() => { setMoreOpen(false); setAuthed(false); }}>↩ Sign out</button>
            <button onClick={() => setMoreOpen(false)}>Close</button>
          </div>
        </>
      )}
    </div>
  );
}
