import { permanentRedirect } from 'next/navigation';
import { MOK_BOOKING_URL } from '@/lib/bookingHandoff';

export default function BookingPage() {
  // Never forward old vehicle IDs or customer query parameters to the PWA.
  permanentRedirect(MOK_BOOKING_URL);
}
