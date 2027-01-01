import { BellRing, CreditCard, MapPinned, CalendarDays } from 'lucide-react';

export const playerBenefits = [
  {
    icon: MapPinned, heading: 'Find a game nearby',
    copy: 'Open Explore Map to see where people are playing. Check the venue, start time and price, then book your spot.',
  },
  {
    icon: CalendarDays, heading: 'Travelling? Pack your paddle.',
    copy: 'Explore games at your destination, look ahead to the dates you’ll be there and book before you go.',
  },
  {
    icon: BellRing, heading: 'First in, best dressed',
    copy: 'Game full? Join the waitlist and turn on alerts. When a spot opens, everyone eligible gets the same chance. The first to confirm gets the spot.',
  },
  {
    icon: CreditCard, heading: 'Something come up?',
    copy: 'Check your club’s cancellation deadline in the app. If your booking qualifies, you’ll get credit towards another game at the same club.',
  },
];
