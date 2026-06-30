// Guía de Miami — barrios y FAQ

export interface Neighborhood {
  name: string;
  description: string;
}

export const neighborhoods: Neighborhood[] = [
  { name: 'Brickell', description: 'Urban living with high-rise condos and dining options.' },
  { name: 'Coral Gables', description: 'Tree-lined streets with a variety of housing options.' },
  { name: 'Wynwood', description: 'Arts district with diverse real estate options.' },
  { name: 'South Beach', description: 'Iconic beachfront neighborhood with urban living.' },
  { name: 'Little Havana', description: 'Cultural hub with diverse housing options.' },
  { name: 'Doral', description: 'Growing area with new construction and amenities.' },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const miamiFaq: FaqItem[] = [
  {
    question: 'What is the minimum credit score for FHA loans in Miami?',
    answer:
      'FHA loans typically require a minimum credit score of 580 for the 3.5% down payment option. However, we work with borrowers with scores as low as 500 with a larger 10% down payment. We also have programs that can help improve your credit score while you prepare to buy.',
  },
  {
    question: 'How much do I need for a down payment in Miami?',
    answer:
      "With FHA loans, you can buy a home with just 3.5% down payment. Florida's down payment assistance programs can cover part or all of this amount for qualifying buyers. Contact us to see what you qualify for.",
  },
  {
    question: 'How long does it take to close on a home in Miami?',
    answer:
      "With Best Choice Lending Corp, most loans close in 30 days or less. We've streamlined our process to move quickly, and we communicate with you every step of the way. We can close in as little as 21 days for well-qualified borrowers.",
  },
  {
    question: 'Do you offer bilingual services?',
    answer:
      '¡Sí! We proudly offer services in both English and Spanish. Our team includes Spanish-speaking loan officers who can guide you through the entire mortgage process in your preferred language.',
  },
  {
    question: 'What areas of Miami do you serve?',
    answer:
      'We serve all of South Florida including Miami, Coral Gables, Brickell, Wynwood, South Beach, Little Havana, Doral, Kendall, Hialeah, and all of Miami-Dade, Broward, and Palm Beach counties.',
  },
];

// Límites de préstamo FHA por tipo de propiedad
export interface FhaLimit {
  type: string;
  amount: string;
}

export const fhaLimits: FhaLimit[] = [
  { type: 'Single Family', amount: '$667,000' },
  { type: 'Duplex', amount: '$853,900' },
  { type: 'Triplex', amount: '$1,032,150' },
  { type: 'Fourplex', amount: '$1,282,700' },
];
