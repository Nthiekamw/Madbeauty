
// app/chat.tsx
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView, StatusBar, StyleSheet, Text, View } from 'react-native';
import { AppHeader, BottomNav, HelloCard } from '../components/AppShell';
import { useAppShell } from '../hooks/useAppShell';

export default function ChatScreen() {
  const { isDark, toggleTheme, profile, prenom, handleLogout } = useAppShell();
  const bg = isDark ? '#121212' : '#fff';

  return (
    <SafeAreaView style={[s.safe, { backgroundColor: bg }]}>
      <StatusBar barStyle={isDark ? 'light-content' : 'dark-content'} />
      <AppHeader profile={profile} isDark={isDark} onToggleTheme={toggleTheme} onLogout={handleLogout} />

      <View style={[s.body, { backgroundColor: bg }]}>
        <HelloCard prenom={prenom} isDark={isDark} />

        <View style={s.emptyState}>
          <Ionicons name="chatbubble-outline" size={80} color="#d0d0d0" style={{ marginBottom: 16 }} />
          <Text style={[s.emptyTitle, { color: isDark ? '#555' : '#aaa' }]}>Aucune conversation</Text>
          <Text style={[s.emptySub,  { color: isDark ? '#444' : '#bbb' }]}>
            Vos conversations apparaîtront ici
          </Text>
        </View>
      </View>

      <BottomNav active="chat" isDark={isDark} />
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  safe:       { flex: 1 },
  body:       { flex: 1, paddingHorizontal: 16, paddingTop: 16 },
  emptyState: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingBottom: 80 },
  emptyTitle: { fontSize: 17, fontWeight: '500', marginBottom: 6 },
  emptySub:   { fontSize: 14, textAlign: 'center' },
});















































// // app/chat.tsx
// import { Feather, Ionicons } from '@expo/vector-icons';
// import { SafeAreaView, StatusBar, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
// import { AppHeader, BottomNav, WHITE } from '../components/AppShell';
// import { useAppShell } from '../hooks/useAppShell';

// export default function ChatScreen() {
//   const { isDark, toggleTheme, profile, prenom, handleLogout } = useAppShell();

//   const bg      = isDark ? '#121212' : '#fff';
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

//       <View style={[s.body, { backgroundColor: bg }]}>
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

//         {/* Empty state */}
//         <View style={s.emptyState}>
//           <Ionicons name="chatbubble-outline" size={80} color="#d0d0d0" style={{ marginBottom: 16 }} />
//           <Text style={[s.emptyTitle, { color: isDark ? '#555' : '#aaa' }]}>Aucune conversation</Text>
//           <Text style={[s.emptySub, { color: isDark ? '#444' : '#bbb' }]}>
//             Vos conversations apparaîtront ici
//           </Text>
//         </View>
//       </View>

//       <BottomNav active="chat" isDark={isDark} />
//     </SafeAreaView>
//   );
// }

// const s = StyleSheet.create({
//   safe:       { flex: 1 },
//   body:       { flex: 1, paddingHorizontal: 16, paddingTop: 16 },
//   card:       { borderRadius: 16, padding: 16, marginBottom: 14, shadowColor: '#000', shadowOpacity: 0.04, shadowRadius: 6, shadowOffset: { width: 0, height: 2 }, elevation: 1 },
//   row:        { flexDirection: 'row', alignItems: 'center' },
//   flex:       { flex: 1, marginLeft: 12 },
//   userIcon:   { width: 48, height: 48, borderRadius: 24, backgroundColor: '#f0f0f0', alignItems: 'center', justifyContent: 'center' },
//   name:       { fontSize: 16, fontWeight: '700' },
//   sub:        { fontSize: 13, marginTop: 2 },
//   gear:       { width: 36, height: 36, borderRadius: 18, borderWidth: 1, borderColor: '#ddd', alignItems: 'center', justifyContent: 'center' },
//   emptyState: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingBottom: 80 },
//   emptyTitle: { fontSize: 17, fontWeight: '500', marginBottom: 6 },
//   emptySub:   { fontSize: 14, textAlign: 'center' },
// });























// import { Feather, Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
// import React from 'react';
// import {
//     SafeAreaView, StatusBar,
//     StyleSheet,
//     Text,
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

// export default function ChatScreen() {
//   return (
//     <SafeAreaView style={s.safe}>
//       <StatusBar barStyle="dark-content" backgroundColor="#fff" />
//       <AppHeader />

//       <View style={s.body}>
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

//         {/* Empty state */}
//         <View style={s.emptyState}>
//           <Ionicons name="chatbubble-outline" size={80} color="#d0d0d0" style={{ marginBottom: 16 }} />
//           <Text style={s.emptyTitle}>Aucune conversation</Text>
//           <Text style={s.emptySub}>Vos conversations apparaîtront ici</Text>
//         </View>
//       </View>
//     </SafeAreaView>
//   );
// }

// const s = StyleSheet.create({
//   safe: { flex: 1, backgroundColor: '#fff' },
//   body: { flex: 1, paddingHorizontal: 16, paddingTop: 16 },
//   card: {
//     backgroundColor: '#fff', borderRadius: 16, padding: 16, marginBottom: 14,
//     borderWidth: 1, borderColor: '#f0f0f0',
//     shadowColor: '#000', shadowOpacity: 0.04, shadowRadius: 6,
//     shadowOffset: { width: 0, height: 2 }, elevation: 1,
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
//   emptyState: {
//     flex: 1, alignItems: 'center', justifyContent: 'center', paddingBottom: 80,
//   },
//   emptyTitle: { fontSize: 17, fontWeight: '500', color: '#aaa', marginBottom: 6 },
//   emptySub: { fontSize: 14, color: '#bbb', textAlign: 'center' },
// });
