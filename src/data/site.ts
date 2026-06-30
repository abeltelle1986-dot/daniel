// Datos globales del sitio (contacto, navegación)

export const site = {
  name: 'Best Choice Lending Corp',
  tagline:
    'Your trusted mortgage broker serving Florida homebuyers with expertise, integrity, and personalized service.',
  phonePrimary: '(305) 306-1299',
  phonePrimaryHref: 'tel:+13053061299',
  phoneSecondary: '(786) 239-7335',
  phoneSecondaryHref: 'tel:+17862397335',
  emailPrimary: 'processing.bestchoice@outlook.com',
  emailSecondary: 'danyc@bestchoicelend.com',
  addressLines: ['8080 W Flagler St, Ste 3F', 'Miami, FL 33144'],
  addressMapQuery: '8080 W Flagler St, Miami, FL 33144',
  hours: [
    { day: 'Monday - Friday', time: '9:00 AM - 5:00 PM' },
    { day: 'Saturday & Sunday', time: 'Closed' },
  ],
  languages: ['English & Spanish', 'Hablamos Español'],
  whatsapp:
    'https://wa.me/17862397395?text=Hello%2C%20I%27m%20interested%20in%20learning%20more%20about%20your%20mortgage%20services',
  yelp: 'https://www.yelp.com/biz/best-choice-lending-west-miami-5',
  year: 2026,
};

export interface NavItem {
  label: string;
  href: string;
  highlight?: boolean;
}

export const navItems: NavItem[] = [
  { label: 'About Us', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'Miami Guide', href: '/miami-first-time-homebuyer-guide' },
  { label: 'Calculators', href: '/calculators' },
  { label: 'Contact Us', href: '/contact' },
  { label: "See Today's Rates", href: '/rates', highlight: true },
];
