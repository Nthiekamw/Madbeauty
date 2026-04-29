// components/AppShell.tsx

import { Feather, Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React from 'react';
import { Alert, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { supabase } from '../lib/supabase';

export const GREEN = '#2D7A4F';
export const GREEN_LIGHT = '#E8F5EE';
export const WHITE = '#FFFFFF';

type TabItem = {
  key: string;
  label: string;
  icon: string;
  lib: 'ion' | 'feather';
  route: string;
};

const TABS: TabItem[] = [
  { key: 'index', label: 'Accueil', icon: 'home-outline', lib: 'ion', route: '/' },
  { key: 'rechercher', label: 'Rechercher', icon: 'search', lib: 'feather', route: '/rechercher' },
  { key: 'rendez-vous', label: 'Rendez-vous', icon: 'calendar', lib: 'feather', route: '/rendez-vous' },
  { key: 'chat', label: 'Chat', icon: 'chatbubble-outline', lib: 'ion', route: '/chat' },
];

// ───────────────────────────── BottomNav ─────────────────────────────
export function BottomNav({
  active,
  isDark,
}: {
  active: string;
  isDark: boolean;
}) {
  const barBg = isDark ? '#1E1E1E' : WHITE;

  return (
    <View
      style={[
        nav.bar,
        { backgroundColor: barBg, borderTopColor: isDark ? '#333' : '#eee' },
      ]}
    >
      {TABS.map((tab) => {
        const isActive = active === tab.key;
        const color = isActive ? GREEN : '#888';

        return (
          <TouchableOpacity
            key={tab.key}
            style={nav.item}
            onPress={() => router.replace(tab.route as any)}
          >
            <View style={[nav.iconWrap, isActive && nav.iconWrapActive]}>
              {tab.lib === 'ion' ? (
                <Ionicons name={tab.icon as any} size={24} color={color} />
              ) : (
                <Feather name={tab.icon as any} size={22} color={color} />
              )}
            </View>

            <Text style={[nav.label, isActive && nav.labelActive]}>
              {tab.label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

// ───────────────────────────── Header ─────────────────────────────
export function AppHeader({
  profile,
  isDark,
  onToggleTheme,
  onLogout, // 👈 maintenant optionnel
}: {
  profile: { first_name?: string; last_name?: string } | null;
  isDark: boolean;
  onToggleTheme: () => void;
  onLogout?: () => void;
}) {
  const headerBg = isDark ? '#1E1E1E' : WHITE;
  const iconCol = isDark ? '#ccc' : '#666';

  const initials = profile
    ? `${profile.first_name?.[0] ?? ''}${profile.last_name?.[0] ?? ''}`.toUpperCase()
    : '';

  // fallback logout si pas fourni
  const handleLogout = async () => {
    Alert.alert('Déconnexion', 'Voulez-vous vous déconnecter ?', [
      { text: 'Annuler', style: 'cancel' },
      {
        text: 'Déconnecter',
        style: 'destructive',
        onPress: async () => {
          await supabase.auth.signOut();
          router.replace('/auth');
        },
      },
    ]);
  };

  return (
    <View
      style={[
        h.header,
        { backgroundColor: headerBg, borderBottomColor: isDark ? '#333' : '#eee' },
      ]}
    >
      {/* LEFT */}
      <View style={h.left}>
        <View style={[h.avatar, { backgroundColor: GREEN_LIGHT }]}>
          {initials ? (
            <Text style={h.initials}>{initials}</Text>
          ) : (
            <Ionicons name="people" size={20} color="#666" />
          )}
        </View>

        <Text style={[h.title, { color: isDark ? '#fff' : '#333' }]}>
          Mon Espace
        </Text>
      </View>

      {/* RIGHT */}
      <View style={h.right}>
        <TouchableOpacity style={h.btn} onPress={onToggleTheme}>
          <Feather name={isDark ? 'moon' : 'sun'} size={20} color={iconCol} />
        </TouchableOpacity>

        <TouchableOpacity style={h.btn}>
          <Ionicons name="notifications-outline" size={22} color="#e53935" />
          <View style={h.dot} />
        </TouchableOpacity>

        <TouchableOpacity style={h.btn}>
          <Feather name="help-circle" size={21} color={iconCol} />
        </TouchableOpacity>

        {/* LOGOUT */}
        <TouchableOpacity style={h.btn} onPress={onLogout ?? handleLogout}>
          <MaterialCommunityIcons name="logout" size={21} color="#e53935" />
        </TouchableOpacity>
      </View>
    </View>
  );
}

// ───────────────────────────── HelloCard ─────────────────────────────
export function HelloCard({
  prenom,
  sousTitre = 'Espace client',
  isDark,
}: {
  prenom: string;
  sousTitre?: string;
  isDark: boolean;
}) {
  const cardBg = isDark ? '#1E1E1E' : WHITE;
  const textCol = isDark ? '#fff' : '#222';
  const subCol = isDark ? '#aaa' : '#888';

  return (
    <View style={[hc.card, { backgroundColor: cardBg }]}>
      <View style={hc.row}>
        <View style={hc.userIcon}>
          <Ionicons name="person-outline" size={28} color="#ccc" />
        </View>

        <View style={hc.flex}>
          <Text style={[hc.name, { color: textCol }]}>
            Bonjour {prenom} 👋
          </Text>
          <Text style={[hc.sub, { color: subCol }]}>{sousTitre}</Text>
        </View>

        <TouchableOpacity
          style={hc.gear}
          onPress={() => router.push('/profil' as any)}
        >
          <Feather name="settings" size={18} color="#aaa" />
        </TouchableOpacity>
      </View>
    </View>
  );
}

// ───────────────────────────── Styles ─────────────────────────────
const nav = StyleSheet.create({
  bar: {
    flexDirection: 'row',
    borderTopWidth: 1,
    paddingBottom: 10,
    paddingTop: 6,
    height: 64,
  },
  item: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 2 },
  iconWrap: { padding: 4, borderRadius: 12 },
  iconWrapActive: { backgroundColor: GREEN_LIGHT },
  label: { fontSize: 10, color: '#888', fontWeight: '500' },
  labelActive: { color: GREEN, fontWeight: '700' },
});

const h = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    alignItems: 'center',
  },
  left: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  initials: { fontSize: 14, fontWeight: '700', color: GREEN },
  title: { fontSize: 16, fontWeight: '600' },
  right: { flexDirection: 'row', alignItems: 'center' },
  btn: { padding: 7 },
  dot: {
    position: 'absolute',
    top: 5,
    right: 5,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#e53935',
    borderWidth: 1.5,
    borderColor: '#fff',
  },
});

const hc = StyleSheet.create({
  card: {
    borderRadius: 16,
    padding: 16,
    marginBottom: 14,
  },
  row: { flexDirection: 'row', alignItems: 'center' },
  flex: { flex: 1, marginLeft: 12 },
  userIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#f0f0f0',
    alignItems: 'center',
    justifyContent: 'center',
  },
  name: { fontSize: 16, fontWeight: '700' },
  sub: { fontSize: 13, marginTop: 2 },
  gear: {
    width: 36,
    height: 36,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#ddd',
    alignItems: 'center',
    justifyContent: 'center',
  },
});




























// // components/AppShell.tsx
// // Header et BottomNav partagés entre toutes les pages client

// import { Feather, Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
// import { router } from 'expo-router';
// import React from 'react';
// import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

// export const GREEN       = '#2D7A4F';
// export const GREEN_LIGHT = '#E8F5EE';
// export const WHITE       = '#FFFFFF';

// type TabItem = { key: string; label: string; icon: string; lib: 'ion' | 'feather'; route: string };

// const TABS: TabItem[] = [
//   { key: 'index',       label: 'Accueil',     icon: 'home-outline',      lib: 'ion',     route: '/' },
//   { key: 'rechercher',  label: 'Rechercher',  icon: 'search',            lib: 'feather', route: '/rechercher' },
//   { key: 'rendez-vous', label: 'Rendez-vous', icon: 'calendar',          lib: 'feather', route: '/rendez-vous' },
//   { key: 'chat',        label: 'Chat',        icon: 'chatbubble-outline', lib: 'ion',     route: '/chat' },
// ];

// // ── Bottom Nav ────────────────────────────────────────────────────────────────
// export function BottomNav({ active, isDark }: { active: string; isDark: boolean }) {
//   const barBg = isDark ? '#1E1E1E' : WHITE;
//   return (
//     <View style={[nav.bar, { backgroundColor: barBg, borderTopColor: isDark ? '#333' : '#eee' }]}>
//       {TABS.map((tab) => {
//         const isActive = active === tab.key;
//         const color    = isActive ? GREEN : '#888';
//         return (
//           <TouchableOpacity
//             key={tab.key}
//             style={nav.item}
//             onPress={() => router.replace(tab.route as any)}
//           >
//             <View style={[nav.iconWrap, isActive && nav.iconWrapActive]}>
//               {tab.lib === 'ion'
//                 ? <Ionicons name={tab.icon as any} size={24} color={color} />
//                 : <Feather   name={tab.icon as any} size={22} color={color} />}
//             </View>
//             <Text style={[nav.label, isActive && nav.labelActive]}>{tab.label}</Text>
//           </TouchableOpacity>
//         );
//       })}
//     </View>
//   );
// }

// // ── App Header ────────────────────────────────────────────────────────────────
// export function AppHeader({
//   profile,
//   isDark,
//   onToggleTheme,
//   onLogout,
// }: {
//   profile: { first_name?: string; last_name?: string } | null;
//   isDark: boolean;
//   onToggleTheme: () => void;
//   onLogout: () => void;
// }) {
//   const headerBg = isDark ? '#1E1E1E' : WHITE;
//   const iconCol  = isDark ? '#ccc'    : '#666';
//   const initials = profile
//     ? `${profile.first_name?.[0] ?? ''}${profile.last_name?.[0] ?? ''}`.toUpperCase()
//     : '';

//   return (
//     <View style={[h.header, { backgroundColor: headerBg, borderBottomColor: isDark ? '#333' : '#eee' }]}>
//       <View style={h.left}>
//         <View style={[h.avatar, { backgroundColor: GREEN_LIGHT }]}>
//           {initials
//             ? <Text style={h.initials}>{initials}</Text>
//             : <Ionicons name="people" size={20} color="#666" />}
//         </View>
//         <Text style={[h.title, { color: isDark ? '#fff' : '#333' }]}>Mon Espace</Text>
//       </View>

//       <View style={h.right}>
//         {/* ← Soleil/Lune dynamique */}
//         <TouchableOpacity style={h.btn} onPress={onToggleTheme}>
//           <Feather name={isDark ? 'moon' : 'sun'} size={20} color={iconCol} />
//         </TouchableOpacity>

//         {/* Notifications */}
//         <TouchableOpacity style={h.btn}>
//           <Ionicons name="notifications-outline" size={22} color="#e53935" />
//           <View style={h.dot} />
//         </TouchableOpacity>

//         {/* Aide */}
//         <TouchableOpacity style={h.btn}>
//           <Feather name="help-circle" size={21} color={iconCol} />
//         </TouchableOpacity>

//         {/* ← Déconnexion fonctionnelle */}
//         <TouchableOpacity style={h.btn} onPress={onLogout}>
//           <MaterialCommunityIcons name="logout" size={21} color="#e53935" />
//         </TouchableOpacity>
//       </View>
//     </View>
//   );
// }

// // ── Styles ────────────────────────────────────────────────────────────────────
// const nav = StyleSheet.create({
//   bar:           { flexDirection: 'row', borderTopWidth: 1, paddingBottom: 10, paddingTop: 6, height: 64 },
//   item:          { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 2 },
//   iconWrap:      { padding: 4, borderRadius: 12 },
//   iconWrapActive:{ backgroundColor: GREEN_LIGHT },
//   label:         { fontSize: 10, color: '#888', fontWeight: '500' },
//   labelActive:   { color: GREEN, fontWeight: '700' },
// });

// const h = StyleSheet.create({
//   header:   { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, paddingVertical: 12, borderBottomWidth: 1 },
//   left:     { flexDirection: 'row', alignItems: 'center', gap: 8 },
//   avatar:   { width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center' },
//   initials: { fontSize: 14, fontWeight: '700', color: GREEN },
//   title:    { fontSize: 16, fontWeight: '600' },
//   right:    { flexDirection: 'row', alignItems: 'center' },
//   btn:      { padding: 7, position: 'relative' },
//   dot:      { position: 'absolute', top: 5, right: 5, width: 8, height: 8, borderRadius: 4, backgroundColor: '#e53935', borderWidth: 1.5, borderColor: '#fff' },
// });
