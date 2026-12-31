export const site = {
  name: "Ember",
  legalName: "Ember Digital Agency",
  tagline: "Digital Marketing Agency",
  description:
    "Ember is a full-service digital marketing agency crafting bold brands, high-performance websites and data-driven growth campaigns for ambitious companies worldwide.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.ember.agency",
  email: "hello@ember.agency",
  phone: "+1 (212) 555-0148",
  phoneHref: "tel:+12125550148",
  address: {
    street: "245 Mercer Street, Suite 4",
    city: "New York",
    region: "NY",
    postalCode: "10012",
    country: "US",
  },
  founded: "2011",
  socials: [
    { label: "Instagram", href: "https://www.instagram.com/ember.agency" },
    { label: "LinkedIn", href: "https://www.linkedin.com/company/ember-agency" },
    { label: "Behance", href: "https://www.behance.net/emberagency" },
    { label: "Dribbble", href: "https://dribbble.com/emberagency" },
    { label: "X (Twitter)", href: "https://x.com/ember_agency" },
  ],
} as const;

export const fullAddress = `${site.address.street}, ${site.address.city}, ${site.address.region} ${site.address.postalCode}`;
