import { supabase } from '../lib/supabase';

// ─────────────────────────────
// CREATE / GET CONVERSATION
// ─────────────────────────────
export const getOrCreateConversation = async ({
  client_id,
  provider_id,
  service_type,
}) => {
  const { data: existing } = await supabase
    .from('conversations')
    .select('*')
    .eq('client_id', client_id)
    .eq('provider_id', provider_id)
    .eq('service_type', service_type)
    .maybeSingle();

  if (existing) return { conversation: existing };

  const { data, error } = await supabase
    .from('conversations')
    .insert([
      { client_id, provider_id, service_type }
    ])
    .select()
    .single();

  return { conversation: data, error };
};

// ─────────────────────────────
// SEND MESSAGE
// ─────────────────────────────
export const sendMessage = async ({
  conversation_id,
  sender_id,
  message,
}) => {
  const { data, error } = await supabase
    .from('messages')
    .insert([
      { conversation_id, sender_id, message }
    ])
    .select()
    .single();

  return { message: data, error };
};

// ─────────────────────────────
// GET CONVERSATIONS
// ─────────────────────────────
export const getConversations = async (user_id) => {
  const { data, error } = await supabase
    .from('conversations')
    .select(`
      *,
      client:users!conversations_client_id_fkey(id,first_name,last_name,avatar_url),
      provider:users!conversations_provider_id_fkey(id,first_name,last_name,avatar_url)
    `)
    .or(`client_id.eq.${user_id},provider_id.eq.${user_id}`)
    .order('created_at', { ascending: false });

  return { conversations: data, error };
};

// ─────────────────────────────
// GET MESSAGES
// ─────────────────────────────
export const getMessages = async (conversation_id) => {
  const { data, error } = await supabase
    .from('messages')
    .select('*')
    .eq('conversation_id', conversation_id)
    .order('created_at', { ascending: true });

  return { messages: data, error };
};




















// import { supabase } from '../lib/supabase';

// // ─────────────────────────────
// // GET OR CREATE CONVERSATION
// // ─────────────────────────────
// export const getOrCreateConversation = async ({
//   client_id,
//   provider_id,
//   service_type,
// }) => {
//   const { data: existing, error: checkError } = await supabase
//     .from('conversations')
//     .select('*')
//     .eq('client_id', client_id)
//     .eq('provider_id', provider_id)
//     .eq('service_type', service_type)
//     .maybeSingle();

//   if (checkError) return { error: checkError };
//   if (existing) return { conversation: existing };

//   const { data, error } = await supabase
//     .from('conversations')
//     .insert([
//       {
//         client_id,
//         provider_id,
//         service_type,
//         created_at: new Date().toISOString(),
//       },
//     ])
//     .select()
//     .single();

//   if (error) return { error };

//   return { conversation: data };
// };

// // ─────────────────────────────
// // SEND MESSAGE
// // ─────────────────────────────
// export const sendMessage = async ({
//   conversation_id,
//   sender_id,
//   message,
// }) => {
//   const { data, error } = await supabase
//     .from('messages')
//     .insert([
//       {
//         conversation_id,
//         sender_id,
//         message,
//         created_at: new Date().toISOString(),
//       },
//     ])
//     .select()
//     .single();

//   if (error) return { error };

//   return { message: data };
// };

// // ─────────────────────────────
// // GET CONVERSATIONS LIST
// // ─────────────────────────────
// export const getConversations = async (user_id) => {
//   const { data, error } = await supabase
//     .from('conversations')
//     .select(`
//       *,
//       client:users!conversations_client_id_fkey(
//         first_name,
//         last_name,
//         avatar_url
//       ),
//       provider:users!conversations_provider_id_fkey(
//         first_name,
//         last_name,
//         avatar_url,
//         provider_type
//       )
//     `)
//     .or(`client_id.eq.${user_id},provider_id.eq.${user_id}`)
//     .order('created_at', { ascending: false });

//   if (error) return { error };

//   return { conversations: data };
// };

// // ─────────────────────────────
// // GET MESSAGES
// // ─────────────────────────────
// export const getMessages = async (conversation_id) => {
//   const { data, error } = await supabase
//     .from('messages')
//     .select('*')
//     .eq('conversation_id', conversation_id)
//     .order('created_at', { ascending: true });

//   if (error) return { error };

//   return { messages: data };
// };
