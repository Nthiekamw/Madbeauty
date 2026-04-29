

import * as Location from 'expo-location'; // 👈 AJOUT IMPORTANT
import { supabase } from '../lib/supabase';

// ─────────────────────────────────────────────────────────────────────────────
// INSCRIPTION CLIENT
// ─────────────────────────────────────────────────────────────────────────────
export const signUpClient = async (email, password, extra = {}) => {
  const { data, error } = await supabase.auth.signUp({ email, password });
  if (error) return { error };

  const user = data.user;
  if (!user) return { error: new Error('Aucun utilisateur retourné') };

  const { error: insertError } = await supabase.from('users').insert([{
    id:         user.id,
    email,
    role:       'client',
    first_name: extra.first_name ?? null,
    last_name:  extra.last_name  ?? null,
    phone:      extra.phone      ?? null,
    city:       extra.city       ?? null,
    address:    extra.address    ?? null,
  }]);

  if (insertError) return { error: insertError };
  return { success: true };
};

// ─────────────────────────────────────────────────────────────────────────────
// INSCRIPTION PRESTATAIRE (MODIFIÉ AVEC GPS)
// ─────────────────────────────────────────────────────────────────────────────
export const signUpProvider = async (email, password, extra = {}) => {
  const { data, error } = await supabase.auth.signUp({ email, password });
  if (error) return { error };

  const user = data.user;
  if (!user) return { error: new Error('Aucun utilisateur retourné') };

  // ─────────────────────────────────────────
  // 📍 GÉOLOCALISATION AJOUTÉE ICI
  // ─────────────────────────────────────────
  let latitude = null;
  let longitude = null;

  try {
    const { status } = await Location.requestForegroundPermissionsAsync();

    if (status === 'granted') {
      const loc = await Location.getCurrentPositionAsync({});
      latitude = loc.coords.latitude;
      longitude = loc.coords.longitude;
    }
  } catch (e) {
    console.log('GPS error:', e);
  }

  const { error: insertError } = await supabase.from('users').insert([{
    id:            user.id,
    email,
    role:          'provider',
    first_name:    extra.first_name    ?? null,
    last_name:     extra.last_name     ?? null,
    phone:         extra.phone         ?? null,
    city:          extra.city          ?? null,
    address:       extra.address       ?? null,
    provider_type: extra.provider_type ?? null,
    work_location: extra.work_location ?? null,
    bio:           extra.bio           ?? null,
    experience:    extra.experience    ?? null,

    // 👇 AJOUT IMPORTANT
    is_provider: true,
    latitude,
    longitude,
  }]);

  if (insertError) return { error: insertError };
  return { success: true };
};

// ─────────────────────────────────────────────────────────────────────────────
// CONNEXION
// ─────────────────────────────────────────────────────────────────────────────
export const signIn = async (email, password) => {
  const { data, error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) return { error };
  return { user: data.user };
};

// ─────────────────────────────────────────────────────────────────────────────
// PROFIL
// ─────────────────────────────────────────────────────────────────────────────
export const getProfile = async (userId) => {
  const { data, error } = await supabase
    .from('users')
    .select('*')
    .eq('id', userId)
    .single();

  if (error) return { error };
  return { profile: data };
};

// ─────────────────────────────────────────────────────────────────────────────
// ROLE
// ─────────────────────────────────────────────────────────────────────────────
export const getRole = async (userId) => {
  const { data, error } = await supabase
    .from('users')
    .select('role')
    .eq('id', userId)
    .single();

  if (error) return null;
  return data?.role ?? null;
};

// ─────────────────────────────────────────────────────────────────────────────
// RESET PASSWORD
// ─────────────────────────────────────────────────────────────────────────────
export const resetPassword = async (email) => {
  const { error } = await supabase.auth.resetPasswordForEmail(email, {
    redirectTo: 'madbeauty://reset-password',
  });

  if (error) return { error };
  return { success: true };
};

// ─────────────────────────────────────────────────────────────────────────────
// LOGOUT
// ─────────────────────────────────────────────────────────────────────────────
export const signOut = async () => {
  const { error } = await supabase.auth.signOut();
  if (error) return { error };
  return { success: true };
};










































// import { supabase } from '../lib/supabase';

// // ─────────────────────────────────────────────────────────────────────────────
// // INSCRIPTION CLIENT
// // ─────────────────────────────────────────────────────────────────────────────
// export const signUpClient = async (email, password, extra = {}) => {
//   const { data, error } = await supabase.auth.signUp({ email, password });
//   if (error) return { error };

//   const user = data.user;
//   if (!user) return { error: new Error('Aucun utilisateur retourné') };

