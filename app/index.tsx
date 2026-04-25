
import { Feather, Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import React from 'react';
import {
  SafeAreaView,
  ScrollView,
  StatusBar,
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

export default function HomeScreen() {
  return (
    <SafeAreaView style={s.safe}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />
      <AppHeader />
      <ScrollView style={s.scroll} showsVerticalScrollIndicator={false}>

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

        {/* Trouver coiffeur */}
        <View style={s.card}>
          <View style={s.row}>
            <Feather name="search" size={18} color="#333" style={{ marginRight: 8 }} />
            <Text style={s.cardTitle}>Trouver un coiffeur</Text>
          </View>
          <TouchableOpacity style={s.greenBtn}>
            <Text style={s.greenBtnText}>Commencer la recherche</Text>
          </TouchableOpacity>
        </View>

        {/* Coiffeurs recommandés */}
        <Text style={s.sectionTitle}>Coiffeurs recommandés</Text>
        <Text style={s.sectionSub}>Découvrez nos coiffeurs disponibles</Text>
        <View style={s.coifRow}>
          {['Homina\nCluses', 'Atelier Ohin by Glw...\nBry-sur-Marne'].map((info, i) => {
            const [nom, ville] = info.split('\n');
            return (
              <View key={i} style={s.coifCard}>
                <View style={s.coifAvatarWrap}>
                  <View style={s.coifAvatar}>
                    <Ionicons name="person" size={32} color="#ccc" />
                  </View>
                  <View style={s.online} />
                </View>
                <Text style={s.coifName}>{nom}</Text>
                <View style={s.locRow}>
                  <Ionicons name="location-outline" size={12} color="#aaa" />
                  <Text style={s.locText}>{ville}</Text>
                </View>
              </View>
            );
          })}
        </View>

        {/* RDV récents */}
        <View style={[s.card, { marginTop: 4 }]}>
          <View style={s.rdvTop}>
            <View style={s.row}>
              <Feather name="calendar" size={18} color="#333" style={{ marginRight: 8 }} />
              <Text style={s.cardTitle}>Rendez-vous récents</Text>
            </View>
            <Text style={s.voirTout}>Voir tout</Text>
          </View>
          <Text style={s.aucun}>Aucun rendez-vous à venir</Text>
        </View>

        <View style={{ height: 20 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#f5f5f5' },
  scroll: { flex: 1, paddingHorizontal: 16, paddingTop: 16 },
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
  cardTitle: { fontSize: 16, fontWeight: '700', color: '#222', marginBottom: 0 },
  greenBtn: {
    backgroundColor: GREEN, borderRadius: 30,
    paddingVertical: 14, alignItems: 'center', marginTop: 14,
  },
  greenBtnText: { color: '#fff', fontSize: 15, fontWeight: '600' },
  sectionTitle: { fontSize: 18, fontWeight: '800', color: '#222', marginBottom: 4 },
  sectionSub: { fontSize: 13, color: GREEN, marginBottom: 14 },
  coifRow: { flexDirection: 'row', gap: 12, marginBottom: 14 },
  coifCard: {
    flex: 1, backgroundColor: '#fff', borderRadius: 16, padding: 16,
    alignItems: 'center', shadowColor: '#000', shadowOpacity: 0.05,
    shadowRadius: 6, shadowOffset: { width: 0, height: 2 }, elevation: 2,
  },
  coifAvatarWrap: { position: 'relative', marginBottom: 10 },
  coifAvatar: {
    width: 72, height: 72, borderRadius: 36,
    backgroundColor: '#e8e8e8', alignItems: 'center', justifyContent: 'center',
  },
  online: {
    position: 'absolute', bottom: 2, right: 2,
    width: 14, height: 14, borderRadius: 7,
    backgroundColor: GREEN, borderWidth: 2, borderColor: '#fff',
  },
  coifName: { fontSize: 13, fontWeight: '700', color: '#222', textAlign: 'center', marginBottom: 6 },
  locRow: { flexDirection: 'row', alignItems: 'center', gap: 2 },
  locText: { fontSize: 12, color: '#888' },
  rdvTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  voirTout: { fontSize: 13, color: GREEN, fontWeight: '600' },
  aucun: { textAlign: 'center', color: '#aaa', fontSize: 14, paddingVertical: 8 },
});
 