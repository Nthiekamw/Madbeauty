import { supabase } from '../lib/supabase';

// ─────────────────────────────────────────────
// CREATE BOOKING
// ─────────────────────────────────────────────
export const createBooking = async ({
  client_id,
  provider_id,
  service_type,
  date_time,
  price
}) => {
  const { data, error } = await supabase
    .from('bookings')
    .insert([
      {
        client_id,
        provider_id,
        service_type,
        date_time,
        price,
        status: 'pending'
      }
    ])
    .select()
    .single();

  if (error) return { error };
  return { booking: data };
};

// ─────────────────────────────────────────────
// GET CLIENT BOOKINGS
// ─────────────────────────────────────────────
export const getClientBookings = async (client_id) => {
  const { data, error } = await supabase
    .from('bookings')
    .select('*, users!bookings_provider_id_fkey(first_name,last_name,city,provider_type)')
    .eq('client_id', client_id)
    .order('created_at', { ascending: false });

  if (error) return { error };
  return { bookings: data };
};

// ─────────────────────────────────────────────
// GET PROVIDER BOOKINGS
// ─────────────────────────────────────────────
export const getProviderBookings = async (provider_id) => {
  const { data, error } = await supabase
    .from('bookings')
    .select('*, users!bookings_client_id_fkey(first_name,last_name,phone)')
    .eq('provider_id', provider_id)
    .order('date_time', { ascending: true });

  if (error) return { error };
  return { bookings: data };
};

// ─────────────────────────────────────────────
// UPDATE STATUS (accept / reject / done)
// ─────────────────────────────────────────────
export const updateBookingStatus = async (booking_id, status) => {
  const { data, error } = await supabase
    .from('bookings')
    .update({ status })
    .eq('id', booking_id)
    .select()
    .single();

  if (error) return { error };
  return { booking: data };
};
