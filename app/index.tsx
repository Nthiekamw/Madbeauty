

// app/index.tsx — Accueil CLIENT uniquement
// Accessible seulement si role === 'client'

import { Feather, Ionicons, MaterialIcons } from '@expo/vector-icons';
import { router } from 'expo-router';
import {
  SafeAreaView, ScrollView, StatusBar,
  StyleSheet, Text, TouchableOpacity, View,
} from 'react-native';
import { AppHeader, BottomNav, GREEN, HelloCard, WHITE } from '../components/AppShell';
import { useAppShell } from '../hooks/useAppShell';

export default function HomeScreen() {
  const { isDark, toggleTheme, profile, prenom, handleLogout } = useAppShell();

  const bg     = isDark ? '#121212' : '#f5f5f5';
  const cardBg = isDark ? '#1E1E1E' : WHITE;
  const textCol = isDark ? '#fff'   : '#222';

  return (
    <SafeAreaView style={[s.safe, { backgroundColor: bg }]}>
      <StatusBar barStyle={isDark ? 'light-content' : 'dark-content'} />

      <AppHeader
        profile={profile}
        isDark={isDark}
        onToggleTheme={toggleTheme}
        onLogout={handleLogout}
      />

      <ScrollView
        style={{ flex: 1, paddingHorizontal: 16, paddingTop: 16, backgroundColor: bg }}
        showsVerticalScrollIndicator={false}
      >
        {/* Bonjour */}
        <HelloCard prenom={prenom} isDark={isDark} />

        {/* Trouver un prestataire */}
        <View style={[s.card, { backgroundColor: cardBg }]}>
          <View style={s.row}>
            <Feather name="search" size={18} color={textCol} style={{ marginRight: 8 }} />
            <Text style={[s.cardTitle, { color: textCol }]}>Trouver un Prestataire</Text>
          </View>
          <TouchableOpacity style={s.greenBtn} onPress={() => router.push('/rechercher' as any)}>
            <Text style={s.greenBtnText}>Commencer la recherche</Text>
          </TouchableOpacity>
        </View>

        {/* Catégories */}
        <Text style={[s.sectionTitle, { color: textCol }]}>Nos services</Text>
        <Text style={[s.sectionSub, { color: GREEN }]}>Choisissez votre prestation</Text>
        <View style={s.catRow}>
          {[
            { icon: 'content-cut',              label: 'Coiffure' },
            { icon: 'face-retouching-natural',  label: 'Maquillage' },
            { icon: 'back-hand',                label: 'Manucure' },
          ].map((cat) => (
            <TouchableOpacity
              key={cat.label}
              style={[s.catCard, { backgroundColor: cardBg }]}
              onPress={() => router.push('/rechercher' as any)}
            >
              <MaterialIcons name={cat.icon as any} size={30} color={GREEN} />
              <Text style={[s.catLabel, { color: textCol, marginTop: 8 }]}>{cat.label}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Prestataires recommandés */}
        <Text style={[s.sectionTitle, { color: textCol }]}>Prestataires recommandés</Text>
        <Text style={[s.sectionSub, { color: GREEN }]}>Découvrez nos prestataires disponibles</Text>
        <View style={s.coifRow}>
          {[
            { nom: 'Homina',       ville: 'Cluses' },
            { nom: 'Atelier Ohin', ville: 'Bry-sur-Marne' },
          ].map((p, i) => (
            <TouchableOpacity
              key={i}
              style={[s.coifCard, { backgroundColor: cardBg }]}
              onPress={() => router.push('/rechercher' as any)}
            >
              <View style={s.coifAvatarWrap}>
                <View style={s.coifAvatar}>
                  <Ionicons name="person" size={32} color="#ccc" />
                </View>
                <View style={s.online} />
              </View>
              <Text style={[s.coifName, { color: textCol }]}>{p.nom}</Text>
              <View style={s.locRow}>
                <Ionicons name="location-outline" size={12} color="#aaa" />
                <Text style={s.locText}>{p.ville}</Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* Rendez-vous récents */}
        <View style={[s.card, { backgroundColor: cardBg, marginTop: 4 }]}>
          <View style={s.rdvTop}>
            <View style={s.row}>
              <Feather name="calendar" size={18} color={textCol} style={{ marginRight: 8 }} />
              <Text style={[s.cardTitle, { color: textCol }]}>Rendez-vous récents</Text>
            </View>
            <TouchableOpacity onPress={() => router.push('/rendez-vous' as any)}>
              <Text style={s.voirTout}>Voir tout</Text>
            </TouchableOpacity>
          </View>
          <Text style={s.aucun}>Aucun rendez-vous à venir</Text>
        </View>

        <View style={{ height: 20 }} />
      </ScrollView>

      <BottomNav active="index" isDark={isDark} />
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  safe:           { flex: 1 },
  card:           { borderRadius: 16, padding: 16, marginBottom: 14, shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 6, shadowOffset: { width: 0, height: 2 }, elevation: 2 },
  row:            { flexDirection: 'row', alignItems: 'center' },
  cardTitle:      { fontSize: 16, fontWeight: '700' },
  greenBtn:       { backgroundColor: GREEN, borderRadius: 30, paddingVertical: 14, alignItems: 'center', marginTop: 14 },
  greenBtnText:   { color: '#fff', fontSize: 15, fontWeight: '600' },
  sectionTitle:   { fontSize: 18, fontWeight: '800', marginBottom: 4 },
  sectionSub:     { fontSize: 13, marginBottom: 14 },
  catRow:         { flexDirection: 'row', gap: 12, marginBottom: 20 },
  catCard:        { flex: 1, borderRadius: 16, paddingVertical: 18, alignItems: 'center', shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 6, shadowOffset: { width: 0, height: 2 }, elevation: 2 },
  catLabel:       { fontSize: 12, fontWeight: '600' },
  coifRow:        { flexDirection: 'row', gap: 12, marginBottom: 14 },
  coifCard:       { flex: 1, borderRadius: 16, padding: 16, alignItems: 'center', shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 6, shadowOffset: { width: 0, height: 2 }, elevation: 2 },
  coifAvatarWrap: { position: 'relative', marginBottom: 10 },
  coifAvatar:     { width: 72, height: 72, borderRadius: 36, backgroundColor: '#e8e8e8', alignItems: 'center', justifyContent: 'center' },
  online:         { position: 'absolute', bottom: 2, right: 2, width: 14, height: 14, borderRadius: 7, backgroundColor: GREEN, borderWidth: 2, borderColor: '#fff' },
  coifName:       { fontSize: 13, fontWeight: '700', textAlign: 'center', marginBottom: 6 },
  locRow:         { flexDirection: 'row', alignItems: 'center', gap: 2 },
  locText:        { fontSize: 12, color: '#888' },
  rdvTop:         { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  voirTout:       { fontSize: 13, color: GREEN, fontWeight: '600' },
  aucun:          { textAlign: 'center', color: '#aaa', fontSize: 14, paddingVertical: 8 },
});































// // app/index.tsx — Accueil CLIENT
// import { MaterialIcons } from '@expo/vector-icons';

// import { Feather, Ionicons } from '@expo/vector-icons';
// import { router } from 'expo-router';
// import { SafeAreaView, ScrollView, StatusBar, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
// import { AppHeader, BottomNav, GREEN, HelloCard, WHITE } from '../components/AppShell';
// import { useAppShell } from '../hooks/useAppShell';

// export default function HomeScreen() {
//   const { isDark, toggleTheme, profile, prenom, handleLogout } = useAppShell();

//   const bg      = isDark ? '#121212' : '#f5f5f5';
//   const cardBg  = isDark ? '#1E1E1E' : WHITE;
//   const textCol = isDark ? '#ffffff' : '#222222';
//   const subCol  = isDark ? '#aaaaaa' : '#888888';

//   return (
//     <SafeAreaView style={[s.safe, { backgroundColor: bg }]}>
//       <StatusBar barStyle={isDark ? 'light-content' : 'dark-content'} />
//       <AppHeader profile={profile} isDark={isDark} onToggleTheme={toggleTheme} onLogout={handleLogout} />

//       <ScrollView style={{ flex: 1, paddingHorizontal: 16, paddingTop: 16, backgroundColor: bg }} showsVerticalScrollIndicator={false}>

//         <HelloCard prenom={prenom} isDark={isDark} />

//         {/* Trouver un prestataire */}
//         <View style={[s.card, { backgroundColor: cardBg }]}>
//           <View style={s.row}>
//             <Feather name="search" size={18} color={textCol} style={{ marginRight: 8 }} />
//             <Text style={[s.cardTitle, { color: textCol }]}>Trouver un Prestataire</Text>
//           </View>
//           <TouchableOpacity style={s.greenBtn} onPress={() => router.push('/rechercher' as any)}>
//             <Text style={s.greenBtnText}>Commencer la recherche</Text>
//           </TouchableOpacity>
//         </View>

//         {/* Catégories */}
//         <Text style={[s.sectionTitle, { color: textCol }]}>Nos services</Text>
//         <Text style={[s.sectionSub, { color: GREEN }]}>Choisissez votre prestation</Text>
//         <View style={s.catRow}>
//          {[
//   { icon: 'content-cut', label: 'Coiffure' },
//   { icon: 'face-retouching-natural', label: 'Maquillage' },
//   { icon: 'back-hand', label: 'Manucure' },
// ].map((cat) => (
//   <TouchableOpacity
//     key={cat.label}
//     style={[s.catCard, { backgroundColor: cardBg }]}
//     onPress={() => router.push('/rechercher' as any)}
//   >
//     <MaterialIcons name={cat.icon as any} size={30} color={GREEN} />
//     <Text style={[s.catLabel, { color: textCol, marginTop: 8 }]}>
//       {cat.label}
//     </Text>
//   </TouchableOpacity>
// ))}

//         </View>

//         {/* Prestataires recommandés */}
//         <Text style={[s.sectionTitle, { color: textCol }]}>Prestataires recommandés</Text>
//         <Text style={[s.sectionSub, { color: GREEN }]}>Découvrez nos prestataires disponibles</Text>
//         <View style={s.coifRow}>
//           {[{ nom: 'Homina', ville: 'Cluses' }, { nom: 'Atelier Ohin', ville: 'Bry-sur-Marne' }].map((p, i) => (
//             <TouchableOpacity key={i} style={[s.coifCard, { backgroundColor: cardBg }]} onPress={() => router.push('/rechercher' as any)}>
//               <View style={s.coifAvatarWrap}>
//                 <View style={s.coifAvatar}><Ionicons name="person" size={32} color="#ccc" /></View>
//                 <View style={s.online} />
//               </View>
//               <Text style={[s.coifName, { color: textCol }]}>{p.nom}</Text>
//               <View style={s.locRow}>
//                 <Ionicons name="location-outline" size={12} color="#aaa" />
//                 <Text style={s.locText}>{p.ville}</Text>
//               </View>
//             </TouchableOpacity>
//           ))}
//         </View>

//         {/* Rendez-vous récents */}
//         <View style={[s.card, { backgroundColor: cardBg, marginTop: 4 }]}>
//           <View style={s.rdvTop}>
//             <View style={s.row}>
//               <Feather name="calendar" size={18} color={textCol} style={{ marginRight: 8 }} />
//               <Text style={[s.cardTitle, { color: textCol }]}>Rendez-vous récents</Text>
//             </View>
//             <TouchableOpacity onPress={() => router.push('/rendez-vous' as any)}>
//               <Text style={s.voirTout}>Voir tout</Text>
//             </TouchableOpacity>
//           </View>
//           <Text style={s.aucun}>Aucun rendez-vous à venir</Text>
//         </View>

//         <View style={{ height: 20 }} />
//       </ScrollView>

//       <BottomNav active="index" isDark={isDark} />
//     </SafeAreaView>
//   );
// }

// const s = StyleSheet.create({
//   safe:           { flex: 1 },
//   card:           { borderRadius: 16, padding: 16, marginBottom: 14, shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 6, shadowOffset: { width: 0, height: 2 }, elevation: 2 },
//   row:            { flexDirection: 'row', alignItems: 'center' },
//   cardTitle:      { fontSize: 16, fontWeight: '700' },
//   greenBtn:       { backgroundColor: GREEN, borderRadius: 30, paddingVertical: 14, alignItems: 'center', marginTop: 14 },
//   greenBtnText:   { color: '#fff', fontSize: 15, fontWeight: '600' },
//   sectionTitle:   { fontSize: 18, fontWeight: '800', marginBottom: 4 },
//   sectionSub:     { fontSize: 13, marginBottom: 14 },
//   catRow:         { flexDirection: 'row', gap: 12, marginBottom: 20 },
//   catCard:        { flex: 1, borderRadius: 16, paddingVertical: 18, alignItems: 'center', shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 6, shadowOffset: { width: 0, height: 2 }, elevation: 2 },
//   catIcon:        { fontSize: 28, marginBottom: 6 },
//   catLabel:       { fontSize: 12, fontWeight: '600' },
//   coifRow:        { flexDirection: 'row', gap: 12, marginBottom: 14 },
//   coifCard:       { flex: 1, borderRadius: 16, padding: 16, alignItems: 'center', shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 6, shadowOffset: { width: 0, height: 2 }, elevation: 2 },
//   coifAvatarWrap: { position: 'relative', marginBottom: 10 },
//   coifAvatar:     { width: 72, height: 72, borderRadius: 36, backgroundColor: '#e8e8e8', alignItems: 'center', justifyContent: 'center' },
//   online:         { position: 'absolute', bottom: 2, right: 2, width: 14, height: 14, borderRadius: 7, backgroundColor: GREEN, borderWidth: 2, borderColor: '#fff' },
//   coifName:       { fontSize: 13, fontWeight: '700', textAlign: 'center', marginBottom: 6 },
//   locRow:         { flexDirection: 'row', alignItems: 'center', gap: 2 },
//   locText:        { fontSize: 12, color: '#888' },
//   rdvTop:         { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
//   voirTout:       { fontSize: 13, color: GREEN, fontWeight: '600' },
//   aucun:          { textAlign: 'center', color: '#aaa', fontSize: 14, paddingVertical: 8 },
// });












// // app/index.tsx — Accueil CLIENT
// import { Feather, Ionicons } from '@expo/vector-icons';
// import { router } from 'expo-router';
// import { SafeAreaView, ScrollView, StatusBar, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
// import { AppHeader, BottomNav, GREEN, WHITE } from '../components/AppShell';
// import { useAppShell } from '../hooks/useAppShell';

// export default function HomeScreen() {
//   const { isDark, toggleTheme, profile, prenom, handleLogout } = useAppShell();

//   const bg      = isDark ? '#121212' : '#f5f5f5';
//   const cardBg  = isDark ? '#1E1E1E' : WHITE;
//   const textCol = isDark ? '#ffffff' : '#222222';
//   const subCol  = isDark ? '#aaaaaa' : '#888888';

//   return (
//     <SafeAreaView style={[s.safe, { backgroundColor: bg }]}>
//       <StatusBar barStyle={isDark ? 'light-content' : 'dark-content'} />
//       <AppHeader
//         profile={profile}
//         isDark={isDark}
//         onToggleTheme={toggleTheme}
//         onLogout={handleLogout}
//       />

//       <ScrollView style={{ flex: 1, paddingHorizontal: 16, paddingTop: 16, backgroundColor: bg }} showsVerticalScrollIndicator={false}>

//         {/* Bonjour + prénom */}
//         <View style={[s.card, { backgroundColor: cardBg }]}>
//           <View style={s.row}>
//             <View style={s.userIcon}>
//               <Ionicons name="person-outline" size={28} color="#ccc" />
//             </View>
//             <View style={s.flex}>
//               <Text style={[s.name, { color: textCol }]}>
//                 Bonjour {prenom} ! 👋
//               </Text>
//               <Text style={[s.sub, { color: subCol }]}>Espace client</Text>
//             </View>
//             <TouchableOpacity style={s.gear} onPress={() => router.push('/profil' as any)}>
//               <Feather name="settings" size={18} color="#aaa" />
//             </TouchableOpacity>
//           </View>
//         </View>

//         {/* Trouver un prestataire */}
//         <View style={[s.card, { backgroundColor: cardBg }]}>
//           <View style={s.row}>
//             <Feather name="search" size={18} color={textCol} style={{ marginRight: 8 }} />
//             <Text style={[s.cardTitle, { color: textCol }]}>Trouver un Prestataire</Text>
//           </View>
//           <TouchableOpacity style={s.greenBtn} onPress={() => router.push('/rechercher' as any)}>
//             <Text style={s.greenBtnText}>Commencer la recherche</Text>
//           </TouchableOpacity>
//         </View>

//         {/* Catégories */}
//         <Text style={[s.sectionTitle, { color: textCol }]}>Nos services</Text>
//         <Text style={[s.sectionSub, { color: GREEN }]}>Choisissez votre prestation</Text>
//         <View style={s.catRow}>
//           {[
//             { icon: '✂️', label: 'Coiffure' },
//             { icon: '💄', label: 'Maquillage' },
//             { icon: '💅', label: 'Manucure' },
//           ].map((cat) => (
//             <TouchableOpacity
//               key={cat.label}
//               style={[s.catCard, { backgroundColor: cardBg }]}
//               onPress={() => router.push('/rechercher' as any)}
//             >
//               <Text style={s.catIcon}>{cat.icon}</Text>
//               <Text style={[s.catLabel, { color: textCol }]}>{cat.label}</Text>
//             </TouchableOpacity>
//           ))}
//         </View>

//         {/* Prestataires recommandés */}
//         <Text style={[s.sectionTitle, { color: textCol }]}>Prestataires recommandés</Text>
//         <Text style={[s.sectionSub, { color: GREEN }]}>Découvrez nos prestataires disponibles</Text>
//         <View style={s.coifRow}>
//           {[
//             { nom: 'Homina',       ville: 'Cluses' },
//             { nom: 'Atelier Ohin', ville: 'Bry-sur-Marne' },
//           ].map((p, i) => (
//             <TouchableOpacity
//               key={i}
//               style={[s.coifCard, { backgroundColor: cardBg }]}
//               onPress={() => router.push('/rechercher' as any)}
//             >
//               <View style={s.coifAvatarWrap}>
//                 <View style={s.coifAvatar}><Ionicons name="person" size={32} color="#ccc" /></View>
//                 <View style={s.online} />
//               </View>
//               <Text style={[s.coifName, { color: textCol }]}>{p.nom}</Text>
//               <View style={s.locRow}>
//                 <Ionicons name="location-outline" size={12} color="#aaa" />
//                 <Text style={s.locText}>{p.ville}</Text>
//               </View>
//             </TouchableOpacity>
//           ))}
//         </View>

//         {/* Rendez-vous récents */}
//         <View style={[s.card, { backgroundColor: cardBg, marginTop: 4 }]}>
//           <View style={s.rdvTop}>
//             <View style={s.row}>
//               <Feather name="calendar" size={18} color={textCol} style={{ marginRight: 8 }} />
//               <Text style={[s.cardTitle, { color: textCol }]}>Rendez-vous récents</Text>
//             </View>
//             <TouchableOpacity onPress={() => router.push('/rendez-vous' as any)}>
//               <Text style={s.voirTout}>Voir tout</Text>
//             </TouchableOpacity>
//           </View>
//           <Text style={s.aucun}>Aucun rendez-vous à venir</Text>
//         </View>

//         <View style={{ height: 20 }} />
//       </ScrollView>

//       <BottomNav active="index" isDark={isDark} />
//     </SafeAreaView>
//   );
// }

// const s = StyleSheet.create({
//   safe:           { flex: 1 },
//   card:           { borderRadius: 16, padding: 16, marginBottom: 14, shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 6, shadowOffset: { width: 0, height: 2 }, elevation: 2 },
//   row:            { flexDirection: 'row', alignItems: 'center' },
//   flex:           { flex: 1, marginLeft: 12 },
//   userIcon:       { width: 48, height: 48, borderRadius: 24, backgroundColor: '#f0f0f0', alignItems: 'center', justifyContent: 'center' },
//   name:           { fontSize: 16, fontWeight: '700' },
//   sub:            { fontSize: 13, marginTop: 2 },
//   gear:           { width: 36, height: 36, borderRadius: 18, borderWidth: 1, borderColor: '#ddd', alignItems: 'center', justifyContent: 'center' },
//   cardTitle:      { fontSize: 16, fontWeight: '700' },
//   greenBtn:       { backgroundColor: GREEN, borderRadius: 30, paddingVertical: 14, alignItems: 'center', marginTop: 14 },
//   greenBtnText:   { color: '#fff', fontSize: 15, fontWeight: '600' },
//   sectionTitle:   { fontSize: 18, fontWeight: '800', marginBottom: 4 },
//   sectionSub:     { fontSize: 13, marginBottom: 14 },
//   catRow:         { flexDirection: 'row', gap: 12, marginBottom: 20 },
//   catCard:        { flex: 1, borderRadius: 16, paddingVertical: 18, alignItems: 'center', shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 6, shadowOffset: { width: 0, height: 2 }, elevation: 2 },
//   catIcon:        { fontSize: 28, marginBottom: 6 },
//   catLabel:       { fontSize: 12, fontWeight: '600' },
//   coifRow:        { flexDirection: 'row', gap: 12, marginBottom: 14 },
//   coifCard:       { flex: 1, borderRadius: 16, padding: 16, alignItems: 'center', shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 6, shadowOffset: { width: 0, height: 2 }, elevation: 2 },
//   coifAvatarWrap: { position: 'relative', marginBottom: 10 },
//   coifAvatar:     { width: 72, height: 72, borderRadius: 36, backgroundColor: '#e8e8e8', alignItems: 'center', justifyContent: 'center' },
//   online:         { position: 'absolute', bottom: 2, right: 2, width: 14, height: 14, borderRadius: 7, backgroundColor: GREEN, borderWidth: 2, borderColor: '#fff' },
//   coifName:       { fontSize: 13, fontWeight: '700', textAlign: 'center', marginBottom: 6 },
//   locRow:         { flexDirection: 'row', alignItems: 'center', gap: 2 },
//   locText:        { fontSize: 12, color: '#888' },
//   rdvTop:         { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
//   voirTout:       { fontSize: 13, color: GREEN, fontWeight: '600' },
//   aucun:          { textAlign: 'center', color: '#aaa', fontSize: 14, paddingVertical: 8 },
// });

















































// // app/index.tsx — Accueil CLIENT
// import { Feather, Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
// import { router } from 'expo-router';
// import { useEffect, useState } from 'react';
// import {
//   Alert, ColorSchemeName, SafeAreaView, ScrollView, StatusBar,
//   StyleSheet, Text, TouchableOpacity, View,
//   useColorScheme,
// } from 'react-native';
// import { getProfile, signOut } from '../auth/authService';
// import { supabase } from '../lib/supabase';

// const GREEN       = '#2D7A4F';
// const GREEN_LIGHT = '#E8F5EE';
// const WHITE       = '#FFFFFF';

// // ── Types ─────────────────────────────────────────────────────────────────────
// type Profile = {
//   first_name?: string;
//   last_name?:  string;
//   role?:       string;
// };

// type Tab = {
//   key:   string;
//   label: string;
//   icon:  string;
//   lib:   'ion' | 'feather';
//   route: string;
// };

// // ── Bottom Nav CLIENT ─────────────────────────────────────────────────────────
// function BottomNav({ active }: { active: string }) {
//   const tabs: Tab[] = [
//     { key: 'index',       label: 'Accueil',     icon: 'home-outline',      lib: 'ion',     route: '/' },
//     { key: 'rechercher',  label: 'Rechercher',  icon: 'search',            lib: 'feather', route: '/rechercher' },
//     { key: 'rendez-vous', label: 'Rendez-vous', icon: 'calendar',          lib: 'feather', route: '/rendez-vous' },
//     { key: 'chat',        label: 'Chat',        icon: 'chatbubble-outline', lib: 'ion',     route: '/chat' },
//   ];
//   return (
//     <View style={nav.bar}>
//       {tabs.map((tab) => {
//         const isActive = active === tab.key;
//         const color    = isActive ? GREEN : '#888';
//         return (
//           <TouchableOpacity key={tab.key} style={nav.item} onPress={() => router.replace(tab.route as any)}>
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

// // ── Header ────────────────────────────────────────────────────────────────────
// function AppHeader({
//   profile,
//   onLogout,
//   onToggleTheme,
//   theme,
// }: {
//   profile:       Profile | null;
//   onLogout:      () => void;
//   onToggleTheme: () => void;
//   theme:         ColorSchemeName;
// }) {
//   const initials = profile
//     ? `${profile.first_name?.[0] ?? ''}${profile.last_name?.[0] ?? ''}`.toUpperCase()
//     : '';

//   return (
//     <View style={h.header}>
//       <View style={h.left}>
//         <View style={h.avatar}>
//           {initials
//             ? <Text style={h.initials}>{initials}</Text>
//             : <Ionicons name="people" size={20} color="#666" />}
//         </View>
//         <Text style={h.title}>Mon Espace</Text>
//       </View>

//       <View style={h.right}>
//         {/* Luminosité — bascule clair/sombre */}
//         <TouchableOpacity style={h.btn} onPress={onToggleTheme}>
//           <Feather name={theme === 'dark' ? 'moon' : 'sun'} size={20} color="#666" />
//         </TouchableOpacity>

//         {/* Notifications — inchangé pour l'instant */}
//         <TouchableOpacity style={h.btn}>
//           <Ionicons name="notifications-outline" size={22} color="#e53935" />
//           <View style={h.dot} />
//         </TouchableOpacity>

//         {/* Aide */}
//         <TouchableOpacity style={h.btn}>
//           <Feather name="help-circle" size={21} color="#666" />
//         </TouchableOpacity>

//         {/* Déconnexion */}
//         <TouchableOpacity style={h.btn} onPress={onLogout}>
//           <MaterialCommunityIcons name="logout" size={21} color="#666" />
//         </TouchableOpacity>
//       </View>
//     </View>
//   );
// }

// // ── Écran principal ───────────────────────────────────────────────────────────
// export default function HomeScreen() {
//   const [profile,   setProfile]   = useState<Profile | null>(null);
//   const systemTheme               = useColorScheme();
//   const [theme, setTheme]         = useState<ColorSchemeName>(systemTheme);

//   useEffect(() => {
//     const load = async () => {
//       const { data: { session } } = await supabase.auth.getSession();
//       if (session?.user) {
//         const res = await getProfile(session.user.id);
//         if (res?.profile) setProfile(res.profile);
//       }
//     };
//     load();
//   }, []);

//   // ── Déconnexion ──────────────────────────────────────────────────────────
//   const handleLogout = async () => {
//     Alert.alert(
//       'Déconnexion',
//       'Voulez-vous vraiment vous déconnecter ?',
//       [
//         { text: 'Annuler', style: 'cancel' },
//         {
//           text: 'Déconnecter',
//           style: 'destructive',
//           onPress: async () => {
//             await signOut();
//             // _layout redirige automatiquement vers /auth
//           },
//         },
//       ]
//     );
//   };

//   // ── Thème clair / sombre ─────────────────────────────────────────────────
//   const handleToggleTheme = () => {
//     setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
//   };

//   const isDark  = theme === 'dark';
//   const bg      = isDark ? '#121212' : '#f5f5f5';
//   const cardBg  = isDark ? '#1E1E1E' : '#ffffff';
//   const textCol = isDark ? '#ffffff' : '#222222';
//   const subCol  = isDark ? '#aaaaaa' : '#888888';

//   const prenom = profile?.first_name ?? '';

//   return (
//     <SafeAreaView style={[s.safe, { backgroundColor: bg }]}>
//       <StatusBar barStyle={isDark ? 'light-content' : 'dark-content'} backgroundColor={cardBg} />

//       <AppHeader
//         profile={profile}
//         onLogout={handleLogout}
//         onToggleTheme={handleToggleTheme}
//         theme={theme}
//       />

//       <ScrollView style={[s.scroll, { backgroundColor: bg }]} showsVerticalScrollIndicator={false}>

//         {/* ── Bonjour ── */}
//         <View style={[s.card, { backgroundColor: cardBg }]}>
//           <View style={s.row}>
//             <View style={s.userIcon}>
//               <Ionicons name="person-outline" size={28} color="#ccc" />
//             </View>
//             <View style={s.flex}>
//               <Text style={[s.name, { color: textCol }]}>Bonjour {prenom} ! 👋</Text>
//               <Text style={[s.sub,  { color: subCol }]}>Espace client</Text>
//             </View>
//             <TouchableOpacity style={s.gear} onPress={() => router.push('/profil' as any)}>
//               <Feather name="settings" size={18} color="#aaa" />
//             </TouchableOpacity>
//           </View>
//         </View>

//         {/* ── Trouver un prestataire ── */}
//         <View style={[s.card, { backgroundColor: cardBg }]}>
//           <View style={s.row}>
//             <Feather name="search" size={18} color={textCol} style={{ marginRight: 8 }} />
//             <Text style={[s.cardTitle, { color: textCol }]}>Trouver un Prestataire</Text>
//           </View>
//           <TouchableOpacity style={s.greenBtn} onPress={() => router.push('/rechercher' as any)}>
//             <Text style={s.greenBtnText}>Commencer la recherche</Text>
//           </TouchableOpacity>
//         </View>

//         {/* ── Catégories ── */}
//         <Text style={[s.sectionTitle, { color: textCol }]}>Nos services</Text>
//         <Text style={s.sectionSub}>Choisissez votre prestation</Text>
//         <View style={s.catRow}>
//           {[
//             { icon: '✂️', label: 'Coiffure' },
//             { icon: '💄', label: 'Maquillage' },
//             { icon: '💅', label: 'Manucure' },
//           ].map((cat) => (
//             <TouchableOpacity key={cat.label} style={[s.catCard, { backgroundColor: cardBg }]} onPress={() => router.push('/rechercher' as any)}>
//               <Text style={s.catIcon}>{cat.icon}</Text>
//               <Text style={[s.catLabel, { color: textCol }]}>{cat.label}</Text>
//             </TouchableOpacity>
//           ))}
//         </View>

//         {/* ── Prestataires recommandés ── */}
//         <Text style={[s.sectionTitle, { color: textCol }]}>Prestataires recommandés</Text>
//         <Text style={s.sectionSub}>Découvrez nos prestataires disponibles</Text>
//         <View style={s.coifRow}>
//           {[
//             { nom: 'Homina',      ville: 'Cluses' },
//             { nom: 'Atelier Ohin', ville: 'Bry-sur-Marne' },
//           ].map((p, i) => (
//             <TouchableOpacity key={i} style={[s.coifCard, { backgroundColor: cardBg }]} onPress={() => router.push('/rechercher' as any)}>
//               <View style={s.coifAvatarWrap}>
//                 <View style={s.coifAvatar}>
//                   <Ionicons name="person" size={32} color="#ccc" />
//                 </View>
//                 <View style={s.online} />
//               </View>
//               <Text style={[s.coifName, { color: textCol }]}>{p.nom}</Text>
//               <View style={s.locRow}>
//                 <Ionicons name="location-outline" size={12} color="#aaa" />
//                 <Text style={s.locText}>{p.ville}</Text>
//               </View>
//             </TouchableOpacity>
//           ))}
//         </View>

//         {/* ── Rendez-vous récents ── */}
//         <View style={[s.card, { backgroundColor: cardBg, marginTop: 4 }]}>
//           <View style={s.rdvTop}>
//             <View style={s.row}>
//               <Feather name="calendar" size={18} color={textCol} style={{ marginRight: 8 }} />
//               <Text style={[s.cardTitle, { color: textCol }]}>Rendez-vous récents</Text>
//             </View>
//             <TouchableOpacity onPress={() => router.push('/rendez-vous' as any)}>
//               <Text style={s.voirTout}>Voir tout</Text>
//             </TouchableOpacity>
//           </View>
//           <Text style={s.aucun}>Aucun rendez-vous à venir</Text>
//         </View>

//         <View style={{ height: 20 }} />
//       </ScrollView>

//       <BottomNav active="index" />
//     </SafeAreaView>
//   );
// }

// // ─── Styles Nav ───────────────────────────────────────────────────────────────
// const nav = StyleSheet.create({
//   bar:           { flexDirection: 'row', backgroundColor: WHITE, borderTopWidth: 1, borderTopColor: '#eee', paddingBottom: 10, paddingTop: 6, height: 64 },
//   item:          { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 2 },
//   iconWrap:      { padding: 4, borderRadius: 12 },
//   iconWrapActive:{ backgroundColor: GREEN_LIGHT },
//   label:         { fontSize: 10, color: '#888', fontWeight: '500' },
//   labelActive:   { color: GREEN, fontWeight: '700' },
// });

// // ─── Styles Header ────────────────────────────────────────────────────────────
// const h = StyleSheet.create({
//   header:   { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', backgroundColor: WHITE, paddingHorizontal: 16, paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: '#eee' },
//   left:     { flexDirection: 'row', alignItems: 'center', gap: 8 },
//   avatar:   { width: 40, height: 40, borderRadius: 20, backgroundColor: GREEN_LIGHT, alignItems: 'center', justifyContent: 'center' },
//   initials: { fontSize: 14, fontWeight: '700', color: GREEN },
//   title:    { fontSize: 16, fontWeight: '600', color: '#333' },
//   right:    { flexDirection: 'row', alignItems: 'center' },
//   btn:      { padding: 7, position: 'relative' },
//   dot:      { position: 'absolute', top: 5, right: 5, width: 8, height: 8, borderRadius: 4, backgroundColor: '#e53935', borderWidth: 1.5, borderColor: '#fff' },
// });

// // ─── Styles Page ──────────────────────────────────────────────────────────────
// const s = StyleSheet.create({
//   safe:   { flex: 1 },
//   scroll: { flex: 1, paddingHorizontal: 16, paddingTop: 16 },

//   card:     { borderRadius: 16, padding: 16, marginBottom: 14, shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 6, shadowOffset: { width: 0, height: 2 }, elevation: 2 },
//   row:      { flexDirection: 'row', alignItems: 'center' },
//   flex:     { flex: 1, marginLeft: 12 },
//   userIcon: { width: 48, height: 48, borderRadius: 24, backgroundColor: '#f0f0f0', alignItems: 'center', justifyContent: 'center' },
//   name:     { fontSize: 16, fontWeight: '700' },
//   sub:      { fontSize: 13, marginTop: 2 },
//   gear:     { width: 36, height: 36, borderRadius: 18, borderWidth: 1, borderColor: '#ddd', alignItems: 'center', justifyContent: 'center' },

//   cardTitle:    { fontSize: 16, fontWeight: '700' },
//   greenBtn:     { backgroundColor: GREEN, borderRadius: 30, paddingVertical: 14, alignItems: 'center', marginTop: 14 },
//   greenBtnText: { color: '#fff', fontSize: 15, fontWeight: '600' },

//   sectionTitle: { fontSize: 18, fontWeight: '800', marginBottom: 4 },
//   sectionSub:   { fontSize: 13, color: GREEN, marginBottom: 14 },

//   catRow:   { flexDirection: 'row', gap: 12, marginBottom: 20 },
//   catCard:  { flex: 1, borderRadius: 16, paddingVertical: 18, alignItems: 'center', shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 6, shadowOffset: { width: 0, height: 2 }, elevation: 2 },
//   catIcon:  { fontSize: 28, marginBottom: 6 },
//   catLabel: { fontSize: 12, fontWeight: '600' },

//   coifRow:        { flexDirection: 'row', gap: 12, marginBottom: 14 },
//   coifCard:       { flex: 1, borderRadius: 16, padding: 16, alignItems: 'center', shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 6, shadowOffset: { width: 0, height: 2 }, elevation: 2 },
//   coifAvatarWrap: { position: 'relative', marginBottom: 10 },
//   coifAvatar:     { width: 72, height: 72, borderRadius: 36, backgroundColor: '#e8e8e8', alignItems: 'center', justifyContent: 'center' },
//   online:         { position: 'absolute', bottom: 2, right: 2, width: 14, height: 14, borderRadius: 7, backgroundColor: GREEN, borderWidth: 2, borderColor: '#fff' },
//   coifName:       { fontSize: 13, fontWeight: '700', textAlign: 'center', marginBottom: 6 },
//   locRow:         { flexDirection: 'row', alignItems: 'center', gap: 2 },
//   locText:        { fontSize: 12, color: '#888' },

//   rdvTop:   { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
//   voirTout: { fontSize: 13, color: GREEN, fontWeight: '600' },
//   aucun:    { textAlign: 'center', color: '#aaa', fontSize: 14, paddingVertical: 8 },
// });




































// import { Feather, Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
// import React from 'react';
// import {
//   SafeAreaView,
//   ScrollView,
//   StatusBar,
//   StyleSheet,
//   Text,
//   TouchableOpacity,
//   View,
// } from 'react-native';

// const GREEN = '#4CAF50';

// function AppHeader() {
//   return (
//     <View style={headerStyles.header}>
//       <View style={headerStyles.left}>
//         <View style={headerStyles.avatar}>
//           <Ionicons name="people" size={20} color="#666" />
//         </View>
//         <Text style={headerStyles.title}>Mon Espace</Text>
//       </View>
//       <View style={headerStyles.right}>
//         <TouchableOpacity style={headerStyles.btn}>
//           <Feather name="sun" size={20} color="#666" />
//         </TouchableOpacity>
//         <TouchableOpacity style={headerStyles.btn}>
//           <Ionicons name="notifications-outline" size={22} color="#e53935" />
//           <View style={headerStyles.dot} />
//         </TouchableOpacity>
//         <TouchableOpacity style={headerStyles.btn}>
//           <Feather name="help-circle" size={21} color="#666" />
//         </TouchableOpacity>
//         <TouchableOpacity style={headerStyles.btn}>
//           <MaterialCommunityIcons name="logout" size={21} color="#666" />
//         </TouchableOpacity>
//       </View>
//     </View>
//   );
// }

// const headerStyles = StyleSheet.create({
//   header: {
//     flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
//     backgroundColor: '#fff', paddingHorizontal: 16, paddingVertical: 12,
//     borderBottomWidth: 1, borderBottomColor: '#eee',
//   },
//   left: { flexDirection: 'row', alignItems: 'center', gap: 8 },
//   avatar: {
//     width: 40, height: 40, borderRadius: 20,
//     backgroundColor: '#ddd', alignItems: 'center', justifyContent: 'center',
//   },
//   title: { fontSize: 16, fontWeight: '600', color: '#333' },
//   right: { flexDirection: 'row', alignItems: 'center' },
//   btn: { padding: 7, position: 'relative' },
//   dot: {
//     position: 'absolute', top: 5, right: 5,
//     width: 8, height: 8, borderRadius: 4,
//     backgroundColor: '#e53935', borderWidth: 1.5, borderColor: '#fff',
//   },
// });

// export default function HomeScreen() {
//   return (
//     <SafeAreaView style={s.safe}>
//       <StatusBar barStyle="dark-content" backgroundColor="#fff" />
//       <AppHeader />
//       <ScrollView style={s.scroll} showsVerticalScrollIndicator={false}>

//         {/* Bonjour */}
//         <View style={s.card}>
//           <View style={s.row}>
//             <View style={s.userIcon}>
//               <Ionicons name="person-outline" size={28} color="#ccc" />
//             </View>
//             <View style={s.flex}>
//               <Text style={s.name}>Bonjour Gloria !</Text>
//               <Text style={s.sub}>Espace client</Text>
//             </View>
//             <TouchableOpacity style={s.gear}>
//               <Feather name="settings" size={18} color="#aaa" />
//             </TouchableOpacity>
//           </View>
//         </View>

//         {/* Trouver coiffeur */}
//         <View style={s.card}>
//           <View style={s.row}>
//             <Feather name="search" size={18} color="#333" style={{ marginRight: 8 }} />
//             <Text style={s.cardTitle}>Trouver un Prestataire </Text>
//           </View>
//           <TouchableOpacity style={s.greenBtn}>
//             <Text style={s.greenBtnText}>Commencer la recherche</Text>
//           </TouchableOpacity>
//         </View>

//         {/* Coiffeurs recommandés */}
//         <Text style={s.sectionTitle}> Prestataire recommandés</Text>
//         <Text style={s.sectionSub}>Découvrez nos coiffeurs disponibles</Text>
//         <View style={s.coifRow}>
//           {['Homina\nCluses', 'Atelier Ohin by Glw...\nBry-sur-Marne'].map((info, i) => {
//             const [nom, ville] = info.split('\n');
//             return (
//               <View key={i} style={s.coifCard}>
//                 <View style={s.coifAvatarWrap}>
//                   <View style={s.coifAvatar}>
//                     <Ionicons name="person" size={32} color="#ccc" />
//                   </View>
//                   <View style={s.online} />
//                 </View>
//                 <Text style={s.coifName}>{nom}</Text>
//                 <View style={s.locRow}>
//                   <Ionicons name="location-outline" size={12} color="#aaa" />
//                   <Text style={s.locText}>{ville}</Text>
//                 </View>
//               </View>
//             );
//           })}
//         </View>

//         {/* RDV récents */}
//         <View style={[s.card, { marginTop: 4 }]}>
//           <View style={s.rdvTop}>
//             <View style={s.row}>
//               <Feather name="calendar" size={18} color="#333" style={{ marginRight: 8 }} />
//               <Text style={s.cardTitle}>Rendez-vous récents</Text>
//             </View>
//             <Text style={s.voirTout}>Voir tout</Text>
//           </View>
//           <Text style={s.aucun}>Aucun rendez-vous à venir</Text>
//         </View>

//         <View style={{ height: 20 }} />
//       </ScrollView>
//     </SafeAreaView>
//   );
// }

// const s = StyleSheet.create({
//   safe: { flex: 1, backgroundColor: '#f5f5f5' },
//   scroll: { flex: 1, paddingHorizontal: 16, paddingTop: 16 },
//   card: {
//     backgroundColor: '#fff', borderRadius: 16, padding: 16, marginBottom: 14,
//     shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 6,
//     shadowOffset: { width: 0, height: 2 }, elevation: 2,
//   },
//   row: { flexDirection: 'row', alignItems: 'center' },
//   flex: { flex: 1, marginLeft: 12 },
//   userIcon: {
//     width: 48, height: 48, borderRadius: 24,
//     backgroundColor: '#f0f0f0', alignItems: 'center', justifyContent: 'center',
//   },
//   name: { fontSize: 16, fontWeight: '700', color: '#222' },
//   sub: { fontSize: 13, color: '#888', marginTop: 2 },
//   gear: {
//     width: 36, height: 36, borderRadius: 18,
//     borderWidth: 1, borderColor: '#ddd', alignItems: 'center', justifyContent: 'center',
//   },
//   cardTitle: { fontSize: 16, fontWeight: '700', color: '#222', marginBottom: 0 },
//   greenBtn: {
//     backgroundColor: GREEN, borderRadius: 30,
//     paddingVertical: 14, alignItems: 'center', marginTop: 14,
//   },
//   greenBtnText: { color: '#fff', fontSize: 15, fontWeight: '600' },
//   sectionTitle: { fontSize: 18, fontWeight: '800', color: '#222', marginBottom: 4 },
//   sectionSub: { fontSize: 13, color: GREEN, marginBottom: 14 },
//   coifRow: { flexDirection: 'row', gap: 12, marginBottom: 14 },
//   coifCard: {
//     flex: 1, backgroundColor: '#fff', borderRadius: 16, padding: 16,
//     alignItems: 'center', shadowColor: '#000', shadowOpacity: 0.05,
//     shadowRadius: 6, shadowOffset: { width: 0, height: 2 }, elevation: 2,
//   },
//   coifAvatarWrap: { position: 'relative', marginBottom: 10 },
//   coifAvatar: {
//     width: 72, height: 72, borderRadius: 36,
//     backgroundColor: '#e8e8e8', alignItems: 'center', justifyContent: 'center',
//   },
//   online: {
//     position: 'absolute', bottom: 2, right: 2,
//     width: 14, height: 14, borderRadius: 7,
//     backgroundColor: GREEN, borderWidth: 2, borderColor: '#fff',
//   },
//   coifName: { fontSize: 13, fontWeight: '700', color: '#222', textAlign: 'center', marginBottom: 6 },
//   locRow: { flexDirection: 'row', alignItems: 'center', gap: 2 },
//   locText: { fontSize: 12, color: '#888' },
//   rdvTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
//   voirTout: { fontSize: 13, color: GREEN, fontWeight: '600' },
//   aucun: { textAlign: 'center', color: '#aaa', fontSize: 14, paddingVertical: 8 },
// });
 