export const HERO_MEDIA = {
  main: "/images/car-wash-1.jpg",
  bike: "/images/bike-washing-1.jpg",
};

export const CAR_PACKAGES = [
  {
    id: "car-standard-wash",
    category: "Car",
    tag: "All Cars · Doorstep Service",
    featured: true,
    name: "Complete Car Wash & Sanitization",
    description:
      "Flat-rate doorstep car wash for all hatchbacks, sedans, SUVs & luxury cars—combining snow foam exterior wash, interior vacuuming, and cabin sanitization.",
    price: "₹400",
    numericPrice: 400,
    billing: "/ Flat rate for any car",
    duration: "40–50 mins",
    image:
      "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=900&q=80",
    features: [
      "High-pressure rinse & thick snow foam wash",
      "Interior vacuuming & cabin sanitization",
      "Floor mat & dashboard wipe with matte polish",
      "Tyre, alloy wheel & wheel arch cleaning",
      "Streak-free glass, mirror wipe & microfiber drying",
    ],
  },
];

export const BIKE_PACKAGES = [
  {
    id: "bike-standard-wash",
    category: "Bike",
    tag: "All Bikes & Scooties",
    featured: true,
    name: "Complete Bike & Scooty Wash",
    description:
      "Flat-rate doorstep snow-foam wash for all scooties, commuter bikes, and sports bikes right in your parking spot.",
    price: "₹89",
    numericPrice: 89,
    billing: "/ Flat rate for any bike",
    duration: "25–35 mins",
    image:
      "https://images.unsplash.com/photo-1622185135505-2d795003994a?auto=format&fit=crop&w=900&q=80",
    features: [
      "High-pressure water rinse & snow foam wash",
      "Footboard, mudguard & alloy cleaning",
      "Engine exterior & exhaust dust removal",
      "Visor, console & mirror streak-free wipe",
      "Microfiber drying & tyre polish",
    ],
  },
];

export const SOLAR_PACKAGES = [
  {
    id: "solar-standard-cleaning",
    category: "Solar",
    tag: "Rooftop Solar Cleaning",
    featured: true,
    name: "Solar Panel Deep Cleaning",
    description:
      "De-ionized water & soft non-abrasive brush cleaning for residential and society rooftop solar panels to boost power generation efficiency.",
    price: "₹999",
    numericPrice: 999,
    billing: "/ Cleaning visit",
    duration: "45–60 mins",
    image: "/images/Solar-Panel-Washing.jpg",
    features: [
      "Mineral-free purified water rinse (zero water spots)",
      "Soft anti-scratch microfiber solar brush scrub",
      "Bird-dropping, pollen & dust film removal",
      "Frame & mounting rail dirt wipe-down",
      "Streak-free silicone wiper drying",
    ],
  },
];

export const ADDON_SERVICES = [
  {
    id: "seat-cleaning",
    title: "Car Seat Deep Cleaning",
    desc: "Deep-focused shampooing & sanitization to lift embedded dirt and stains from fabric or leather car seats.",
    price: "₹400",
    numericPrice: 400,
    image: "/images/seatcleaning.jpg",
  },
  {
    id: "ac-vent",
    title: "Car AC Vent Steam Sanitization",
    desc: "Removes dust and odor-causing microbes from AC vent ducts for cleaner, healthier cabin air.",
    price: "₹400",
    numericPrice: 400,
    image: "/images/CarVentACCleaning.jpg",
  },
  {
    id: "dashboard-polish",
    title: "Dashboard & Door Trim Polish",
    desc: "Sanitizes and cleans interior car dashboard & door trims with a neat, non-greasy factory matte finish.",
    price: "₹400",
    numericPrice: 400,
    image: "/images/DashboardPolish.jpg",
  },
  {
    id: "headlight-restoration",
    title: "Headlight Restoration (Both)",
    desc: "Improves night visibility and appearance by treating dull, hazy, oxidized outer lens surfaces.",
    price: "₹400",
    numericPrice: 400,
    image: "/images/HeadlightRestoration.jpg",
  },
  {
    id: "solar-addon-wash",
    title: "Rooftop Solar Panel Quick Rinse",
    desc: "Spot-free purified water rinse for residential solar panels alongside your vehicle wash visit.",
    price: "₹999",
    numericPrice: 999,
    image: "/images/Solar-Panel-Washing.jpg",
  },
];

export const WORKFLOW_STEPS = [
  {
    step: "01",
    title: "Pick Car, Bike or Solar Cleaning",
    desc: "Select your vehicle wash or solar panel cleaning package in one combined Service Cart.",
    image:
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=700&q=80",
  },
  {
    step: "02",
    title: "Share slot & Google Maps pin",
    desc: "Choose your preferred date, time slot, and drop your Google Maps location on WhatsApp in one tap.",
    image:
      "https://images.unsplash.com/photo-1526628953301-3e589a6a8b74?auto=format&fit=crop&w=700&q=80",
  },
  {
    step: "03",
    title: "Relax — CleanerBuddy comes to you",
    desc: "Our uniformed CleanerBuddy specialists arrive at your parking spot or rooftop and deliver a spotless finish.",
    image:
      "https://images.unsplash.com/photo-1607860108855-64acf2078ed9?auto=format&fit=crop&w=700&q=80",
  },
];

export const SERVICE_AREAS = [
  "Manjari – Hadapsar",
  "Mundhwa – Keshav Nagar",
  "Magarpatta – Amanora",
  "Kharadi – Viman Nagar",
  "Wadgaon Sheri – Kalyani Nagar",
  "Camp – Wanwadi – Fatima Nagar",
  "Kondhwa – NIBM – Undri",
  "Bibwewadi – Dhankawadi",
  "Dhanori – Lohegaon",
  "Wakad – Hinjewadi – Baner",
];

export const FAQS = [
  {
    q: "What doorstep services does CleanerBuddy specialize in?",
    a: "CleanerBuddy specializes in doorstep Car Washing (₹400), Bike Wash (₹89), and Solar Panel Cleaning (₹999) across Pune & PCMC.",
  },
  {
    q: "Do you bring your own water, foam, and equipment?",
    a: "Yes! Our mobile team arrives with pressure washers, pH-neutral snow foam, purified solar-cleaning brushes, and sanitization gear. For vehicle washes, we only need a standard power point within 100 ft (we carry a 100-ft extension cable).",
  },
  {
    q: "Can I book Car, Bike, and Solar services together?",
    a: "Yes! You can add packages across Car, Bike, and Solar Cleaning into the same Service Cart, select your preferred slot and Google Maps location, and send the complete order on WhatsApp in one click.",
  },
  {
    q: "How does your Solar Panel Cleaning protect panel glass?",
    a: "We use mineral-free purified water and non-abrasive soft-bristle solar brushes with zero harsh chemicals so your solar glass stays scratch-free and generates maximum power.",
  },
];