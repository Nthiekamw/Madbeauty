// app/provider-home.jsx
// Dashboard accueil prestataire — design fidèle aux 3 screenshots
// Couleur verte à la place du marron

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

const GREEN       = '#2D7A4F';
const GREEN_LIGHT = '#E8F5EE';
const RED_BG      = '#FDECEA';
const RED_BORDER  = '#F5C2BB';
const RED_TEXT    = '#C0392B';
const RED_ICON    = '#E53935';
const WHITE       = '#FFFFFF';
const GREY_BG     = '#F5F5F5';
const GREY_ICON   = '#F0F0F0';

const STEPS = [
  '• Services',
  '• Réalisations',
  '• Disponibilités',
  '• Photo de profil',
  '+ Conditions de service',
  '+ Confort client',
  '• Abonnement Pro',
  '+ Paiements en ligne',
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
    { key: 'accueil', label: 'Accueil',      icon: 'home-outline',       lib: 'ion',     route: '/provider-home' },
    { key: 'rdv',     label: 'Rendez-vous',  icon: 'calendar',           lib: 'feather', route: '/rendez-vous' },
    { key: 'chat',    label: 'Chat',         icon: 'chatbubble-outline',  lib: 'ion',     route: '/chat' },
    { key: 'clients', label: 'Clients',      icon: 'people-outline',     lib: 'ion',     route: '/clients' },
  ];
  return (
    <View style={nav.bar}>
      {items.map((item) => {
        const isActive = active === item.key;
        const color = isActive ? GREEN : '#888';
        return (
          <TouchableOpacity
            key={item.key}
            style={[nav.item, isActive && nav.itemActive]}
            onPress={() => router.replace(item.route)}
          >
            <View style={isActive ? nav.iconBg : null}>
              {item.lib === 'ion'
                ? <Ionicons name={item.icon} size={24} color={color} />
                : <Feather   name={item.icon} size={22} color={color} />}
            </View>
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
    <View style={pb.track}>
      <View style={[pb.fill, { width: `${percent}%` }]} />
    </View>
  );
}

// ── Stat card ─────────────────────────────────────────────────────────────────
function StatCard({ icon, label, value, iconName, lib = 'ion' }) {
  return (
    <View style={s.statCard}>
      <View style={s.statIcon}>
        {lib === 'ion'
          ? <Ionicons name={iconName} size={22} color={GREEN} />
          : <Feather   name={iconName} size={20} color={GREEN} />}
      </View>
      <View>
        <Text style={s.statLabel}>{label}</Text>
        <Text style={s.statValue}>{value}</Text>
      </View>
    </View>
  );
}

// ── Section card ──────────────────────────────────────────────────────────────
function SectionCard({ iconName, iconLib = 'ion', title, emptyText, btnLabel, onPress }) {
  return (
    <View style={s.sectionCard}>
      <View style={s.sectionHeader}>
        {iconLib === 'ion'
          ? <Ionicons name={iconName} size={20} color="#333" />
          : <Feather   name={iconName} size={19} color="#333" />}
        <Text style={s.sectionTitle}>{title}</Text>
      </View>
      <Text style={s.sectionEmpty}>{emptyText}</Text>
      <TouchableOpacity style={s.sectionBtn} onPress={onPress}>
        <Text style={s.sectionBtnText}>{btnLabel}</Text>
      </TouchableOpacity>
    </View>
  );
}

// ── Écran principal ───────────────────────────────────────────────────────────
export default function ProviderHome() {
  const [profile,  setProfile]  = useState(null);
  const [progress] = useState(0);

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

  const prenom      = profile?.first_name ?? '';
  const specialite  = profile?.provider_type === 'makeup'
    ? 'maquilleur(se)'
    : profile?.provider_type === 'manicure'
    ? 'manucure / pédicure'
    : 'prestataire';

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
              <Text style={s.helloSub}>Espace {specialite}</Text>
            </View>
            <View style={s.helloActions}>
              <TouchableOpacity style={s.actionBtn}><Feather name="refresh-cw"  size={15} color="#888" /></TouchableOpacity>
              <TouchableOpacity style={s.actionBtn}><Feather name="credit-card" size={15} color="#888" /></TouchableOpacity>
              <TouchableOpacity style={s.actionBtn}><Feather name="share-2"     size={15} color="#888" /></TouchableOpacity>
              <TouchableOpacity style={s.actionBtn} onPress={() => router.push('/profil')}>
                <Feather name="settings" size={15} color="#888" />
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* ── Carte alerte complétion profil ── */}
        <TouchableOpacity style={s.alertCard} activeOpacity={0.85} onPress={() => router.push('/profil')}>
          <View style={s.alertTop}>
            <View style={s.alertIconCircle}>
              <Ionicons name="alert-circle" size={26} color={WHITE} />
            </View>
            <View style={s.alertTexts}>
              <Text style={s.alertTitle}>Complétez votre profil pour{'\n'}recevoir des clients</Text>
              <Text style={s.alertSub}>
                Complétez votre profil pour commencer à recevoir des réservations.
              </Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color={RED_TEXT} />
          </View>

          <View style={s.progressRow}>
            <Text style={s.progressLabel}>Progression</Text>
            <Text style={s.progressPct}>{progress}%</Text>
          </View>
          <ProgressBar percent={progress} />

          <View style={s.tagsWrap}>
            {STEPS.map((step) => (
              <View key={step} style={s.tag}>
                <Text style={s.tagText}>{step}</Text>
              </View>
            ))}
          </View>
        </TouchableOpacity>

        {/* ── Stats 2x2 ── */}
        <View style={s.statsGrid}>
          <StatCard iconName="calendar-outline" lib="ion"     label="RDV aujourd'hui"  value="0" />
          <StatCard iconName="people-outline"   lib="ion"     label="Clients ce mois"  value="0" />
          <StatCard iconName="euro"             lib="feather" label="Revenus mois"     value="0€" />
          <StatCard iconName="trending-up"      lib="feather" label="Revenus totaux"   value="0€" />
        </View>

        {/* ── Services proposés ── */}
        <SectionCard
          iconName="scissors" iconLib="feather"
          title="Services proposés"
          emptyText="Aucun service configuré"
          btnLabel="Créer mes services"
          onPress={() => router.push('/services')}
        />

        {/* ── Disponibilités ── */}
        <SectionCard
          iconName="time-outline" iconLib="ion"
          title="Disponibilités"
          emptyText="Aucune disponibilité"
          btnLabel="Remplir mes disponibilités"
          onPress={() => router.push('/disponibilites')}
        />

        {/* ── Réalisations ── */}
        <SectionCard
          iconName="camera-outline" iconLib="ion"
          title="Réalisations (0/10)"
          emptyText="Aucune photo ajoutée"
          btnLabel="Ajouter des photos"
          onPress={() => router.push('/realisations')}
        />

        {/* ── Conditions ── */}
        <SectionCard
          iconName="shield-outline" iconLib="ion"
          title="Conditions"
          emptyText="Aucune condition définie"
          btnLabel="Définir mes conditions"
          onPress={() => router.push('/conditions')}
        />

        {/* ── Confort client ── */}
        <SectionCard
          iconName="star-outline" iconLib="ion"
          title="Confort client"
          emptyText="Aucun service de confort"
          btnLabel="Ajouter des commodités"
          onPress={() => router.push('/confort')}
        />

        <View style={{ height: 24 }} />
      </ScrollView>

      <BottomNav active="accueil" />
    </SafeAreaView>
  );
}

// ─── Styles ───────────────────────────────────────────────────────────────────
const h = StyleSheet.create({
  header:   { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', backgroundColor: WHITE, paddingHorizontal: 16, paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: '#eee' },
  left:     { flexDirection: 'row', alignItems: 'center', gap: 10 },
  avatar:   { width: 40, height: 40, borderRadius: 20, backgroundColor: GREEN_LIGHT, alignItems: 'center', justifyContent: 'center' },
  initials: { fontSize: 14, fontWeight: '700', color: GREEN },
  title:    { fontSize: 16, fontWeight: '700', color: '#333' },
  right:    { flexDirection: 'row', alignItems: 'center' },
  btn:      { padding: 8 },
});

const nav = StyleSheet.create({
  bar:         { flexDirection: 'row', backgroundColor: WHITE, borderTopWidth: 1, borderTopColor: '#eee', paddingBottom: 10, paddingTop: 8, height: 66 },
  item:        { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 3 },
  itemActive:  {},
  iconBg:      { backgroundColor: GREEN_LIGHT, borderRadius: 14, padding: 4 },
  label:       { fontSize: 10, color: '#888', fontWeight: '500' },
  labelActive: { color: GREEN, fontWeight: '700' },
});

const pb = StyleSheet.create({
  track: { height: 6, backgroundColor: '#E8E8E8', borderRadius: 4, overflow: 'hidden', marginVertical: 6 },
  fill:  { height: 6, backgroundColor: RED_TEXT, borderRadius: 4 },
});

const s = StyleSheet.create({
  safe:   { flex: 1, backgroundColor: GREY_BG },
  scroll: { flex: 1, paddingHorizontal: 14, paddingTop: 14 },

  // Hello
  helloCard:    { backgroundColor: WHITE, borderRadius: 18, padding: 16, marginBottom: 14, shadowColor: '#000', shadowOpacity: 0.04, shadowRadius: 6, shadowOffset: { width: 0, height: 2 }, elevation: 2 },
  helloRow:     { flexDirection: 'row', alignItems: 'center', gap: 10 },
  helloAvatar:  { width: 46, height: 46, borderRadius: 23, backgroundColor: '#f0f0f0', alignItems: 'center', justifyContent: 'center' },
  helloInfo:    { flex: 1 },
  helloName:    { fontSize: 16, fontWeight: '700', color: '#222' },
  helloSub:     { fontSize: 13, color: '#888', marginTop: 2 },
  helloActions: { flexDirection: 'row', gap: 6 },
  actionBtn:    { width: 34, height: 34, borderRadius: 17, borderWidth: 1, borderColor: '#E0E0E0', alignItems: 'center', justifyContent: 'center' },

  // Alerte
  alertCard:      { backgroundColor: RED_BG, borderRadius: 18, padding: 16, marginBottom: 14, borderWidth: 1, borderColor: RED_BORDER },
  alertTop:       { flexDirection: 'row', alignItems: 'flex-start', gap: 10, marginBottom: 12 },
  alertIconCircle:{ width: 44, height: 44, borderRadius: 22, backgroundColor: RED_ICON, alignItems: 'center', justifyContent: 'center' },
  alertTexts:     { flex: 1 },
  alertTitle:     { fontSize: 15, fontWeight: '800', color: '#222', lineHeight: 21, marginBottom: 4 },
  alertSub:       { fontSize: 13, color: '#999', lineHeight: 19 },
  progressRow:    { flexDirection: 'row', justifyContent: 'space-between', marginTop: 4 },
  progressLabel:  { fontSize: 12, color: '#999' },
  progressPct:    { fontSize: 12, fontWeight: '700', color: RED_TEXT },
  tagsWrap:       { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 12 },
  tag:            { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20, borderWidth: 1.2, borderColor: RED_TEXT },
  tagText:        { fontSize: 12, color: RED_TEXT, fontWeight: '500' },

  // Stats
  statsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12, marginBottom: 14 },
  statCard:  { width: '47%', backgroundColor: WHITE, borderRadius: 16, padding: 14, flexDirection: 'row', alignItems: 'center', gap: 12, shadowColor: '#000', shadowOpacity: 0.04, shadowRadius: 5, shadowOffset: { width: 0, height: 2 }, elevation: 2 },
  statIcon:  { width: 42, height: 42, borderRadius: 21, backgroundColor: GREEN_LIGHT, alignItems: 'center', justifyContent: 'center' },
  statLabel: { fontSize: 12, color: '#888', marginBottom: 3 },
  statValue: { fontSize: 20, fontWeight: '800', color: GREEN },

  // Sections
  sectionCard:   { backgroundColor: WHITE, borderRadius: 18, padding: 18, marginBottom: 12, shadowColor: '#000', shadowOpacity: 0.04, shadowRadius: 5, shadowOffset: { width: 0, height: 2 }, elevation: 2 },
  sectionHeader: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 14 },
  sectionTitle:  { fontSize: 16, fontWeight: '700', color: '#222' },
  sectionEmpty:  { textAlign: 'center', color: '#aaa', fontSize: 14, marginBottom: 14 },
  sectionBtn:    { backgroundColor: GREEN, borderRadius: 30, paddingVertical: 12, alignItems: 'center' },
  sectionBtnText:{ color: WHITE, fontSize: 14, fontWeight: '600' },
});