//   const { error: insertError } = await supabase.from('users').insert([{
//     id:         user.id,
//     email,
//     role:       'client',
//     first_name: extra.first_name ?? null,
//     last_name:  extra.last_name  ?? null,
//     phone:      extra.phone      ?? null,
//     city:       extra.city       ?? null,
//     address:    extra.address    ?? null,
//   }]);

//   if (insertError) return { error: insertError };
//   return { success: true };
// };

// // ─────────────────────────────────────────────────────────────────────────────
// // INSCRIPTION PRESTATAIRE
// // ─────────────────────────────────────────────────────────────────────────────
// export const signUpProvider = async (email, password, extra = {}) => {
//   const { data, error } = await supabase.auth.signUp({ email, password });
//   if (error) return { error };

//   const user = data.user;
//   if (!user) return { error: new Error('Aucun utilisateur retourné') };

//   const { error: insertError } = await supabase.from('users').insert([{
//     id:            user.id,
//     email,
//     role:          'provider',
//     first_name:    extra.first_name    ?? null,
//     last_name:     extra.last_name     ?? null,
//     phone:         extra.phone         ?? null,
//     city:          extra.city          ?? null,
//     address:       extra.address       ?? null,
//     provider_type: extra.provider_type ?? null, // 'hairdresser' | 'makeup' | 'manicure'
//     work_location: extra.work_location ?? null, // 'home' | 'client' | 'both'
//     bio:           extra.bio           ?? null,
//     experience:    extra.experience    ?? null,
//   }]);

//   if (insertError) return { error: insertError };
//   return { success: true };
// };

// // ─────────────────────────────────────────────────────────────────────────────
// // CONNEXION (commune client + prestataire)
// // ─────────────────────────────────────────────────────────────────────────────
// export const signIn = async (email, password) => {
//   const { data, error } = await supabase.auth.signInWithPassword({ email, password });
//   if (error) return { error };
//   return { user: data.user };
// };

// // ─────────────────────────────────────────────────────────────────────────────
// // RÉCUPÉRER LE PROFIL COMPLET
// // ─────────────────────────────────────────────────────────────────────────────
// export const getProfile = async (userId) => {
//   const { data, error } = await supabase
//     .from('users')
//     .select('*')
//     .eq('id', userId)
//     .single();
//   if (error) return { error };
//   return { profile: data };
// };

// // ─────────────────────────────────────────────────────────────────────────────
// // RÉCUPÉRER LE RÔLE UNIQUEMENT (utilisé par _layout)
// // ─────────────────────────────────────────────────────────────────────────────
// export const getRole = async (userId) => {
//   const { data, error } = await supabase
//     .from('users')
//     .select('role')
//     .eq('id', userId)
//     .single();
//   if (error) return null;
//   return data?.role ?? null;
// };

// // ─────────────────────────────────────────────────────────────────────────────
// // MOT DE PASSE OUBLIÉ
// // ─────────────────────────────────────────────────────────────────────────────
// export const resetPassword = async (email) => {
//   const { error } = await supabase.auth.resetPasswordForEmail(email, {
//     redirectTo: 'madbeauty://reset-password',
//   });
//   if (error) return { error };
//   return { success: true };
// };

// // ─────────────────────────────────────────────────────────────────────────────
// // DÉCONNEXION
// // ─────────────────────────────────────────────────────────────────────────────
// export const signOut = async () => {
//   const { error } = await supabase.auth.signOut();
//   if (error) return { error };
//   return { success: true };
// };












// import { supabase } from '../lib/supabase';






// // ── INSCRIPTION ───────────────────────────────────────────────────────────────
// // extra = { first_name, last_name, phone, city, address,
// //           provider_type, work_location, bio, experience }
// export const signUp = async (email, password, role, extra = {}) => {
//   const { data, error } = await supabase.auth.signUp({ email, password });
//   if (error) return { error };

//   const user = data.user;
//   if (!user) return { error: new Error('Aucun utilisateur retourné') };

//   const { error: insertError } = await supabase.from('users').insert([{
//     id:            user.id,
//     email,
//     role,
//     first_name:    extra.first_name    ?? null,
//     last_name:     extra.last_name     ?? null,
//     phone:         extra.phone         ?? null,
//     city:          extra.city          ?? null,
//     address:       extra.address       ?? null,
//     provider_type: extra.provider_type ?? null,
//     work_location: extra.work_location ?? null,  // 'home' | 'client' | 'both'
//     bio:           extra.bio           ?? null,
//     experience:    extra.experience    ?? null,
//   }]);

//   if (insertError) return { error: insertError };
//   return { success: true };
// };

// // ── CONNEXION ─────────────────────────────────────────────────────────────────
// export const signIn = async (email, password) => {
//   const { data, error } = await supabase.auth.signInWithPassword({ email, password });
//   if (error) return { error };
//   return { user: data.user };
// };

