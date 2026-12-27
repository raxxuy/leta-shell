import { symbolic } from "./svg";

const lucide = (body: string) =>
  symbolic(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`,
  );

export const icons = {
  chevronLeft: lucide(`<path d="m15 18-6-6 6-6"/>`),
  chevronRight: lucide(`<path d="m9 18 6-6-6-6"/>`),
  image: lucide(
    `<rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/>`,
  ),
  shuffle: lucide(
    `<path d="m18 14 4 4-4 4"/><path d="m18 2 4 4-4 4"/><path d="M2 18h1.973a4 4 0 0 0 3.3-1.7l5.454-8.6a4 4 0 0 1 3.3-1.7H22"/><path d="M2 6h1.972a4 4 0 0 1 3.6 2.2"/><path d="M22 18h-6.041a4 4 0 0 1-3.3-1.8l-.359-.45"/>`,
  ),
  x: lucide(`<path d="M18 6 6 18"/><path d="m6 6 12 12"/>`),
};

export type IconName = keyof typeof icons;
