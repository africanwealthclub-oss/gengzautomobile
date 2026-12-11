import Link from "next/link";
import Shell from "@/components/Shell";

export default function NotFound() {
  return (
    <Shell>
      <section className="sec">
        <div className="wrap" style={{ textAlign: "center", maxWidth: 560 }}>
          <div className="eyebrow">Page not found</div>
          <h1 style={{ fontSize: 36, marginBottom: 12 }}>That car has driven off</h1>
          <p style={{ color: "var(--steel)", marginBottom: 26 }}>
            The page you are looking for does not exist. Browse the cars in stock instead.
          </p>
          <Link className="btn btn-red" href="/cars">Browse Cars in Stock</Link>
        </div>
      </section>
    </Shell>
  );
}
