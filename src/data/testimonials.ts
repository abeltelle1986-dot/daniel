// Testimonios — página /testimonials

export interface Testimonial {
  quote: string;
  source: string;
  platform: string;
}

export const testimonials: Testimonial[] = [
  {
    quote:
      'Best Team in town. They are professional and don\u2019t waste time. They work hard and make the process easy. 100% recommended.',
    source: 'Verified Client',
    platform: 'Yelp Review',
  },
  {
    quote:
      "The best of the best! Everyone was friendly and welcoming. They walked me through the whole process and made sure everything went smooth. I can't recommend them enough.",
    source: 'Verified Client',
    platform: 'Yelp Review',
  },
  {
    quote:
      'Best Experience in the process. They asked me only one time for documents and closed in less than 30 days. 100% recommended.',
    source: 'Verified Client',
    platform: 'Yelp Review',
  },
];
