import catalog from '../data/events.json';

export type Category = 'Concerts' | 'Sports' | 'Shows' | 'Festivals';
export interface EventSession {
  venue: string;
  date: string;
  time: string;
}
export interface CatalogEvent {
  title: string;
  slug: string;
  date: string;
  venue: string;
  price: number;
  image?: string | null;
  heroImage?: string | null;
  portrait?: string | null;
  category: string;
  home?: boolean;
  sessions?: EventSession[];
}
export const events: CatalogEvent[] = catalog;
export const eventBySlug = (slug: string) => events.find((event) => event.slug === slug);
export function sessionsFor(event: CatalogEvent): EventSession[] {
  return event.sessions?.length
    ? event.sessions
    : [{ venue: event.venue, date: event.date, time: '7:30 PM' }];
}
export function catalogSectionPrice(price: number, section: string) {
  const multiplier: Record<string, number> = {
    VIP: 1.25,
    A: 1,
    B: 0.8,
    C: 0.6,
    'T.GOLD': 1,
    'T.BRONZ': 0.8,
    'T.STANDARD': 0.6,
  };
  return Math.round(price * (multiplier[section] || 1) * 100) / 100;
}
export function sectionsFor(event: CatalogEvent) {
  const sports = event.category === 'Sports';
  const names = sports ? ['VIP', 'T.GOLD', 'T.BRONZ', 'T.STANDARD'] : ['VIP', 'A', 'B', 'C'];
  const original =
    event.slug === 'adele'
      ? [450, 400, 300, 200]
      : event.slug === 'chelsea-liverpool'
        ? [400, 325, 300, 200]
        : undefined;
  return names.map((name, index) => ({
    name,
    price: original?.[index] ?? catalogSectionPrice(event.price, name),
  }));
}
