export type DeviceKind =
  | "concentrator"
  | "bipap"
  | "cpap"
  | "cylinder"
  | "bed"
  | "wheelchair"
  | "oximeter"
  | "suction"
  | "nebulizer"
  | "monitor";

export type Product = {
  slug: string;
  name: string;
  short: string;
  kind: DeviceKind;
  featured: boolean;
  badge?: string;
  rent: boolean;
  sale: boolean;
  description: string;
  uses: string[];
  features: string[];
  variants: string[];
};

export const products: Product[] = [
  {
    slug: "oxygen-concentrator",
    name: "Oxygen Concentrators",
    short: "5L & 10L concentrators for continuous oxygen therapy at home.",
    kind: "concentrator",
    featured: true,
    badge: "Most booked",
    rent: true,
    sale: true,
    description:
      "Medical-grade oxygen concentrators that deliver up to 93% ±3% pure oxygen around the clock. No refilling and no cylinders to change. Ideal for COPD, post-COVID recovery, and long-term oxygen therapy at home.",
    uses: ["COPD & asthma", "Post-COVID recovery", "Low SpO₂ levels", "Elderly care"],
    features: [
      "5 LPM and 10 LPM models",
      "93% ±3% oxygen purity",
      "Low-noise operation, ideal for night use",
      "Oxygen purity indicator & alarms",
      "Free nasal cannula & humidifier bottle",
    ],
    variants: ["5 Litre", "10 Litre", "Portable"],
  },
  {
    slug: "bipap-machine",
    name: "BiPAP Machines",
    short: "Bi-level ventilation support for COPD and respiratory failure.",
    kind: "bipap",
    featured: true,
    badge: "Doctor recommended",
    rent: true,
    sale: true,
    description:
      "BiPAP (Bi-level Positive Airway Pressure) machines from trusted brands, with separate inhale and exhale pressures. Comes with a full-face or nasal mask, tubing and a humidifier. Our technician sets it up to match your doctor's prescription.",
    uses: ["COPD", "Respiratory failure", "Neuromuscular disorders", "Complex sleep apnea"],
    features: [
      "S, ST and auto-BiPAP modes",
      "Built-in heated humidifier",
      "Therapy data tracking",
      "Set up to your doctor's prescription",
      "Mask fitting by a trained technician",
    ],
    variants: ["BiPAP S", "BiPAP ST", "Auto BiPAP"],
  },
  {
    slug: "cpap-machine",
    name: "CPAP Machines",
    short: "Auto & fixed CPAP for sleep apnea. Quiet and compact.",
    kind: "cpap",
    featured: true,
    rent: true,
    sale: true,
    description:
      "Compact, whisper-quiet CPAP machines that help with obstructive sleep apnea so you can sleep through the night and wake up fresh. Auto-CPAP models adjust the pressure for you as you sleep.",
    uses: ["Obstructive sleep apnea", "Snoring", "Daytime fatigue"],
    features: [
      "Auto-adjusting pressure (APAP)",
      "Ramp feature for comfortable start",
      "Integrated humidifier",
      "Travel-friendly, compact design",
      "Nasal, pillow and full-face masks",
    ],
    variants: ["Auto CPAP", "Fixed CPAP", "Travel CPAP"],
  },
  {
    slug: "oxygen-cylinder",
    name: "Oxygen Cylinders",
    short: "Portable and jumbo cylinders with regulator & refilling.",
    kind: "cylinder",
    featured: false,
    rent: true,
    sale: true,
    description:
      "Medical oxygen cylinders in portable and jumbo sizes, with flow-meter regulator, humidifier and mask. We also offer doorstep refilling.",
    uses: ["Emergency backup", "Travel", "Power-cut backup"],
    features: ["Portable & jumbo sizes", "Regulator + flow meter included", "Doorstep refilling"],
    variants: ["Portable", "B-type", "D-type (Jumbo)"],
  },
  {
    slug: "hospital-bed",
    name: "Hospital Beds",
    short: "Manual & motorised ICU beds with mattress for home care.",
    kind: "bed",
    featured: false,
    rent: true,
    sale: true,
    description:
      "Manual (2-function and 3-function) and fully motorised hospital beds with side rails, an IV pole and a medical mattress. Delivered and assembled at home.",
    uses: ["Bed-ridden patients", "Post-surgery recovery", "Elderly care"],
    features: ["Manual & motorised options", "Side rails & IV pole", "Anti-bedsore air mattress option"],
    variants: ["2 Function", "3 Function", "5 Function Motorised"],
  },
  {
    slug: "wheelchair",
    name: "Wheelchairs",
    short: "Foldable, commode and motorised wheelchairs.",
    kind: "wheelchair",
    featured: false,
    rent: true,
    sale: true,
    description:
      "Lightweight foldable wheelchairs, commode wheelchairs and motorised wheelchairs for comfortable mobility indoors and outdoors.",
    uses: ["Mobility support", "Post-surgery", "Elderly care"],
    features: ["Foldable & lightweight", "Commode option", "Motorised models available"],
    variants: ["Standard", "Commode", "Motorised"],
  },
  {
    slug: "patient-monitor",
    name: "Patient Monitors",
    short: "Multipara monitors for ECG, SpO₂, BP and pulse.",
    kind: "monitor",
    featured: false,
    rent: true,
    sale: false,
    description:
      "Multi-parameter patient monitors to track ECG, SpO₂, NIBP, temperature and pulse at home, with alarms for out-of-range readings.",
    uses: ["ICU at home", "Critical care", "Post-hospital monitoring"],
    features: ["5-parameter monitoring", "Alarms & trends", "Easy-to-read display"],
    variants: ["5 Para", "7 Para"],
  },
  {
    slug: "suction-machine",
    name: "Suction Machines",
    short: "Portable suction units for airway clearance.",
    kind: "suction",
    featured: false,
    rent: true,
    sale: true,
    description:
      "Electric suction machines for safe airway and secretion clearance at home, suitable for tracheostomy and bed-ridden patients.",
    uses: ["Tracheostomy care", "Airway clearance"],
    features: ["High-vacuum motor", "Easy-clean jar", "Portable"],
    variants: ["Single jar", "Double jar"],
  },
  {
    slug: "nebulizer",
    name: "Nebulizers",
    short: "Compressor & mesh nebulizers for all ages.",
    kind: "nebulizer",
    featured: false,
    rent: false,
    sale: true,
    description:
      "Compressor and portable mesh nebulizers for asthma and respiratory care, with adult and child masks.",
    uses: ["Asthma", "Bronchitis", "Kids & adults"],
    features: ["Adult & child masks", "Low noise", "Fast medication delivery"],
    variants: ["Compressor", "Mesh portable"],
  },
  {
    slug: "pulse-oximeter",
    name: "Pulse Oximeters",
    short: "Accurate fingertip SpO₂ and pulse readings.",
    kind: "oximeter",
    featured: false,
    rent: false,
    sale: true,
    description:
      "Clinically accurate fingertip pulse oximeters with an OLED display, to keep an eye on SpO₂ and pulse rate at home.",
    uses: ["Daily SpO₂ checks", "Oxygen therapy monitoring"],
    features: ["OLED display", "Auto power off", "Batteries included"],
    variants: ["Fingertip", "Tabletop"],
  },
];

export const featuredProducts = products.filter((p) => p.featured);
export const otherProducts = products.filter((p) => !p.featured);

export function getProduct(slug: string) {
  return products.find((p) => p.slug === slug);
}
