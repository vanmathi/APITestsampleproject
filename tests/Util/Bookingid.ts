import { request } from '@playwright/test';

export let firstBookingId: number;

export async function fetchFirstBookingId(req: typeof request) {
  const res = await req.get('/booking');
  const bookings = await res.json();
  if (!bookings.length) throw new Error('No bookings found');
  firstBookingId = bookings[0]?.bookingid;
  return firstBookingId;
}
