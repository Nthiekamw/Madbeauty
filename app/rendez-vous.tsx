import { Feather, Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import React, { useState } from 'react';
import {
    SafeAreaView, StatusBar,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';

const GREEN = '#4CAF50';

function AppHeader() {
  return (
    <View style={headerStyles.header}>
      <View style={headerStyles.left}>
        <View style={headerStyles.avatar}>
          <Ionicons name="people" size={20} color="#666" />
        </View>
        <Text style={headerStyles.title}>Mon Espace</Text>
      </View>
      <View style={headerStyles.right}>
        <TouchableOpacity style={headerStyles.btn}>
          <Feather name="sun" size={20} color="#666" />
        </TouchableOpacity>
        <TouchableOpacity style={headerStyles.btn}>
          <Ionicons name="notifications-outline" size={22} color="#e53935" />
          <View style={headerStyles.dot} />
        </TouchableOpacity>
        <TouchableOpacity style={headerStyles.btn}>
          <Feather name="help-circle" size={21} color="#666" />
        </TouchableOpacity>
        <TouchableOpacity style={headerStyles.btn}>
          <MaterialCommunityIcons name="logout" size={21} color="#666" />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const headerStyles = StyleSheet.create({
  header: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    backgroundColor: '#fff', paddingHorizontal: 16, paddingVertical: 12,
    borderBottomWidth: 1, borderBottomColor: '#eee',
  },
  left: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  avatar: {
    width: 40, height: 40, borderRadius: 20,
    backgroundColor: '#ddd', alignItems: 'center', justifyContent: 'center',
  },
  title: { fontSize: 16, fontWeight: '600', color: '#333' },
  right: { flexDirection: 'row', alignItems: 'center' },
  btn: { padding: 7, position: 'relative' },
  dot: {
    position: 'absolute', top: 5, right: 5,
    width: 8, height: 8, borderRadius: 4,
    backgroundColor: '#e53935', borderWidth: 1.5, borderColor: '#fff',
  },
});

export default function RendezVousScreen() {
  const [activeTab, setActiveTab] = useState<'avenir' | 'historique'>('avenir');

  return (
    <SafeAreaView style={s.safe}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />
      <AppHeader />

      <View style={s.body}>
        {/* Bonjour */}
        <View style={s.card}>
          <View style={s.row}>
            <View style={s.userIcon}>
              <Ionicons name="person-outline" size={28} color="#ccc" />
            </View>
            <View style={s.flex}>
              <Text style={s.name}>Bonjour Gloria !</Text>
              <Text style={s.sub}>Espace client</Text>
            </View>
            <TouchableOpacity style={s.gear}>
              <Feather name="settings" size={18} color="#aaa" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Toggle */}
        <View style={s.toggle}>
          <TouchableOpacity
            style={[s.toggleBtn, activeTab === 'avenir' && s.toggleActive]}
            onPress={() => setActiveTab('avenir')}
          >
            <Text style={[s.toggleText, activeTab === 'avenir' && s.toggleTextActive]}>
              À venir (0)
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[s.toggleBtn, activeTab === 'historique' && s.toggleActive]}
            onPress={() => setActiveTab('historique')}
          >
            <Text style={[s.toggleText, activeTab === 'historique' && s.toggleTextActive]}>
              Historique (0)
            </Text>
          </TouchableOpacity>
        </View>

        {/* Empty state */}
        <View style={s.emptyCard}>
          <Feather name="calendar" size={60} color={GREEN} style={{ marginBottom: 20 }} />
          <Text style={s.emptyTitle}>Aucun rendez-vous à venir</Text>
          <Text style={s.emptySub}>
            Réservez votre prochain rendez-vous dès maintenant
          </Text>
          <TouchableOpacity style={s.greenBtn}>
            <Text style={s.greenBtnText}>Trouver un coiffeur</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#f5f5f5' },
  body: { flex: 1, paddingHorizontal: 16, paddingTop: 16 },
  card: {
    backgroundColor: '#fff', borderRadius: 16, padding: 16, marginBottom: 14,
    shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 }, elevation: 2,
  },
  row: { flexDirection: 'row', alignItems: 'center' },
  flex: { flex: 1, marginLeft: 12 },
  userIcon: {
    width: 48, height: 48, borderRadius: 24,
    backgroundColor: '#f0f0f0', alignItems: 'center', justifyContent: 'center',
  },
  name: { fontSize: 16, fontWeight: '700', color: '#222' },
  sub: { fontSize: 13, color: '#888', marginTop: 2 },
  gear: {
    width: 36, height: 36, borderRadius: 18,
    borderWidth: 1, borderColor: '#ddd', alignItems: 'center', justifyContent: 'center',
  },
  toggle: {
    flexDirection: 'row', backgroundColor: '#efefef',
    borderRadius: 30, padding: 4, marginBottom: 16,
  },
  toggleBtn: { flex: 1, paddingVertical: 12, borderRadius: 26, alignItems: 'center' },
  toggleActive: { backgroundColor: GREEN },
  toggleText: { fontSize: 15, fontWeight: '600', color: '#555' },
  toggleTextActive: { color: '#fff' },
  emptyCard: {
    backgroundColor: '#fff', borderRadius: 20, padding: 32,
    alignItems: 'center', shadowColor: '#000', shadowOpacity: 0.05,
    shadowRadius: 8, shadowOffset: { width: 0, height: 2 }, elevation: 2,
  },
  emptyTitle: { fontSize: 20, fontWeight: '800', color: '#222', textAlign: 'center', marginBottom: 10 },
  emptySub: { fontSize: 14, color: '#999', textAlign: 'center', lineHeight: 20, marginBottom: 24, paddingHorizontal: 10 },
  greenBtn: { backgroundColor: GREEN, borderRadius: 30, paddingVertical: 14, paddingHorizontal: 36 },
  greenBtnText: { color: '#fff', fontSize: 15, fontWeight: '600' },
});
