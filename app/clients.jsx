// app/provider/index.jsx  (ou app/provider-home.jsx)
// Dashboard prestataire — inspiré exactement de l'interface MadRead

import { Feather, Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import {
    SafeAreaView,
    ScrollView,
    StatusBar,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import { getProfile, signOut } from '../auth/authService';
import { supabase } from '../lib/supabase';

const GREEN      = '#2D7A4F';
const GREEN_LIGHT= '#E8F5EE';
const RED_BG     = '#FDECEA';
const RED_BORDER = '#F5C2BB';
const RED_TEXT   = '#C0392B';
const RED_ICON   = '#E53935';
const WHITE      = '#FFFFFF';
const GREY_BG    = '#F5F5F5';

// Étapes de complétion du profil
const STEPS = [
  { key: 'services',     label: '• Services',              done: false },
  { key: 'realisations', label: '• Réalisations',          done: false },
  { key: 'dispo',        label: '• Disponibilités',        done: false },
  { key: 'photo',        label: '• Photo de profil',       done: false },
  { key: 'conditions',   label: '+ Conditions de service', done: false },
  { key: 'confort',      label: '+ Confort client',        done: false },
  { key: 'abonnement',   label: '• Abonnement Pro',        done: false },
  { key: 'paiements',    label: '+ Paiements en ligne',    done: false },
];

// ── Header ────────────────────────────────────────────────────────────────────
function ProHeader({ profile, onLogout }) {
  const initials = profile
    ? `${profile.first_name?.[0] ?? ''}${profile.last_name?.[0] ?? ''}`.toUpperCase()
    : '';

  return (
    <View style={h.header}>
      <View style={h.left}>
        <View style={h.avatar}>
          {initials
            ? <Text style={h.initials}>{initials}</Text>
            : <Ionicons name="person" size={20} color="#aaa" />}
        </View>
        <Text style={h.title}>Espace Pro</Text>
      </View>
      <View style={h.right}>
        <TouchableOpacity style={h.btn}><Feather name="sun" size={20} color="#666" /></TouchableOpacity>
        <TouchableOpacity style={h.btn}><Ionicons name="notifications-outline" size={22} color="#666" /></TouchableOpacity>
        <TouchableOpacity style={h.btn}><Feather name="help-circle" size={21} color="#666" /></TouchableOpacity>
        <TouchableOpacity style={h.btn} onPress={onLogout}>
          <MaterialCommunityIcons name="logout" size={21} color="#666" />
        </TouchableOpacity>
      </View>
    </View>
  );
}

// ── Bottom nav ────────────────────────────────────────────────────────────────
function BottomNav({ active }) {
  const items = [
    { key: 'accueil',    label: 'Accueil',     icon: 'home-outline',  lib: 'ion',     route: '/provider-home' },
    { key: 'rdv',        label: 'Rendez-vous', icon: 'calendar',      lib: 'feather', route: '/rendez-vous' },
    { key: 'chat',       label: 'Chat',        icon: 'chatbubble-outline', lib: 'ion', route: '/chat' },
    { key: 'clients',    label: 'Clients',     icon: 'people',        lib: 'ion',     route: '/provider-home' },
  ];
  return (
    <View style={nav.bar}>
      {items.map((item) => {
        const isActive = active === item.key;
        const color    = isActive ? GREEN : '#888';
        const Icon     = item.lib === 'ion'
          ? <Ionicons name={item.icon} size={24} color={color} />
          : <Feather  name={item.icon} size={22} color={color} />;
        return (
          <TouchableOpacity
            key={item.key}
            style={[nav.item, isActive && nav.itemActive]}
            onPress={() => router.replace(item.route)}
          >
            {Icon}
            <Text style={[nav.label, isActive && nav.labelActive]}>{item.label}</Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

// ── Barre de progression ──────────────────────────────────────────────────────
function ProgressBar({ percent }) {
  return (
    <View style={p.wrap}>
      <View style={p.track}>
        <View style={[p.fill, { width: `${percent}%` }]} />
      </View>
    </View>
  );
}

// ── Écran principal ───────────────────────────────────────────────────────────
export default function ProviderDashboard() {
  const [profile,   setProfile]   = useState(null);
  const [activeTab, setActiveTab] = useState('avis'); // 'clients' | 'avis'
  const [progress]                = useState(0);

  useEffect(() => {
    const load = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (session?.user) {
        const res = await getProfile(session.user.id);
        if (res?.profile) setProfile(res.profile);
      }
    };
    load();
  }, []);

  const handleLogout = async () => { await signOut(); };

  const prenom = profile?.first_name ?? 'vous';

  return (
    <SafeAreaView style={s.safe}>
      <StatusBar barStyle="dark-content" backgroundColor={WHITE} />
      <ProHeader profile={profile} onLogout={handleLogout} />

      <ScrollView style={s.scroll} showsVerticalScrollIndicator={false}>

        {/* ── Carte Bonjour ── */}
        <View style={s.helloCard}>
          <View style={s.helloRow}>
            <View style={s.helloAvatar}>
              <Ionicons name="person" size={26} color="#bbb" />
            </View>
            <View style={s.helloInfo}>
              <Text style={s.helloName}>Bonjour {prenom} !</Text>
              <Text style={s.helloSub}>Espace coiffeur</Text>
            </View>
            {/* Actions rapides */}
            <View style={s.helloActions}>
              {[
                { icon: 'refresh-cw', lib: 'feather' },
                { icon: 'credit-card', lib: 'feather' },
                { icon: 'share-2',    lib: 'feather' },
                { icon: 'settings',   lib: 'feather' },
              ].map((a, i) => (
                <TouchableOpacity key={i} style={s.actionBtn}>
                  <Feather name={a.icon} size={16} color="#888" />
                </TouchableOpacity>
              ))}
            </View>
          </View>
        </View>

        {/* ── Carte complétion profil ── */}
        <TouchableOpacity style={s.alertCard} activeOpacity={0.85}>
          <View style={s.alertTop}>
            <View style={s.alertIconWrap}>
              <Ionicons name="alert-circle" size={28} color={RED_ICON} />
            </View>
            <View style={s.alertText}>
              <Text style={s.alertTitle}>Complétez votre profil pour{'\n'}recevoir des clients</Text>
              <Text style={s.alertSub}>
                Complétez votre profil pour commencer à recevoir des réservations.
              </Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color={RED_TEXT} style={{ marginLeft: 4 }} />
          </View>

          {/* Barre progression */}
          <View style={s.progressRow}>
            <Text style={s.progressLabel}>Progression</Text>
            <Text style={s.progressPct}>{progress}%</Text>
          </View>
          <ProgressBar percent={progress} />

          {/* Tags étapes */}
          <View style={s.tagsWrap}>
            {STEPS.map((step) => (
              <TouchableOpacity key={step.key} style={s.tag}>
                <Text style={s.tagText}>{step.label}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </TouchableOpacity>

        {/* ── Toggle Clients / Avis ── */}
        <View style={s.toggle}>
          <TouchableOpacity
            style={[s.toggleBtn, activeTab === 'clients' && s.toggleBtnActive]}
            onPress={() => setActiveTab('clients')}
          >
            <Text style={[s.toggleText, activeTab === 'clients' && s.toggleTextActive]}>
              Clients (0)
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[s.toggleBtn, activeTab === 'avis' && s.toggleBtnActive]}
            onPress={() => setActiveTab('avis')}
          >
            <Text style={[s.toggleText, activeTab === 'avis' && s.toggleTextActive]}>
              Avis (0)
            </Text>
          </TouchableOpacity>
        </View>

        {/* ── Contenu tab ── */}
        {activeTab === 'avis' ? (
          <View style={s.avisCard}>
            <View style={s.avisHeader}>
              <Ionicons name="star-outline" size={22} color="#333" />
              <Text style={s.avisTitle}>Avis reçus</Text>
            </View>
            <View style={s.avisEmpty}>
              <Ionicons name="star-outline" size={56} color={GREEN} style={{ marginBottom: 16 }} />
              <Text style={s.avisEmptyTitle}>Construisez votre réputation</Text>
              <Text style={s.avisEmptySub}>
                Recevez vos premiers clients et collectez leurs avis avec l'abonnement Pro
              </Text>
              <TouchableOpacity style={s.proBtn}>
                <Text style={s.proBtnText}>Activer l'abonnement Pro</Text>
              </TouchableOpacity>
            </View>
          </View>
        ) : (
          <View style={s.avisCard}>
            <View style={s.avisHeader}>
              <Ionicons name="people-outline" size={22} color="#333" />
              <Text style={s.avisTitle}>Mes clients</Text>
            </View>
            <Text style={s.avisEmptySub}>Aucun client pour le moment.</Text>
          </View>
        )}

        <View style={{ height: 20 }} />
      </ScrollView>

      <BottomNav active="clients" />
    </SafeAreaView>
  );
}

// ─── Styles ───────────────────────────────────────────────────────────────────
const h = StyleSheet.create({
  header:   { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', backgroundColor: WHITE, paddingHorizontal: 16, paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: '#eee' },
  left:     { flexDirection: 'row', alignItems: 'center', gap: 10 },
  avatar:   { width: 40, height: 40, borderRadius: 20, backgroundColor: GREEN_LIGHT, alignItems: 'center', justifyContent: 'center' },
  initials: { fontSize: 15, fontWeight: '700', color: GREEN },
  title:    { fontSize: 16, fontWeight: '700', color: '#333' },
  right:    { flexDirection: 'row', alignItems: 'center' },
  btn:      { padding: 8 },
});

const nav = StyleSheet.create({
  bar:         { flexDirection: 'row', backgroundColor: WHITE, borderTopWidth: 1, borderTopColor: '#eee', paddingBottom: 10, paddingTop: 6, height: 64 },
  item:        { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 2, paddingHorizontal: 4 },
  itemActive:  { },
  label:       { fontSize: 10, color: '#888', fontWeight: '500' },
  labelActive: { color: GREEN, fontWeight: '700' },
});

const p = StyleSheet.create({
  wrap:  { marginVertical: 8 },
  track: { height: 6, backgroundColor: '#E0E0E0', borderRadius: 4, overflow: 'hidden' },
  fill:  { height: 6, backgroundColor: RED_TEXT, borderRadius: 4 },
});

const s = StyleSheet.create({
  safe:   { flex: 1, backgroundColor: GREY_BG },
  scroll: { flex: 1, paddingHorizontal: 14, paddingTop: 14 },

  // Hello card
  helloCard:    { backgroundColor: WHITE, borderRadius: 16, padding: 16, marginBottom: 14, shadowColor: '#000', shadowOpacity: 0.04, shadowRadius: 6, shadowOffset: { width: 0, height: 2 }, elevation: 2 },
  helloRow:     { flexDirection: 'row', alignItems: 'center', gap: 10 },
  helloAvatar:  { width: 46, height: 46, borderRadius: 23, backgroundColor: '#f0f0f0', alignItems: 'center', justifyContent: 'center' },
  helloInfo:    { flex: 1 },
  helloName:    { fontSize: 16, fontWeight: '700', color: '#222' },
  helloSub:     { fontSize: 13, color: '#888', marginTop: 2 },
  helloActions: { flexDirection: 'row', gap: 6 },
  actionBtn:    { width: 34, height: 34, borderRadius: 17, borderWidth: 1, borderColor: '#E0E0E0', alignItems: 'center', justifyContent: 'center' },

  // Alerte profil
  alertCard:    { backgroundColor: RED_BG, borderRadius: 16, padding: 16, marginBottom: 14, borderWidth: 1, borderColor: RED_BORDER },
  alertTop:     { flexDirection: 'row', alignItems: 'flex-start', marginBottom: 12, gap: 10 },
  alertIconWrap:{ width: 44, height: 44, borderRadius: 22, backgroundColor: RED_ICON, alignItems: 'center', justifyContent: 'center' },
  alertText:    { flex: 1 },
  alertTitle:   { fontSize: 15, fontWeight: '800', color: '#222', marginBottom: 4, lineHeight: 21 },
  alertSub:     { fontSize: 13, color: '#888', lineHeight: 18 },

  // Progression
  progressRow:  { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 },
  progressLabel:{ fontSize: 12, color: '#888' },
  progressPct:  { fontSize: 12, fontWeight: '700', color: RED_TEXT },

  // Tags
  tagsWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 12 },
  tag:      { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20, borderWidth: 1, borderColor: RED_TEXT, backgroundColor: 'transparent' },
  tagText:  { fontSize: 12, color: RED_TEXT, fontWeight: '500' },

  // Toggle
  toggle:         { flexDirection: 'row', backgroundColor: '#EBEBEB', borderRadius: 30, padding: 4, marginBottom: 14 },
  toggleBtn:      { flex: 1, paddingVertical: 10, borderRadius: 26, alignItems: 'center' },
  toggleBtnActive:{ backgroundColor: GREEN },
  toggleText:     { fontSize: 14, fontWeight: '600', color: '#888' },
  toggleTextActive:{ color: WHITE },

  // Avis card
  avisCard:      { backgroundColor: WHITE, borderRadius: 16, padding: 20, shadowColor: '#000', shadowOpacity: 0.04, shadowRadius: 6, shadowOffset: { width: 0, height: 2 }, elevation: 2 },
  avisHeader:    { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 20 },
  avisTitle:     { fontSize: 18, fontWeight: '700', color: '#222' },
  avisEmpty:     { alignItems: 'center', paddingVertical: 20 },
  avisEmptyTitle:{ fontSize: 18, fontWeight: '800', color: '#222', marginBottom: 8, textAlign: 'center' },
  avisEmptySub:  { fontSize: 13, color: '#888', textAlign: 'center', lineHeight: 20, marginBottom: 20 },

  // Bouton Pro
  proBtn:     { backgroundColor: GREEN, borderRadius: 30, paddingVertical: 13, paddingHorizontal: 28 },
  proBtnText: { color: WHITE, fontSize: 15, fontWeight: '700' },
});
