
// app/rendez-vous.tsx
import { Feather } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useState } from 'react';
import { SafeAreaView, StatusBar, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { AppHeader, BottomNav, GREEN, HelloCard, WHITE } from '../components/AppShell';
import { useAppShell } from '../hooks/useAppShell';

export default function RendezVousScreen() {
  const { isDark, toggleTheme, profile, prenom, handleLogout } = useAppShell();
  const [activeTab, setActiveTab] = useState<'avenir' | 'historique'>('avenir');

  const bg      = isDark ? '#121212' : '#f5f5f5';
  const cardBg  = isDark ? '#1E1E1E' : WHITE;
  const textCol = isDark ? '#fff'    : '#222';
  const subCol  = isDark ? '#aaa'    : '#888';

  return (
    <SafeAreaView style={[s.safe, { backgroundColor: bg }]}>
      <StatusBar barStyle={isDark ? 'light-content' : 'dark-content'} />
      <AppHeader profile={profile} isDark={isDark} onToggleTheme={toggleTheme} onLogout={handleLogout} />

      <View style={[s.body, { backgroundColor: bg }]}>
        <HelloCard prenom={prenom} isDark={isDark} />

        <View style={[s.toggle, { backgroundColor: isDark ? '#2a2a2a' : '#efefef' }]}>
          <TouchableOpacity style={[s.toggleBtn, activeTab === 'avenir' && s.toggleActive]} onPress={() => setActiveTab('avenir')}>
            <Text style={[s.toggleText, activeTab === 'avenir' && s.toggleTextActive]}>À venir (0)</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[s.toggleBtn, activeTab === 'historique' && s.toggleActive]} onPress={() => setActiveTab('historique')}>
            <Text style={[s.toggleText, activeTab === 'historique' && s.toggleTextActive]}>Historique (0)</Text>
          </TouchableOpacity>
        </View>

        <View style={[s.emptyCard, { backgroundColor: cardBg }]}>
          <Feather name="calendar" size={60} color={GREEN} style={{ marginBottom: 20 }} />
          <Text style={[s.emptyTitle, { color: textCol }]}>Aucun rendez-vous à venir</Text>
          <Text style={[s.emptySub,  { color: subCol }]}>Réservez votre prochain rendez-vous dès maintenant</Text>
          <TouchableOpacity style={s.greenBtn} onPress={() => router.push('/rechercher' as any)}>
            <Text style={s.greenBtnText}>Trouver un prestataire</Text>
          </TouchableOpacity>
        </View>
      </View>

      <BottomNav active="rendez-vous" isDark={isDark} />
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  safe:             { flex: 1 },
  body:             { flex: 1, paddingHorizontal: 16, paddingTop: 16 },
  toggle:           { flexDirection: 'row', borderRadius: 30, padding: 4, marginBottom: 16 },
  toggleBtn:        { flex: 1, paddingVertical: 12, borderRadius: 26, alignItems: 'center' },
  toggleActive:     { backgroundColor: GREEN },
  toggleText:       { fontSize: 15, fontWeight: '600', color: '#555' },
  toggleTextActive: { color: '#fff' },
  emptyCard:        { borderRadius: 20, padding: 32, alignItems: 'center', shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 8, shadowOffset: { width: 0, height: 2 }, elevation: 2 },
  emptyTitle:       { fontSize: 20, fontWeight: '800', textAlign: 'center', marginBottom: 10 },
  emptySub:         { fontSize: 14, textAlign: 'center', lineHeight: 20, marginBottom: 24, paddingHorizontal: 10 },
  greenBtn:         { backgroundColor: GREEN, borderRadius: 30, paddingVertical: 14, paddingHorizontal: 36 },
  greenBtnText:     { color: '#fff', fontSize: 15, fontWeight: '600' },
});


























