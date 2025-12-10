export interface Testimonial {
  quote: string;
  author: string;
  role: string;
}

export const testimonials: Testimonial[] = [
  {
    quote: "Each piece tells a story of unparalleled craftsmanship and timeless beauty.",
    author: "Sarah Mitchell",
    role: "Collector"
  },
  {
    quote: "Aurum Atelier has redefined luxury jewelry for the modern era.",
    author: "James Chen",
    role: "Design Curator"
  },
  {
    quote: "The attention to detail and ethical sourcing make every purchase meaningful.",
    author: "Elena Rodriguez",
    role: "Jewelry Enthusiast"
  }
];

export const pressLogos = [
  { name: 'Vogue', width: 120 },
  { name: 'Harper\'s Bazaar', width: 140 },
  { name: 'Elle', width: 80 },
  { name: 'GQ', width: 90 },
];