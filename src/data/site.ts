// Search and sharing. Every canonical URL, sitemap entry and llms.txt link points at this domain,
// whatever host a build is deployed to. Builds for any other host are marked noindex.
export const SITE = {
  url: 'https://www.barber-os.com',
  name: 'Barber-OS',
  description: 'Barbershop management software: online booking, payments, POS, staff, inventory and an AI front desk in one system.',
  // Currency of the plan prices, for structured data (for example 'CAD' or 'USD'). Prices are left
  // out of the structured data until this is filled in.
  priceCurrency: '',
};

// Old barber-os.com addresses that now live elsewhere on this site. Written to dist/_redirects as
// permanent (301) redirects, so the rankings those pages earned carry over to the new pages.
// Only add a line once its new page exists.
export const REDIRECTS: [from: string, to: string][] = [
  ['/online-booking', '/features/online-booking'],
  ['/payment-processing', '/features/integrated-payments'],
  ['/walk-in-management', '/features/walk-in-management'],
  ['/appointment-scheduling', '/features/appointment-scheduling'],
  ['/point-of-sale', '/features/point-of-sale'],
  ['/google-booking', '/features/google-booking'],
  ['/clip-ai-reporting', '/features/clip-ai-reporting'],
  ['/clip-ai', '/features/clip-ai-reporting'],
  ['/reporting-analytics', '/features/reporting-analytics'],
  ['/notifications', '/features/notifications'],
  ['/retail-inventory', '/features/retail-inventory'],
  ['/payroll-management-feature', '/features/payroll-management'],
  ['/tip-splitting-feature', '/features/tip-splitting'],
  ['/multi-location-management', '/features/multi-location-management'],
  ['/employee-management', '/features/employee-management'],
  ['/client-management', '/features/client-management'],
  ['/loyalty-program', '/features/loyalty-program'],
  ['/dynamic-pricing', '/features/dynamic-pricing'],
  ['/offers-discount-feature', '/features/offers-discounts'],
  ['/automations-feature', '/features/automations'],
  ['/facebook-pixel-feature', '/features/facebook-pixel'],
  ['/smark-links-feature', '/features/smart-links'],
  ['/custom-branded-app', '/features/custom-branded-app'],
  ['/gift-cards', '/features/gift-cards'],
  ['/clip-ai-communication', '/features/clip-ai-communication'],
  ['/two-way-messaging', '/features/two-way-messaging'],
  ['/appointment-reminders-feature', '/features/appointment-reminders'],
  ['/client-reviews', '/features/client-reviews'],
  ['/appointment-scheduling-feature', '/features/appointment-scheduling'],
  ['/no-show-protection-feature', '/features/no-show-protection'],
  ['/point-of-sale-feature', '/features/point-of-sale'],
  ['/pricing-2', '/pricing'],
  ['/get-started-2', '/get-started'],
  ['/faqs', '/#faq'],
];

// Every outbound link the site uses, taken from the live barber-os.com.
export const GET_STARTED = '/get-started';

export const SIGNUP = {
  free: 'https://admin.barber-os.com/account/rep?uuid=805701fd-5355-40b2-84af-03f6ae42ac9f',
  solo: 'https://admin.barber-os.com/account/rep?uuid=ba00778b-ee89-46a1-9589-59f0f1d24f1c',
  elite: 'https://admin.barber-os.com/account/rep?uuid=caa77c85-fefd-4e36-9fd6-a2120d12fe5e',
};

export const LINKS = {
  adminLogin: 'https://admin.barber-os.com/dashboard',
  posLogin: 'https://pos.barber-os.com/account/pin',
  bookDemo: 'https://calendar.app.google/vTv8znr3gzaqV4hB6',
  support: 'https://barberos.zohodesk.com/portal/en/kb/barber-os',
  about: 'https://www.barber-os.com/about-us',
  faqs: '/#faq',
  privacy: 'https://www.barber-os.com/pages/privacy',
  terms: 'https://www.barber-os.com/pages/terms',
  careers: 'https://ca.indeed.com/cmp/Barber--os-Technologies-Inc./jobs',
  instagram: 'https://www.instagram.com/thebarber.os',
  clipAi: 'https://www.barber-os.com/clip-ai-communication',
};

export const APPS = {
  admin: {
    ios: 'https://apps.apple.com/ca/app/barber-os/id6708225273',
    android: 'https://play.google.com/store/apps/details?id=com.barberos.admin',
  },
  pos: {
    ios: 'https://apps.apple.com/ca/app/barber-os-pos/id6738750743',
    android: 'https://play.google.com/store/apps/details?id=com.barberos.pos',
  },
  kiosk: {
    ios: 'https://apps.apple.com/ca/app/barber-os-walk-in-kiosk/id6793683089',
    android: 'https://play.google.com/store/apps/details?id=com.barberos.walkinkiosk',
  },
};

// Where the contact and info-package forms post. Fill these in with your form service
// (for example a Zoho Desk web form, HubSpot or Formspree endpoint). Empty = not connected.
export const FORM_ENDPOINTS = {
  contact: '',
  infoPackage: '',
  // The Meta ad landing page (/personalized-offer): leads for the sales team.
  offer: '',
};
