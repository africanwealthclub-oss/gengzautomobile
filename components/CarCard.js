import Link from "next/link";

export default function CarCard({ car }) {
  return (
    <article className="car-card">
      <div className="cc-photo">
        <img src={car.img} alt={`${car.name} (sample photo)`} loading="lazy" />
        <span className="sample-tag">Sample photo</span>
      </div>
      <div className="cc-body">
        <div className="cc-meta">
          <span className="chip">{car.brand}</span>
          <span className="chip">{car.body}</span>
          <span className="chip">{car.tag}</span>
        </div>
        <h3>{car.name}</h3>
        <p>{car.blurb}</p>
        <div className="cc-foot">
          <span className="price-enquiry">Price on enquiry</span>
          <Link className="cc-link" href={`/cars/${car.slug}`}>View car →</Link>
        </div>
      </div>
    </article>
  );
}
