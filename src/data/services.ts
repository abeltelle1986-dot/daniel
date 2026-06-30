// Servicios de hipoteca — página /services y sección home

export interface Service {
  title: string;
  description: string;
  bullets: string[];
  icon: string; // identificador de icono
}

export const services: Service[] = [
  {
    title: 'First-Time Homebuyer Programs',
    description:
      "We specialize in helping first-time buyers navigate the mortgage process with confidence. Our programs offer low down payments, competitive rates, and educational resources to guide you every step of the way.",
    bullets: [
      'Down payments as low as 3%',
      'Down payment assistance programs',
      'Free homebuyer education',
    ],
    icon: 'seed',
  },
  {
    title: 'Conventional Loans',
    description:
      'Our conventional loan options provide flexibility and competitive rates for qualified buyers. Perfect for those with good credit and stable income looking for traditional financing.',
    bullets: [
      'Fixed and adjustable rates',
      'Terms from 10 to 30 years',
      'Competitive interest rates',
    ],
    icon: 'home',
  },
  {
    title: 'FHA Loans',
    description:
      'FHA loans are government-backed mortgages designed to make homeownership accessible with lower credit score requirements and minimal down payments.',
    bullets: [
      'Down payments as low as 3.5%',
      'Lower credit score requirements',
      'Government-insured protection',
    ],
    icon: 'shield',
  },
  {
    title: 'VA Loans',
    description:
      'Exclusive benefits for veterans, active-duty service members, and eligible surviving spouses. VA loans offer incredible advantages with no down payment required.',
    bullets: [
      '0% down payment option',
      'No private mortgage insurance',
      'Competitive interest rates',
    ],
    icon: 'star',
  },
  {
    title: 'Jumbo Loans',
    description:
      'For luxury properties and high-value homes that exceed conventional loan limits. We offer competitive jumbo loan programs with flexible terms.',
    bullets: [
      'Loans above conforming limits',
      'Flexible underwriting',
      'Competitive jumbo rates',
    ],
    icon: 'gem',
  },
  {
    title: 'Refinancing Options',
    description:
      "Lower your monthly payments, shorten your loan term, or tap into your home's equity with our refinancing solutions tailored to your financial goals.",
    bullets: [
      'Rate and term refinancing',
      'Cash-out refinancing',
      'Streamline refinancing',
    ],
    icon: 'refresh',
  },
];

// Servicios resumidos para la home (5 elementos)
export const homeSolutions: {
  title: string;
  description: string;
  href: string;
}[] = [
  {
    title: 'Purchase Loans',
    description: 'Get approved for your dream home with competitive rates',
    href: '/services',
  },
  {
    title: 'Refinancing',
    description: 'Lower your monthly payment or tap into your home equity',
    href: '/services',
  },
  {
    title: 'First-Time Homebuyers',
    description: 'Special programs and guidance for your first home purchase',
    href: '/services',
  },
  {
    title: 'Conventional & FHA Loans',
    description: 'Multiple loan types to fit your financial situation',
    href: '/services',
  },
  {
    title: 'VA Loans',
    description: 'Special financing options for veterans and active military members',
    href: '/services',
  },
];
