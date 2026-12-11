export const PHONE_DISPLAY = "+233 24 667 9348";
export const PHONE_INTL = "233246679348";
export const FB_URL = "https://www.facebook.com/reel/1788547738757942/";

export function waLink(message) {
  return `https://wa.me/${PHONE_INTL}?text=${encodeURIComponent(message)}`;
}

// Sample stock based on models seen in the dealer's own lot video.
// Photos are real stock photography of the same models, tagged "Sample photo".
export const CARS = [
  { slug: "toyota-camry", name: "Toyota Camry", brand: "Toyota", body: "Sedan", img: "/img/camry.jpg", tag: "Family sedan",
    blurb: "A comfortable, roomy sedan that suits family use and long drives. Ask us what Camry stock is on the lot today.",
    specs: { Body: "Sedan", Seats: "5", Fuel: "Petrol", Gearbox: "Automatic", Drive: "Front-wheel drive" },
    features: ["Spacious cabin and boot", "Smooth, quiet ride", "Strong resale value in Ghana", "Parts easy to find"] },
  { slug: "toyota-corolla", name: "Toyota Corolla", brand: "Toyota", body: "Sedan", img: "/img/corolla.jpg", tag: "Best seller",
    blurb: "The Corolla is one of the most trusted cars on Ghana roads — economical, durable and easy to maintain.",
    specs: { Body: "Sedan", Seats: "5", Fuel: "Petrol", Gearbox: "Automatic", Drive: "Front-wheel drive" },
    features: ["Very fuel economical", "Low maintenance cost", "Ideal first car", "Holds its value well"] },
  { slug: "toyota-rav4", name: "Toyota RAV4", brand: "Toyota", body: "SUV", img: "/img/rav4.jpg", tag: "Family SUV",
    blurb: "A practical SUV with raised seating, good ground clearance and space for the whole family.",
    specs: { Body: "SUV", Seats: "5", Fuel: "Petrol", Gearbox: "Automatic", Drive: "Front / all-wheel drive" },
    features: ["High driving position", "Large boot space", "Good on rough roads", "Family friendly"] },
  { slug: "toyota-avensis", name: "Toyota Avensis", brand: "Toyota", body: "Sedan", img: "/img/avensis.jpg", tag: "Executive feel",
    blurb: "A solid, well-built sedan with an executive feel at an affordable price.",
    specs: { Body: "Sedan", Seats: "5", Fuel: "Petrol", Gearbox: "Automatic / manual", Drive: "Front-wheel drive" },
    features: ["Comfortable long-distance cruiser", "Well finished interior", "Reliable Toyota engineering", "Good value for money"] },
  { slug: "toyota-yaris", name: "Toyota Yaris", brand: "Toyota", body: "Hatchback", img: "/img/yaris.jpg", tag: "City car",
    blurb: "A compact hatchback that is cheap to run and easy to park — perfect for town driving.",
    specs: { Body: "Hatchback", Seats: "5", Fuel: "Petrol", Gearbox: "Automatic", Drive: "Front-wheel drive" },
    features: ["Excellent fuel economy", "Easy to park anywhere", "Low running costs", "Great for daily commuting"] },
  { slug: "toyota-noah", name: "Toyota Noah", brand: "Toyota", body: "Minivan", img: "/img/noah.jpg", tag: "7–8 seats",
    blurb: "A spacious minivan for big families, church groups and business use, with sliding doors for easy access.",
    specs: { Body: "Minivan", Seats: "7–8", Fuel: "Petrol", Gearbox: "Automatic", Drive: "Front-wheel drive" },
    features: ["Seats up to 8 people", "Sliding rear doors", "Huge luggage space", "Good for family and business"] },
  { slug: "nissan-juke", name: "Nissan Juke", brand: "Nissan", body: "SUV", img: "/img/juke.jpg", tag: "Compact SUV",
    blurb: "A stylish compact crossover with a raised seat and sporty look, easy to drive in town.",
    specs: { Body: "Compact SUV", Seats: "5", Fuel: "Petrol", Gearbox: "Automatic", Drive: "Front-wheel drive" },
    features: ["Distinctive sporty design", "Raised driving position", "Compact and easy to park", "Fun to drive"] },
  { slug: "nissan-sentra", name: "Nissan Sentra", brand: "Nissan", body: "Sedan", img: "/img/sentra.jpg", tag: "Affordable sedan",
    blurb: "A roomy, affordable sedan with a big boot — a sensible buy for family and work.",
    specs: { Body: "Sedan", Seats: "5", Fuel: "Petrol", Gearbox: "Automatic", Drive: "Front-wheel drive" },
    features: ["Generous leg room", "Large boot", "Comfortable ride", "Affordable to own"] },
  { slug: "hyundai-elantra", name: "Hyundai Elantra", brand: "Hyundai", body: "Sedan", img: "/img/elantra.jpg", tag: "Modern sedan",
    blurb: "A modern-looking sedan with good features for the money and a comfortable cabin.",
    specs: { Body: "Sedan", Seats: "5", Fuel: "Petrol", Gearbox: "Automatic", Drive: "Front-wheel drive" },
    features: ["Modern styling", "Well equipped cabin", "Smooth automatic gearbox", "Good fuel economy"] },
  { slug: "kia-rio", name: "Kia Rio", brand: "Kia", body: "Hatchback", img: "/img/rio.jpg", tag: "Budget friendly",
    blurb: "A budget-friendly hatchback that is cheap to fuel and maintain — a smart starter car.",
    specs: { Body: "Hatchback", Seats: "5", Fuel: "Petrol", Gearbox: "Automatic / manual", Drive: "Front-wheel drive" },
    features: ["Low purchase price", "Cheap to run", "Easy to maintain", "Ideal first car"] },
  { slug: "renault-clio", name: "Renault Clio", brand: "Renault", body: "Hatchback", img: "/img/clio.jpg", tag: "Small hatchback",
    blurb: "A neat small hatchback for town runs, with low running costs.",
    specs: { Body: "Hatchback", Seats: "5", Fuel: "Petrol", Gearbox: "Manual / automatic", Drive: "Front-wheel drive" },
    features: ["Compact and nimble", "Economical engine", "Easy to park", "Good town car"] },
  { slug: "range-rover-sport", name: "Range Rover Sport", brand: "Range Rover", body: "SUV", img: "/img/rrsport.jpg", tag: "Premium SUV",
    blurb: "A premium SUV with presence, comfort and serious road capability for those who want more.",
    specs: { Body: "SUV", Seats: "5", Fuel: "Petrol / diesel", Gearbox: "Automatic", Drive: "All-wheel drive" },
    features: ["Luxury interior", "Commanding road presence", "Strong performance", "All-terrain capability"] },
];

