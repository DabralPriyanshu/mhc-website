// ---------------------------------------------------------------
// All business details live here. Replace the placeholder values
// with the client's real details before going live.
// ---------------------------------------------------------------

export const site = {
  name: "MHC",
  fullName: "Madmaheshwar Health Care",
  tagline: "Home Healthcare Equipment on Rent & Sale",
  description:
    "BiPAP, CPAP, oxygen concentrators and home-care medical equipment on rent and sale. Same-day delivery, free installation and 24×7 support.",

  // Plain digits with country code (used for tel: and WhatsApp links).
  // Never put a made-up number here: it may belong to a real person.
  phone: "917983924182",
  phoneDisplay: "+91 79839 24182",
  whatsappMessage: "Hi MHC, I would like to know more about your medical equipment.",
  email: "madmaheswarhealthcarellp@gmail.com",

  address: {
    line1: "Near Doon Medical College, Dehrakhas",
    line2: "Patel Nagar, Dehradun, Uttarakhand",
    mapsQuery: "Madmaheshwar Health Care LLP, Patel Nagar, Dehradun",
  },
  hours: "Open 7 days · 10:00 AM – 8:00 PM",
  emergency: "24×7 emergency oxygen support",

  social: {
    instagram: "https://www.instagram.com/madmaheshwarhealthcare/",
    facebook: "https://www.facebook.com/share/19x7SFomsi/",
  },
} as const;

export const hasPhone = site.phone.length > 0;

// Without a real number, Call goes nowhere and WhatsApp opens the share screen
// (the user picks a contact), so no message ever reaches a stranger.
export const telLink = hasPhone ? `tel:+${site.phone}` : "#";

export function whatsappLink(message: string = site.whatsappMessage) {
  const text = encodeURIComponent(message);
  return hasPhone ? `https://wa.me/${site.phone}?text=${text}` : `https://wa.me/?text=${text}`;
}

export const mapsEmbed = `https://www.google.com/maps?q=${encodeURIComponent(
  site.address.mapsQuery,
)}&output=embed`;

export const mapsLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  site.address.mapsQuery,
)}`;
