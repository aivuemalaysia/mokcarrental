import BookingPage from '@/app/booking/page';
import { metadata } from '@/app/my-bookings/page';
import { MOK_BOOKING_URL } from '@/lib/bookingHandoff';
import { STATIC_INDEXABLE_PATHS } from '@/lib/seo';

describe('legacy marketing booking routes', () => {
  it('permanently redirects to the official attributed fleet URL', () => {
    try {
      BookingPage();
    } catch (error) {
      expect((error as { digest?: string }).digest).toBe(
        'NEXT_REDIRECT;replace;' + MOK_BOOKING_URL + ';308;',
      );
      return;
    }
    throw new Error('Expected a permanent booking redirect');
  });

  it('excludes the redirected URL from the sitemap', () => {
    expect(STATIC_INDEXABLE_PATHS).not.toContain('/booking');
  });

  it('keeps the support page accessible without indexing it', () => {
    expect(metadata?.robots).toMatchObject({ index: false, follow: true });
  });
});