// // ── PROFIL ────────────────────────────────────────────────────────────────────
// export const getProfile = async (userId) => {
//   const { data, error } = await supabase
//     .from('users').select('*').eq('id', userId).single();
//   if (error) return { error };
//   return { profile: data };
// };

// // ── MOT DE PASSE OUBLIÉ ───────────────────────────────────────────────────────
// export const resetPassword = async (email) => {
//   const { error } = await supabase.auth.resetPasswordForEmail(email, {
//     redirectTo: 'madbeauty://reset-password',
//   });
//   if (error) return { error };
//   return { success: true };
// };

// // ── DÉCONNEXION ───────────────────────────────────────────────────────────────
// export const signOut = async () => {
//   const { error } = await supabase.auth.signOut();
//   if (error) return { error };
//   return { success: true };
// };




















// import { supabase } from '../lib/supabase';

// // ── INSCRIPTION ───────────────────────────────────────────────────────────────
// // extra = { first_name, last_name, phone, provider_type }
// export const signUp = async (email, password, role, extra = {}) => {
//   const { data, error } = await supabase.auth.signUp({ email, password });
//   if (error) return { error };

//   const user = data.user;
//   if (!user) return { error: new Error('Aucun utilisateur retourné') };

//   const { error: insertError } = await supabase.from('users').insert([{
//     id:            user.id,
//     email,
//     role,
//     first_name:    extra.first_name    ?? null,
//     last_name:     extra.last_name     ?? null,
//     phone:         extra.phone         ?? null,
//     provider_type: extra.provider_type ?? null,
//   }]);

//   if (insertError) return { error: insertError };
//   return { success: true };
// };

// // ── CONNEXION ─────────────────────────────────────────────────────────────────
// export const signIn = async (email, password) => {
//   const { data, error } = await supabase.auth.signInWithPassword({ email, password });
//   if (error) return { error };
//   return { user: data.user };
// };

// // ── PROFIL ────────────────────────────────────────────────────────────────────
// export const getProfile = async (userId) => {
//   const { data, error } = await supabase
//     .from('users')
//     .select('*')
//     .eq('id', userId)
//     .single();
//   if (error) return { error };
//   return { profile: data };
// };

// // ── MOT DE PASSE OUBLIÉ ───────────────────────────────────────────────────────
// export const resetPassword = async (email) => {
//   const { error } = await supabase.auth.resetPasswordForEmail(email, {
//     redirectTo: 'madbeauty://reset-password',
//   });
//   if (error) return { error };
//   return { success: true };
// };

// // ── DÉCONNEXION ───────────────────────────────────────────────────────────────
// export const signOut = async () => {
//   const { error } = await supabase.auth.signOut();
//   if (error) return { error };
//   return { success: true };
// };






























// import { supabase } from '../lib/supabase';

// export const signUp = async (email, password, role) => {
//   const { data, error } = await supabase.auth.signUp({
//     email,
//     password,
//   });

//   if (error) return { error };

//   const user = data.user;

//   if (!user) return { error: new Error('No user returned') };

//   const { error: insertError } = await supabase.from('users').insert([
//     {
//       id: user.id,
//       email,
//       role,
//     },
//   ]);

//   if (insertError) return { error: insertError };

//   return { success: true };
// };

// export const signIn = async (email, password) => {
//   const { data, error } = await supabase.auth.signInWithPassword({
//     email,
//     password,
//   });

//   if (error) return { error };

//   return { user: data.user };
// };

// export const getProfile = async (userId) => {
//   const { data, error } = await supabase
//     .from('users')
//     .select('*')
//     .eq('id', userId)
//     .single();

//   if (error) return { error };

//   return { profile: data };
// };





























// // import { supabase } from '../lib/supabase';

// // //
// // // INSCRIPTION
// // //
// // export const signUp = async (email, password, role) => {
// //   const { data, error } = await supabase.auth.signUp({
// //     email,
// //     password,
// //   });

// //   if (error) return { error };

// //   const user = data.user;

// //   const { error: insertError } = await supabase.from('users').insert([
// //     {
// //       id: user.id,
// //       email: email,
// //       role: role,
// //     },
// //   ]);

// //   if (insertError) return { error: insertError };

// //   return { success: true };
// // };

// // //
// // // LOGIN
// // //
// // export const signIn = async (email, password) => {
// //   const { data, error } = await supabase.auth.signInWithPassword({
// //     email,
// //     password,
// //   });

// //   if (error) return { error };

// //   return { user: data.user };
// // };

// // //
// // // GET PROFILE
// // //
// // export const getProfile = async (userId) => {
// //   const { data, error } = await supabase
// //     .from('users')
// //     .select('*')
// //     .eq('id', userId)
// //     .single();

// //   if (error) return { error };

// //   return { profile: data };
// // };