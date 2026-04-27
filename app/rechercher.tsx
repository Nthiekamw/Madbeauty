
// app/rechercher.tsx
import { Feather, Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import { SafeAreaView, ScrollView, StatusBar, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { AppHeader, BottomNav, GREEN, HelloCard, WHITE } from '../components/AppShell';
import { useAppShell } from '../hooks/useAppShell';

const coiffeurs = [
  { id: '1', nom: 'BAZILE',       ville: 'Creil',              type: 'En salon', contact: 'Contact réservé aux clients' },
  { id: '2', nom: 'Braidsby Ty',  ville: 'Stains',             type: 'En salon', contact: 'Contact réservé aux clients' },
  { id: '3', nom: 'braidsbyalix', ville: 'Le Plessis-Trévise', type: 'En salon', contact: 'Contact réservé aux clients' },
];

export default function RechercherScreen() {
  const { isDark, toggleTheme, profile, prenom, handleLogout } = useAppShell();
  const [search, setSearch] = useState('');

  const bg      = isDark ? '#121212' : '#f5f5f5';
  const cardBg  = isDark ? '#1E1E1E' : WHITE;
  const textCol = isDark ? '#fff'    : '#222';
  const subCol  = isDark ? '#aaa'    : '#888';

  return (
    <SafeAreaView style={[s.safe, { backgroundColor: bg }]}>
      <StatusBar barStyle={isDark ? 'light-content' : 'dark-content'} />
      <AppHeader profile={profile} isDark={isDark} onToggleTheme={toggleTheme} onLogout={handleLogout} />

      <ScrollView style={[s.scroll, { backgroundColor: bg }]} showsVerticalScrollIndicator={false}>
        <HelloCard prenom={prenom} isDark={isDark} />

        {/* Barre de recherche */}
        <View style={s.searchRow}>
          <View style={[s.searchBox, { backgroundColor: cardBg }]}>
            <Feather name="search" size={16} color={GREEN} style={{ marginRight: 6 }} />
            <TextInput style={[s.searchInput, { color: textCol }]} placeholder="Rechercher ville..." placeholderTextColor={GREEN} value={search} onChangeText={setSearch} />
          </View>
          <TouchableOpacity style={s.btnGreen}><Ionicons name="location" size={20} color="#fff" /></TouchableOpacity>
          <TouchableOpacity style={[s.btnOutline, { backgroundColor: cardBg }]}><Feather name="sliders" size={18} color="#555" /></TouchableOpacity>
          <TouchableOpacity style={[s.btnOutline, { backgroundColor: cardBg }]}>
            <Feather name="filter" size={18} color="#555" />
            <View style={s.filterDot} />
          </TouchableOpacity>
        </View>

        {coiffeurs.map((c) => (
          <View key={c.id} style={[s.coifCard, { backgroundColor: cardBg }]}>
            <View style={s.coifTop}>
              <View style={s.coifAvatar}><Ionicons name="person" size={32} color="#ccc" /></View>
              <View style={s.coifInfo}>
                <View style={s.nameRow}>
                  <Text style={[s.coifNom, { color: textCol }]}>{c.nom}</Text>
                  <View style={s.badge}><Text style={s.badgeText}>Disponible</Text></View>
                </View>
                <View style={s.infoRow}><Ionicons name="location-outline" size={13} color="#aaa" /><Text style={[s.infoText, { color: subCol }]}>{c.ville}</Text></View>
                <View style={s.infoRow}><Feather name="clock" size={13} color="#aaa" /><Text style={[s.infoText, { color: subCol }]}>{c.type}</Text></View>
                <View style={s.infoRow}><Feather name="lock" size={13} color="#aaa" /><Text style={[s.infoText, { color: subCol }]}>{c.contact}</Text></View>
              </View>
            </View>
            <View style={s.actions}>
              <TouchableOpacity style={s.voirBtn}><Text style={s.voirBtnText}>Voir profil</Text></TouchableOpacity>
              <TouchableOpacity style={[s.calBtn, { borderColor: isDark ? '#333' : '#ddd' }]}><Feather name="calendar" size={20} color="#555" /></TouchableOpacity>
            </View>
          </View>
        ))}
        <View style={{ height: 20 }} />
      </ScrollView>

      <BottomNav active="rechercher" isDark={isDark} />
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  safe:        { flex: 1 },
  scroll:      { flex: 1, paddingHorizontal: 16, paddingTop: 16 },
  searchRow:   { flexDirection: 'row', alignItems: 'center', marginBottom: 16, gap: 8 },
  searchBox:   { flex: 1, flexDirection: 'row', alignItems: 'center', borderRadius: 30, borderWidth: 1, borderColor: '#ddd', paddingHorizontal: 14, paddingVertical: 11 },
  searchInput: { flex: 1, fontSize: 14, padding: 0 },
  btnGreen:    { width: 46, height: 46, borderRadius: 23, backgroundColor: GREEN, alignItems: 'center', justifyContent: 'center' },
  btnOutline:  { width: 46, height: 46, borderRadius: 23, borderWidth: 1, borderColor: '#ddd', alignItems: 'center', justifyContent: 'center', position: 'relative' },
  filterDot:   { position: 'absolute', top: 6, right: 7, width: 9, height: 9, borderRadius: 5, backgroundColor: GREEN, borderWidth: 1.5, borderColor: '#fff' },
  coifCard:    { borderRadius: 16, padding: 16, marginBottom: 14, shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 6, shadowOffset: { width: 0, height: 2 }, elevation: 2 },
  coifTop:     { flexDirection: 'row', marginBottom: 14 },
  coifAvatar:  { width: 72, height: 72, borderRadius: 36, backgroundColor: '#f0f0f0', alignItems: 'center', justifyContent: 'center', marginRight: 14 },
  coifInfo:    { flex: 1 },
  nameRow:     { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 6, flexWrap: 'wrap', gap: 4 },
  coifNom:     { fontSize: 15, fontWeight: '800' },
  badge:       { borderWidth: 1.5, borderColor: GREEN, borderRadius: 20, paddingHorizontal: 10, paddingVertical: 3 },
  badgeText:   { color: GREEN, fontSize: 12, fontWeight: '600' },
  infoRow:     { flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 4 },
  infoText:    { fontSize: 13 },
  actions:     { flexDirection: 'row', alignItems: 'center', gap: 10 },
  voirBtn:     { flex: 1, backgroundColor: GREEN, borderRadius: 30, paddingVertical: 13, alignItems: 'center' },
  voirBtnText: { color: '#fff', fontSize: 15, fontWeight: '600' },
  calBtn:      { width: 46, height: 46, borderRadius: 12, borderWidth: 1, alignItems: 'center', justifyContent: 'center' },
});


































// // app/rechercher.tsx
// import { Feather, Ionicons } from '@expo/vector-icons';
// import { useState } from 'react';
// import { SafeAreaView, ScrollView, StatusBar, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
// import { AppHeader, BottomNav, GREEN, WHITE } from '../components/AppShell';
// import { useAppShell } from '../hooks/useAppShell';

// const coiffeurs = [
//   { id: '1', nom: 'BAZILE',       ville: 'Creil',              type: 'En salon', contact: 'Contact réservé aux clients' },
//   { id: '2', nom: 'Braidsby Ty',  ville: 'Stains',             type: 'En salon', contact: 'Contact réservé aux clients' },
//   { id: '3', nom: 'braidsbyalix', ville: 'Le Plessis-Trévise', type: 'En salon', contact: 'Contact réservé aux clients' },
// ];

// export default function RechercherScreen() {
//   const { isDark, toggleTheme, profile, prenom, handleLogout } = useAppShell();
//   const [search, setSearch] = useState('');

//   const bg      = isDark ? '#121212' : '#f5f5f5';
//   const cardBg  = isDark ? '#1E1E1E' : WHITE;
//   const textCol = isDark ? '#fff'    : '#222';
//   const subCol  = isDark ? '#aaa'    : '#888';

//   return (
//     <SafeAreaView style={[s.safe, { backgroundColor: bg }]}>
//       <StatusBar barStyle={isDark ? 'light-content' : 'dark-content'} />
//       <AppHeader
//         profile={profile}
//         isDark={isDark}
//         onToggleTheme={toggleTheme}
//         onLogout={handleLogout}
//       />

//       <ScrollView style={[s.scroll, { backgroundColor: bg }]} showsVerticalScrollIndicator={false}>

//         {/* Bonjour */}
//         <View style={[s.card, { backgroundColor: cardBg }]}>
//           <View style={s.row}>
//             <View style={s.userIcon}>
//               <Ionicons name="person-outline" size={28} color="#ccc" />
//             </View>
//             <View style={s.flex}>
//               <Text style={[s.name, { color: textCol }]}>Bonjour {prenom} ! 👋</Text>
//               <Text style={[s.sub, { color: subCol }]}>Espace client</Text>
//             </View>
//             <TouchableOpacity style={s.gear}>
//               <Feather name="settings" size={18} color="#aaa" />
//             </TouchableOpacity>
//           </View>
//         </View>

//         {/* Barre de recherche */}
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
//           <TouchableOpacity style={[s.btnOutline, { backgroundColor: cardBg }]}>
//             <Feather name="sliders" size={18} color="#555" />
//           </TouchableOpacity>
//           <TouchableOpacity style={[s.btnOutline, { backgroundColor: cardBg }]}>
//             <Feather name="filter" size={18} color="#555" />
//             <View style={s.filterDot} />
//           </TouchableOpacity>
//         </View>

//         {/* Liste coiffeurs */}
//         {coiffeurs.map((c) => (
//           <View key={c.id} style={[s.coifCard, { backgroundColor: cardBg }]}>
//             <View style={s.coifTop}>
//               <View style={s.coifAvatar}>
//                 <Ionicons name="person" size={32} color="#ccc" />
//               </View>
//               <View style={s.coifInfo}>
//                 <View style={s.nameRow}>
//                   <Text style={[s.coifNom, { color: textCol }]}>{c.nom}</Text>
//                   <View style={s.badge}>
//                     <Text style={s.badgeText}>Disponible</Text>
//                   </View>
//                 </View>
//                 <View style={s.infoRow}><Ionicons name="location-outline" size={13} color="#aaa" /><Text style={[s.infoText, { color: subCol }]}>{c.ville}</Text></View>
//                 <View style={s.infoRow}><Feather name="clock" size={13} color="#aaa" /><Text style={[s.infoText, { color: subCol }]}>{c.type}</Text></View>
//                 <View style={s.infoRow}><Feather name="lock" size={13} color="#aaa" /><Text style={[s.infoText, { color: subCol }]}>{c.contact}</Text></View>
//               </View>
//             </View>
//             <View style={s.actions}>
//               <TouchableOpacity style={s.voirBtn}>
//                 <Text style={s.voirBtnText}>Voir profil</Text>
//               </TouchableOpacity>
//               <TouchableOpacity style={[s.calBtn, { borderColor: isDark ? '#333' : '#ddd' }]}>
//                 <Feather name="calendar" size={20} color="#555" />
//               </TouchableOpacity>
//             </View>
//           </View>
//         ))}

//         <View style={{ height: 20 }} />
//       </ScrollView>

//       <BottomNav active="rechercher" isDark={isDark} />
//     </SafeAreaView>
//   );
// }

// const s = StyleSheet.create({
//   safe:       { flex: 1 },
//   scroll:     { flex: 1, paddingHorizontal: 16, paddingTop: 16 },
//   card:       { borderRadius: 16, padding: 16, marginBottom: 14, shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 6, shadowOffset: { width: 0, height: 2 }, elevation: 2 },
//   row:        { flexDirection: 'row', alignItems: 'center' },
//   flex:       { flex: 1, marginLeft: 12 },
//   userIcon:   { width: 48, height: 48, borderRadius: 24, backgroundColor: '#f0f0f0', alignItems: 'center', justifyContent: 'center' },
//   name:       { fontSize: 16, fontWeight: '700' },
//   sub:        { fontSize: 13, marginTop: 2 },
//   gear:       { width: 36, height: 36, borderRadius: 18, borderWidth: 1, borderColor: '#ddd', alignItems: 'center', justifyContent: 'center' },
//   searchRow:  { flexDirection: 'row', alignItems: 'center', marginBottom: 16, gap: 8 },
//   searchBox:  { flex: 1, flexDirection: 'row', alignItems: 'center', borderRadius: 30, borderWidth: 1, borderColor: '#ddd', paddingHorizontal: 14, paddingVertical: 11 },
//   searchInput:{ flex: 1, fontSize: 14, padding: 0 },
//   btnGreen:   { width: 46, height: 46, borderRadius: 23, backgroundColor: GREEN, alignItems: 'center', justifyContent: 'center' },
//   btnOutline: { width: 46, height: 46, borderRadius: 23, borderWidth: 1, borderColor: '#ddd', alignItems: 'center', justifyContent: 'center', position: 'relative' },
//   filterDot:  { position: 'absolute', top: 6, right: 7, width: 9, height: 9, borderRadius: 5, backgroundColor: GREEN, borderWidth: 1.5, borderColor: '#fff' },
//   coifCard:   { borderRadius: 16, padding: 16, marginBottom: 14, shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 6, shadowOffset: { width: 0, height: 2 }, elevation: 2 },
//   coifTop:    { flexDirection: 'row', marginBottom: 14 },
//   coifAvatar: { width: 72, height: 72, borderRadius: 36, backgroundColor: '#f0f0f0', alignItems: 'center', justifyContent: 'center', marginRight: 14 },
//   coifInfo:   { flex: 1 },
//   nameRow:    { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 6, flexWrap: 'wrap', gap: 4 },
//   coifNom:    { fontSize: 15, fontWeight: '800' },
//   badge:      { borderWidth: 1.5, borderColor: GREEN, borderRadius: 20, paddingHorizontal: 10, paddingVertical: 3 },
//   badgeText:  { color: GREEN, fontSize: 12, fontWeight: '600' },
//   infoRow:    { flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 4 },
//   infoText:   { fontSize: 13 },
//   actions:    { flexDirection: 'row', alignItems: 'center', gap: 10 },
//   voirBtn:    { flex: 1, backgroundColor: GREEN, borderRadius: 30, paddingVertical: 13, alignItems: 'center' },
//   voirBtnText:{ color: '#fff', fontSize: 15, fontWeight: '600' },
//   calBtn:     { width: 46, height: 46, borderRadius: 12, borderWidth: 1, alignItems: 'center', justifyContent: 'center' },
// });






















// import { Feather, Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
// import React, { useState } from 'react';
// import {
//     SafeAreaView,
//     ScrollView,
//     StatusBar,
//     StyleSheet,
//     Text,
//     TextInput,
//     TouchableOpacity,
//     View,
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

// const coiffeurs = [
//   { id: '1', nom: 'BAZILE', ville: 'Creil', type: 'En salon', contact: 'Contact réservé aux clients' },
//   { id: '2', nom: 'Braidsby Ty', ville: 'Stains', type: 'En salon', contact: 'Contact réservé aux clients' },
//   { id: '3', nom: 'braidsbyalix', ville: 'Le Plessis-Trévise', type: 'En salon', contact: 'Contact réservé aux clients' },
// ];

// export default function RechercherScreen() {
//   const [search, setSearch] = useState('');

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

//         {/* Barre de recherche */}
//         <View style={s.searchRow}>
//           <View style={s.searchBox}>
//             <Feather name="search" size={16} color={GREEN} style={{ marginRight: 6 }} />
//             <TextInput
//               style={s.searchInput}
//               placeholder="Rechercher ville..."
//               placeholderTextColor={GREEN}
//               value={search}
//               onChangeText={setSearch}
//             />
//           </View>
//           <TouchableOpacity style={s.btnGreen}>
//             <Ionicons name="location" size={20} color="#fff" />
//           </TouchableOpacity>
//           <TouchableOpacity style={s.btnOutline}>
//             <Feather name="sliders" size={18} color="#555" />
//           </TouchableOpacity>
//           <TouchableOpacity style={s.btnOutline}>
//             <Feather name="filter" size={18} color="#555" />
//             <View style={s.filterDot} />
//           </TouchableOpacity>
//         </View>

//         {/* Liste coiffeurs */}
//         {coiffeurs.map((c) => (
//           <View key={c.id} style={s.coifCard}>
//             <View style={s.coifTop}>
//               <View style={s.coifAvatar}>
//                 <Ionicons name="person" size={32} color="#ccc" />
//               </View>
//               <View style={s.coifInfo}>
//                 <View style={s.nameRow}>
//                   <Text style={s.coifNom}>{c.nom}</Text>
//                   <View style={s.badge}>
//                     <Text style={s.badgeText}>Disponible</Text>
//                   </View>
//                 </View>
//                 <View style={s.infoRow}>
//                   <Ionicons name="location-outline" size={13} color="#aaa" />
//                   <Text style={s.infoText}>{c.ville}</Text>
//                 </View>
//                 <View style={s.infoRow}>
//                   <Feather name="clock" size={13} color="#aaa" />
//                   <Text style={s.infoText}>{c.type}</Text>
//                 </View>
//                 <View style={s.infoRow}>
//                   <Feather name="lock" size={13} color="#aaa" />
//                   <Text style={s.infoText}>{c.contact}</Text>
//                 </View>
//               </View>
//             </View>
//             <View style={s.actions}>
//               <TouchableOpacity style={s.voirBtn}>
//                 <Text style={s.voirBtnText}>Voir profil</Text>
//               </TouchableOpacity>
//               <TouchableOpacity style={s.calBtn}>
//                 <Feather name="calendar" size={20} color="#555" />
//               </TouchableOpacity>
//             </View>
//           </View>
//         ))}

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
//   searchRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 16, gap: 8 },
//   searchBox: {
//     flex: 1, flexDirection: 'row', alignItems: 'center',
//     backgroundColor: '#fff', borderRadius: 30, borderWidth: 1,
//     borderColor: '#ddd', paddingHorizontal: 14, paddingVertical: 11,
//   },
//   searchInput: { flex: 1, fontSize: 14, color: GREEN, padding: 0 },
//   btnGreen: {
//     width: 46, height: 46, borderRadius: 23,
//     backgroundColor: GREEN, alignItems: 'center', justifyContent: 'center',
//   },
//   btnOutline: {
//     width: 46, height: 46, borderRadius: 23,
//     borderWidth: 1, borderColor: '#ddd', backgroundColor: '#fff',
//     alignItems: 'center', justifyContent: 'center', position: 'relative',
//   },
//   filterDot: {
//     position: 'absolute', top: 6, right: 7,
//     width: 9, height: 9, borderRadius: 5,
//     backgroundColor: GREEN, borderWidth: 1.5, borderColor: '#fff',
//   },
//   coifCard: {
//     backgroundColor: '#fff', borderRadius: 16, padding: 16, marginBottom: 14,
//     shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 6,
//     shadowOffset: { width: 0, height: 2 }, elevation: 2,
//   },
//   coifTop: { flexDirection: 'row', marginBottom: 14 },
//   coifAvatar: {
//     width: 72, height: 72, borderRadius: 36,
//     backgroundColor: '#f0f0f0', alignItems: 'center', justifyContent: 'center', marginRight: 14,
//   },
//   coifInfo: { flex: 1 },
//   nameRow: {
//     flexDirection: 'row', alignItems: 'center',
//     justifyContent: 'space-between', marginBottom: 6, flexWrap: 'wrap', gap: 4,
//   },
//   coifNom: { fontSize: 15, fontWeight: '800', color: '#222' },
//   badge: {
//     borderWidth: 1.5, borderColor: GREEN, borderRadius: 20,
//     paddingHorizontal: 10, paddingVertical: 3,
//   },
//   badgeText: { color: GREEN, fontSize: 12, fontWeight: '600' },
//   infoRow: { flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 4 },
//   infoText: { fontSize: 13, color: '#666' },
//   actions: { flexDirection: 'row', alignItems: 'center', gap: 10 },
//   voirBtn: {
//     flex: 1, backgroundColor: GREEN, borderRadius: 30,
//     paddingVertical: 13, alignItems: 'center',
//   },
//   voirBtnText: { color: '#fff', fontSize: 15, fontWeight: '600' },
//   calBtn: {
//     width: 46, height: 46, borderRadius: 12,
//     borderWidth: 1, borderColor: '#ddd', alignItems: 'center', justifyContent: 'center',
//   },
// });
