


// app/rechercher.tsx

import { getOrCreateConversation } from '../auth/chatService';
import { supabase } from '../lib/supabase';

import { Feather, Ionicons } from '@expo/vector-icons';
import { useEffect, useState } from 'react';
import {
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from 'react-native';

import {
  AppHeader,
  BottomNav,
  GREEN,
  HelloCard,
  WHITE
} from '../components/AppShell';

import { useRouter } from 'expo-router';
import { useAppShell } from '../hooks/useAppShell';

export default function RechercherScreen() {
  const { isDark, toggleTheme, profile, prenom, handleLogout } = useAppShell();
  const router = useRouter();

  const [search, setSearch] = useState('');
  const [type, setType] = useState('');
  const [providers, setProviders] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const bg = isDark ? '#121212' : '#f5f5f5';
  const cardBg = isDark ? '#1E1E1E' : WHITE;
  const textCol = isDark ? '#fff' : '#222';
  const subCol = isDark ? '#aaa' : '#888';

  // ─────────────────────────────────────────────
  // CHAT START FUNCTION
  // ─────────────────────────────────────────────
  const startChat = async (providerId: string) => {
    const { data } = await supabase.auth.getUser();
    const user = data?.user;

    if (!user) return;

    const res = await getOrCreateConversation({
      client_id: user.id,
      provider_id: providerId,
      service_type: type || 'coiffure',
    });

    const conversation = res.conversation;

    if (conversation) {
      router.push(`/chat/${conversation.id}`);
    }
  };

  // ─────────────────────────────────────────────
  // FETCH PROVIDERS
  // ─────────────────────────────────────────────
  const fetchProviders = async () => {
    try {
      setLoading(true);

      let query = supabase
        .from('users')
        .select('*')
        .eq('is_provider', true)
        .eq('available', true);

      if (search.trim() !== '') {
        query = query.ilike('city', `%${search}%`);
      }

      if (type) {
        query = query.eq('provider_type', type);
      }

      const { data, error } = await query.order('rating', { ascending: false });

      if (error) {
        console.log(error.message);
        setProviders([]);
        return;
      }

      setProviders(data || []);
    } catch (e) {
      console.log(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProviders();
  }, [search, type]);

  return (
    <SafeAreaView style={[s.safe, { backgroundColor: bg }]}>
      <StatusBar barStyle={isDark ? 'light-content' : 'dark-content'} />

      <AppHeader
        profile={profile}
        isDark={isDark}
        onToggleTheme={toggleTheme}
        onLogout={handleLogout}
      />

      <ScrollView style={[s.scroll, { backgroundColor: bg }]}>

        <HelloCard prenom={prenom} isDark={isDark} />

        {/* SEARCH */}
        <View style={s.searchRow}>
          <View style={[s.searchBox, { backgroundColor: cardBg }]}>
            <Feather name="search" size={16} color={GREEN} />
            <TextInput
              style={[s.searchInput, { color: textCol }]}
              placeholder="Rechercher ville..."
              placeholderTextColor={GREEN}
              value={search}
              onChangeText={setSearch}
            />
          </View>

          <TouchableOpacity style={s.btnGreen}>
            <Ionicons name="location" size={20} color="#fff" />
          </TouchableOpacity>
        </View>

        {/* FILTERS */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {['coiffure', 'maquillage', 'manucure', 'pedicure'].map((item) => (
            <TouchableOpacity
              key={item}
              onPress={() => setType(item === type ? '' : item)}
              style={[
                s.filterBtn,
                {
                  backgroundColor: type === item ? GREEN : cardBg,
                  borderColor: GREEN
                }
              ]}
            >
              <Text style={{ color: type === item ? '#fff' : GREEN }}>
                {item}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* LIST */}
        {loading ? (
          <Text style={{ textAlign: 'center', marginTop: 20 }}>Chargement...</Text>
        ) : (
          providers.map((c) => (
            <View key={c.id} style={[s.coifCard, { backgroundColor: cardBg }]}>
              <View style={s.coifTop}>
                <View style={s.coifAvatar}>
                  <Ionicons name="person" size={32} color="#ccc" />
                </View>

                <View style={s.coifInfo}>
                  <Text style={[s.coifNom, { color: textCol }]}>
                    {c.first_name} {c.last_name}
                  </Text>

                  <Text style={{ color: subCol }}>{c.city}</Text>
                  <Text style={{ color: subCol }}>{c.provider_type}</Text>
                </View>
              </View>

              {/* 🔥 BOUTON CHAT */}
              <TouchableOpacity
                onPress={() => startChat(c.id)}
                style={{
                  backgroundColor: '#2D7A4F',
                  padding: 10,
                  borderRadius: 20,
                  marginTop: 10,
                  alignItems: 'center'
                }}
              >
                <Text style={{ color: '#fff', fontWeight: '600' }}>
                  Envoyer un message
                </Text>
              </TouchableOpacity>
            </View>
          ))
        )}

      </ScrollView>

      <BottomNav active="rechercher" isDark={isDark} />
    </SafeAreaView>
  );
}

// ─────────────────────────────────────────────
// STYLE
// ─────────────────────────────────────────────
const s = StyleSheet.create({
  safe: { flex: 1 },
  scroll: { flex: 1, padding: 16 },

  searchRow: {
    flexDirection: 'row',
    marginBottom: 10,
    gap: 8
  },

  searchBox: {
    flex: 1,
    flexDirection: 'row',
    padding: 10,
    borderRadius: 20,
    alignItems: 'center'
  },

  searchInput: {
    flex: 1,
    marginLeft: 8
  },

  btnGreen: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: GREEN,
    alignItems: 'center',
    justifyContent: 'center'
  },

  filterBtn: {
    padding: 10,
    borderRadius: 20,
    marginRight: 8,
    borderWidth: 1
  },

  coifCard: {
    padding: 15,
    borderRadius: 16,
    marginBottom: 10
  },

  coifTop: {
    flexDirection: 'row',
    alignItems: 'center'
  },

  coifAvatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10
  },

  coifInfo: {
    flex: 1
  },

  coifNom: {
    fontSize: 16,
    fontWeight: '700'
  }
});



















































// // app/rechercher.tsx
// import { supabase } from '../lib/supabase';

// import { Feather, Ionicons } from '@expo/vector-icons';
// import { useEffect, useState } from 'react';
// import {
//   SafeAreaView,
//   ScrollView,
//   StatusBar,
//   StyleSheet,
//   Text,
//   TextInput,
//   TouchableOpacity,
//   View
// } from 'react-native';

// import {
//   AppHeader,
//   BottomNav,
//   GREEN,
//   HelloCard,
//   WHITE
// } from '../components/AppShell';

// import { useAppShell } from '../hooks/useAppShell';

// export default function RechercherScreen() {
//   const { isDark, toggleTheme, profile, prenom, handleLogout } = useAppShell();

//   const [search, setSearch] = useState('');
//   const [type, setType] = useState('');
//   const [providers, setProviders] = useState<any[]>([]);
//   const [loading, setLoading] = useState(false);

//   const bg = isDark ? '#121212' : '#f5f5f5';
//   const cardBg = isDark ? '#1E1E1E' : WHITE;
//   const textCol = isDark ? '#fff' : '#222';
//   const subCol = isDark ? '#aaa' : '#888';

//   // =====================================================
//   // FETCH PROVIDERS
//   // =====================================================
//   const fetchProviders = async () => {
//     try {
//       setLoading(true);

//       let query = supabase
//         .from('users')
//         .select('*')
//         .eq('is_provider', true)
//         .eq('available', true);

//       // filtre ville
//       if (search.trim() !== '') {
//         query = query.ilike('city', `%${search}%`);
//       }

//       // filtre type prestation
//       if (type) {
//         query = query.eq('provider_type', type);
//       }

//       const { data, error } = await query.order('rating', { ascending: false });

//       if (error) {
//         console.log('Supabase error:', error.message);
//         setProviders([]);
//         return;
//       }

//       setProviders(data || []);
//     } catch (e) {
//       console.log('Fetch error:', e);
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchProviders();
//   }, [search, type]);

//   return (
//     <SafeAreaView style={[s.safe, { backgroundColor: bg }]}>
//       <StatusBar barStyle={isDark ? 'light-content' : 'dark-content'} />

//       <AppHeader
//         profile={profile}
//         isDark={isDark}
//         onToggleTheme={toggleTheme}
//         onLogout={handleLogout}
//       />

//       <ScrollView
//         style={[s.scroll, { backgroundColor: bg }]}
//         showsVerticalScrollIndicator={false}
//       >
//         <HelloCard prenom={prenom} isDark={isDark} />

//         {/* ================= SEARCH ================= */}
//         <View style={s.searchRow}>
//           <View style={[s.searchBox, { backgroundColor: cardBg }]}>
//             <Feather name="search" size={16} color={GREEN} style={{ marginRight: 6 }} />
//             <TextInput
//               style={[s.searchInput, { color: textCol }]}
//               placeholder="Rechercher ville..."
//               placeholderTextColor={GREEN}
//               value={search}
//               onChangeText={setSearch}
//             />
//           </View>

//           <TouchableOpacity style={s.btnGreen}>
//             <Ionicons name="location" size={20} color="#fff" />
//           </TouchableOpacity>
//         </View>

//         {/* ================= FILTERS ================= */}
//         <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: 12 }}>
//           {['coiffure', 'maquillage', 'manucure', 'pedicure'].map((item) => (
//             <TouchableOpacity
//               key={item}
//               onPress={() => setType(item === type ? '' : item)}
//               style={[
//                 s.filterBtn,
//                 {
//                   backgroundColor: type === item ? GREEN : cardBg,
//                   borderColor: GREEN
//                 }
//               ]}
//             >
//               <Text style={{ color: type === item ? '#fff' : GREEN }}>
//                 {item}
//               </Text>
//             </TouchableOpacity>
//           ))}
//         </ScrollView>

//         {/* ================= LIST ================= */}
//         {loading ? (
//           <Text style={{ textAlign: 'center', marginTop: 20 }}>
//             Chargement...
//           </Text>
//         ) : (
//           providers.map((c: any) => (
//             <View key={c.id} style={[s.coifCard, { backgroundColor: cardBg }]}>
//               <View style={s.coifTop}>
//                 <View style={s.coifAvatar}>
//                   <Ionicons name="person" size={32} color="#ccc" />
//                 </View>

//                 <View style={s.coifInfo}>
//                   <View style={s.nameRow}>
//                     <Text style={[s.coifNom, { color: textCol }]}>
//                       {c.first_name} {c.last_name}
//                     </Text>

//                     <View style={s.badge}>
//                       <Text style={s.badgeText}>
//                         ⭐ {c.rating ?? 5}
//                       </Text>
//                     </View>
//                   </View>

//                   <View style={s.infoRow}>
//                     <Ionicons name="location-outline" size={13} color="#aaa" />
//                     <Text style={[s.infoText, { color: subCol }]}>
//                       {c.city}
//                     </Text>
//                   </View>

//                   <View style={s.infoRow}>
//                     <Feather name="briefcase" size={13} color="#aaa" />
//                     <Text style={[s.infoText, { color: subCol }]}>
//                       {c.provider_type}
//                     </Text>
//                   </View>

//                   <View style={s.infoRow}>
//                     <Feather name="tag" size={13} color="#aaa" />
//                     <Text style={[s.infoText, { color: subCol }]}>
//                       À partir de {c.price_from ?? 0}€
//                     </Text>
//                   </View>
//                 </View>
//               </View>

//               <View style={s.actions}>
//                 <TouchableOpacity style={s.voirBtn}>
//                   <Text style={s.voirBtnText}>Voir profil</Text>
//                 </TouchableOpacity>

//                 <TouchableOpacity style={s.calBtn}>
//                   <Feather name="calendar" size={20} color="#555" />
//                 </TouchableOpacity>
//               </View>
//             </View>
//           ))
//         )}

//         <View style={{ height: 20 }} />
//       </ScrollView>

//       <BottomNav active="rechercher" isDark={isDark} />
//     </SafeAreaView>
//   );
// }

// // =====================================================
// // STYLES (IDENTIQUE)
// // =====================================================
// const s = StyleSheet.create({
//   safe: { flex: 1 },
//   scroll: { flex: 1, paddingHorizontal: 16, paddingTop: 16 },

//   searchRow: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     marginBottom: 16,
//     gap: 8
//   },

//   searchBox: {
//     flex: 1,
//     flexDirection: 'row',
//     alignItems: 'center',
//     borderRadius: 30,
//     borderWidth: 1,
//     borderColor: '#ddd',
//     paddingHorizontal: 14,
//     paddingVertical: 11
//   },

//   searchInput: {
//     flex: 1,
//     fontSize: 14,
//     padding: 0
//   },

//   btnGreen: {
//     width: 46,
//     height: 46,
//     borderRadius: 23,
//     backgroundColor: GREEN,
//     alignItems: 'center',
//     justifyContent: 'center'
//   },

//   filterBtn: {
//     paddingHorizontal: 14,
//     paddingVertical: 8,
//     borderRadius: 20,
//     borderWidth: 1,
//     marginRight: 8
//   },

//   coifCard: {
//     borderRadius: 16,
//     padding: 16,
//     marginBottom: 14,
//     shadowColor: '#000',
//     shadowOpacity: 0.05,
//     shadowRadius: 6,
//     shadowOffset: { width: 0, height: 2 },
//     elevation: 2
//   },

//   coifTop: {
//     flexDirection: 'row',
//     marginBottom: 14
//   },

//   coifAvatar: {
//     width: 72,
//     height: 72,
//     borderRadius: 36,
//     backgroundColor: '#f0f0f0',
//     alignItems: 'center',
//     justifyContent: 'center',
//     marginRight: 14
//   },

//   coifInfo: { flex: 1 },

//   nameRow: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     marginBottom: 6
//   },

//   coifNom: {
//     fontSize: 15,
//     fontWeight: '800'
//   },

//   badge: {
//     borderWidth: 1,
//     borderColor: GREEN,
//     borderRadius: 20,
//     paddingHorizontal: 8,
//     paddingVertical: 2
//   },

//   badgeText: {
//     color: GREEN,
//     fontSize: 12,
//     fontWeight: '600'
//   },

//   infoRow: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: 6,
//     marginBottom: 4
//   },

//   infoText: {
//     fontSize: 13
//   },

//   actions: {
//     flexDirection: 'row',
//     gap: 10
//   },

//   voirBtn: {
//     flex: 1,
//     backgroundColor: GREEN,
//     borderRadius: 30,
//     paddingVertical: 13,
//     alignItems: 'center'
//   },

//   voirBtnText: {
//     color: '#fff',
//     fontSize: 15,
//     fontWeight: '600'
//   },

//   calBtn: {
//     width: 46,
//     height: 46,
//     borderRadius: 12,
//     borderWidth: 1,
//     alignItems: 'center',
//     justifyContent: 'center'
//   }
// });


























// // // app/rechercher.tsx
// // import { Feather, Ionicons } from '@expo/vector-icons';
// // import { useState } from 'react';
// // import { SafeAreaView, ScrollView, StatusBar, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
// // import { AppHeader, BottomNav, GREEN, HelloCard, WHITE } from '../components/AppShell';
// // import { useAppShell } from '../hooks/useAppShell';

// // const coiffeurs = [
// //   { id: '1', nom: 'BAZILE',       ville: 'Creil',              type: 'En salon', contact: 'Contact réservé aux clients' },
// //   { id: '2', nom: 'Braidsby Ty',  ville: 'Stains',             type: 'En salon', contact: 'Contact réservé aux clients' },
// //   { id: '3', nom: 'braidsbyalix', ville: 'Le Plessis-Trévise', type: 'En salon', contact: 'Contact réservé aux clients' },
// // ];

// // export default function RechercherScreen() {
// //   const { isDark, toggleTheme, profile, prenom, handleLogout } = useAppShell();
// //   const [search, setSearch] = useState('');

// //   const bg      = isDark ? '#121212' : '#f5f5f5';
// //   const cardBg  = isDark ? '#1E1E1E' : WHITE;
// //   const textCol = isDark ? '#fff'    : '#222';
// //   const subCol  = isDark ? '#aaa'    : '#888';

// //   return (
// //     <SafeAreaView style={[s.safe, { backgroundColor: bg }]}>
// //       <StatusBar barStyle={isDark ? 'light-content' : 'dark-content'} />
// //       <AppHeader profile={profile} isDark={isDark} onToggleTheme={toggleTheme} onLogout={handleLogout} />

// //       <ScrollView style={[s.scroll, { backgroundColor: bg }]} showsVerticalScrollIndicator={false}>
// //         <HelloCard prenom={prenom} isDark={isDark} />

// //         {/* Barre de recherche */}
// //         <View style={s.searchRow}>
// //           <View style={[s.searchBox, { backgroundColor: cardBg }]}>
// //             <Feather name="search" size={16} color={GREEN} style={{ marginRight: 6 }} />
// //             <TextInput style={[s.searchInput, { color: textCol }]} placeholder="Rechercher ville..." placeholderTextColor={GREEN} value={search} onChangeText={setSearch} />
// //           </View>
// //           <TouchableOpacity style={s.btnGreen}><Ionicons name="location" size={20} color="#fff" /></TouchableOpacity>
// //           <TouchableOpacity style={[s.btnOutline, { backgroundColor: cardBg }]}><Feather name="sliders" size={18} color="#555" /></TouchableOpacity>
// //           <TouchableOpacity style={[s.btnOutline, { backgroundColor: cardBg }]}>
// //             <Feather name="filter" size={18} color="#555" />
// //             <View style={s.filterDot} />
// //           </TouchableOpacity>
// //         </View>

// //         {coiffeurs.map((c) => (
// //           <View key={c.id} style={[s.coifCard, { backgroundColor: cardBg }]}>
// //             <View style={s.coifTop}>
// //               <View style={s.coifAvatar}><Ionicons name="person" size={32} color="#ccc" /></View>
// //               <View style={s.coifInfo}>
// //                 <View style={s.nameRow}>
// //                   <Text style={[s.coifNom, { color: textCol }]}>{c.nom}</Text>
// //                   <View style={s.badge}><Text style={s.badgeText}>Disponible</Text></View>
// //                 </View>
// //                 <View style={s.infoRow}><Ionicons name="location-outline" size={13} color="#aaa" /><Text style={[s.infoText, { color: subCol }]}>{c.ville}</Text></View>
// //                 <View style={s.infoRow}><Feather name="clock" size={13} color="#aaa" /><Text style={[s.infoText, { color: subCol }]}>{c.type}</Text></View>
// //                 <View style={s.infoRow}><Feather name="lock" size={13} color="#aaa" /><Text style={[s.infoText, { color: subCol }]}>{c.contact}</Text></View>
// //               </View>
// //             </View>
// //             <View style={s.actions}>
// //               <TouchableOpacity style={s.voirBtn}><Text style={s.voirBtnText}>Voir profil</Text></TouchableOpacity>
// //               <TouchableOpacity style={[s.calBtn, { borderColor: isDark ? '#333' : '#ddd' }]}><Feather name="calendar" size={20} color="#555" /></TouchableOpacity>
// //             </View>
// //           </View>
// //         ))}
// //         <View style={{ height: 20 }} />
// //       </ScrollView>

// //       <BottomNav active="rechercher" isDark={isDark} />
// //     </SafeAreaView>
// //   );
// // }

// // const s = StyleSheet.create({
// //   safe:        { flex: 1 },
// //   scroll:      { flex: 1, paddingHorizontal: 16, paddingTop: 16 },
// //   searchRow:   { flexDirection: 'row', alignItems: 'center', marginBottom: 16, gap: 8 },
// //   searchBox:   { flex: 1, flexDirection: 'row', alignItems: 'center', borderRadius: 30, borderWidth: 1, borderColor: '#ddd', paddingHorizontal: 14, paddingVertical: 11 },
// //   searchInput: { flex: 1, fontSize: 14, padding: 0 },
// //   btnGreen:    { width: 46, height: 46, borderRadius: 23, backgroundColor: GREEN, alignItems: 'center', justifyContent: 'center' },
// //   btnOutline:  { width: 46, height: 46, borderRadius: 23, borderWidth: 1, borderColor: '#ddd', alignItems: 'center', justifyContent: 'center', position: 'relative' },
// //   filterDot:   { position: 'absolute', top: 6, right: 7, width: 9, height: 9, borderRadius: 5, backgroundColor: GREEN, borderWidth: 1.5, borderColor: '#fff' },
// //   coifCard:    { borderRadius: 16, padding: 16, marginBottom: 14, shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 6, shadowOffset: { width: 0, height: 2 }, elevation: 2 },
// //   coifTop:     { flexDirection: 'row', marginBottom: 14 },
// //   coifAvatar:  { width: 72, height: 72, borderRadius: 36, backgroundColor: '#f0f0f0', alignItems: 'center', justifyContent: 'center', marginRight: 14 },
// //   coifInfo:    { flex: 1 },
// //   nameRow:     { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 6, flexWrap: 'wrap', gap: 4 },
// //   coifNom:     { fontSize: 15, fontWeight: '800' },
// //   badge:       { borderWidth: 1.5, borderColor: GREEN, borderRadius: 20, paddingHorizontal: 10, paddingVertical: 3 },
// //   badgeText:   { color: GREEN, fontSize: 12, fontWeight: '600' },
// //   infoRow:     { flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 4 },
// //   infoText:    { fontSize: 13 },
// //   actions:     { flexDirection: 'row', alignItems: 'center', gap: 10 },
// //   voirBtn:     { flex: 1, backgroundColor: GREEN, borderRadius: 30, paddingVertical: 13, alignItems: 'center' },
// //   voirBtnText: { color: '#fff', fontSize: 15, fontWeight: '600' },
// //   calBtn:      { width: 46, height: 46, borderRadius: 12, borderWidth: 1, alignItems: 'center', justifyContent: 'center' },
// // });





