export const BRANDS = ["All", "Toyota", "Nissan", "Hyundai", "Kia", "Renault", "Range Rover"];
export const BODIES = ["All", "Sedan", "SUV", "Hatchback", "Minivan"];

export const FAQS = [
  { q: "Where is Gengz Automobile located?",
    a: "Our car lot is in Kumasi, Ghana. Call or WhatsApp us on +233 24 667 9348 and we will direct you to the lot." },
  { q: "How do I know the price of a car?",
    a: "Prices change as stock moves, so every car here is price on enquiry. Message us on WhatsApp with the car you like and we will give you the current price straight away." },
  { q: "Can I come and inspect a car before buying?",
    a: "Yes. We encourage every buyer to come to the lot, see the car in person, check it over and take it for a test drive before making a decision." },
  { q: "What types of cars do you sell?",
    a: "Mostly affordable used cars — Toyota models like the Camry, Corolla, RAV4, Avensis, Yaris and Noah, plus Nissan, Hyundai, Kia, Renault and the occasional premium SUV. Stock changes often, so ask us what is available today." },
  { q: "How do I reserve a car I like?",
    a: "Send us a WhatsApp message or call +233 24 667 9348 with the name of the car. We will confirm it is still available and arrange a time for you to come and see it." },
  { q: "Do you have a car I want that is not listed here?",
    a: "Possibly. The cars on this website are a sample of the kind of stock we carry. Tell us the model and your budget on WhatsApp and we will check the lot for you." },
];
