// app/profil.tsx
// Page "Modifier le profil" — reproduit exactement les screenshots

import { Feather, Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import {
    Alert,
    KeyboardAvoidingView,
    Platform,
    SafeAreaView,
    ScrollView,
    StatusBar,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';
import { getProfile, signOut } from '../auth/authService';
import { supabase } from '../lib/supabase';

const GREEN       = '#2D7A4F';
const GREEN_LIGHT = '#E8F5EE';
const WHITE       = '#FFFFFF';
const RED         = '#E53935';
const GOLD        = '#C9965A';
const GREY_BG     = '#F5F5F5';
const BORDER      = '#E8E8E8';

// ── Champ de saisie ───────────────────────────────────────────────────────────
function Field({
  label,
  value,
  onChangeText,
  placeholder = '',
  required = false,
  multiline = false,
  maxLength,
  keyboardType = 'default',
  editable = true,
  hint,
  charCount,
  withClear = false,
  withLocation = false,
  isDark = false,
}: {
  label?: string;
  value: string;
  onChangeText: (t: string) => void;
  placeholder?: string;
  required?: boolean;
  multiline?: boolean;
  maxLength?: number;
  keyboardType?: any;
  editable?: boolean;
  hint?: string;
  charCount?: string;
  withClear?: boolean;
  withLocation?: boolean;
  isDark?: boolean;
}) {
  const inputBg  = isDark ? '#2a2a2a' : WHITE;
  const textCol  = isDark ? '#fff'    : '#111';
  const borderC  = isDark ? '#333'    : BORDER;

  return (
    <View style={f.wrap}>
      {label ? (
        <View style={f.labelRow}>
          <Text style={[f.label, { color: isDark ? '#ddd' : '#111' }]}>{label}</Text>
          {required && <Text style={f.star}> *</Text>}
          {charCount  && <Text style={f.charCount}> ({charCount})</Text>}
        </View>
      ) : null}

      <View style={[f.inputWrap, { backgroundColor: inputBg, borderColor: borderC }, multiline && f.inputWrapMulti]}>
        <TextInput
          style={[f.input, { color: textCol }, multiline && f.inputMulti]}
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor="#bbb"
          multiline={multiline}
          maxLength={maxLength}
          keyboardType={keyboardType}
          editable={editable}
          textAlignVertical={multiline ? 'top' : 'center'}
        />
        {withClear && value.length > 0 && (
          <TouchableOpacity onPress={() => onChangeText('')} style={f.iconBtn}>
            <Ionicons name="close" size={16} color="#aaa" />
          </TouchableOpacity>
        )}
        {withLocation && (
          <TouchableOpacity style={f.iconBtn}>
            <Ionicons name="location-outline" size={18} color="#aaa" />
          </TouchableOpacity>
        )}
      </View>

      {hint && <Text style={f.hint}>{hint}</Text>}
    </View>
  );
}

// ── Écran principal ───────────────────────────────────────────────────────────
export default function ProfilScreen() {
  const [isDark] = useState(false);

  // Données profil
  const [prenom,      setPrenom]      = useState('');
  const [nom,         setNom]         = useState('');
  const [email,       setEmail]       = useState('');
  const [telephone,   setTelephone]   = useState('');
  const [ville,       setVille]       = useState('');
  const [codePostal,  setCodePostal]  = useState('');
  const [adresse,     setAdresse]     = useState('');
  const [nomAffiche,  setNomAffiche]  = useState('');
  const [experience,  setExperience]  = useState('');
  const [description, setDescription] = useState('');

  const bg     = isDark ? '#121212' : GREY_BG;
  const cardBg = isDark ? '#1E1E1E' : WHITE;

  // Charger le profil depuis Supabase
  useEffect(() => {
    const load = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (session?.user) {
        const res = await getProfile(session.user.id);
        if (res?.profile) {
          const p = res.profile;
          setPrenom(p.first_name   ?? '');
          setNom(p.last_name       ?? '');
          setEmail(p.email         ?? session.user.email ?? '');
          setTelephone(p.phone     ?? '');
          setVille(p.city          ?? '');
          setCodePostal(p.zip_code ?? '');
          setAdresse(p.address     ?? '');
          setNomAffiche(p.display_name  ?? '');
          setExperience(p.experience    ?? '');
          setDescription(p.description  ?? '');
        }
      }
    };
    load();
  }, []);

  // Enregistrer
  const handleSave = async () => {
    const { data: { session } } = await supabase.auth.getSession();
    if (!session?.user) return;

    const { error } = await supabase
      .from('profiles')
      .update({
        first_name:   prenom,
        last_name:    nom,
        phone:        telephone,
        city:         ville,
        zip_code:     codePostal,
        address:      adresse,
        display_name: nomAffiche,
        experience,
        description,
      })
      .eq('id', session.user.id);

    if (error) {
      Alert.alert('Erreur', 'Impossible de sauvegarder le profil.');
    } else {
      Alert.alert('Succès', 'Profil mis à jour !');
      router.back();
    }
  };

  // Supprimer le compte
  const handleDelete = () => {
    Alert.alert(
      'Supprimer mon compte',
      'Cette action est irréversible. Votre compte sera définitivement supprimé.',
      [
        { text: 'Annuler', style: 'cancel' },
        {
          text: 'Supprimer',
          style: 'destructive',
          onPress: async () => {
            await signOut();
            router.replace('/login' as any);
          },
        },
      ]
    );
  };

  return (
    <SafeAreaView style={[s.safe, { backgroundColor: bg }]}>
      <StatusBar barStyle={isDark ? 'light-content' : 'dark-content'} />

      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          style={{ flex: 1 }}
          contentContainerStyle={[s.scroll, { backgroundColor: bg }]}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {/* ── Handle bar (bottom sheet style) */}
          <View style={s.handleWrap}>
            <View style={s.handle} />
          </View>

          {/* ── Titre */}
          <Text style={[s.title, { color: isDark ? '#fff' : '#111' }]}>Modifier le profil</Text>

          {/* ── Photo */}
          <View style={s.photoRow}>
            <View style={s.avatarPlaceholder}>
              <Ionicons name="person" size={36} color={GOLD} />
            </View>
            <TouchableOpacity style={s.photoBtn}>
              <Feather name="upload" size={16} color="#555" style={{ marginRight: 8 }} />
              <Text style={s.photoBtnText}>Changer la photo</Text>
            </TouchableOpacity>
          </View>

          {/* ── Prénom + Nom */}
          <View style={s.row2}>
            <View style={{ flex: 1 }}>
              <Field label="Prénom" required value={prenom} onChangeText={setPrenom} isDark={isDark} />
            </View>
            <View style={{ width: 12 }} />
            <View style={{ flex: 1 }}>
              <Field label="Nom" required value={nom} onChangeText={setNom} isDark={isDark} />
            </View>
          </View>

          {/* ── Email (lecture seule) */}
          <Field
            label="Email"
            required
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            editable={false}
            isDark={isDark}
          />

          {/* ── Téléphone */}
          <Field
            label="Téléphone"
            required
            value={telephone}
            onChangeText={setTelephone}
            keyboardType="phone-pad"
            isDark={isDark}
          />

          {/* ── Ville + Code postal */}
          <View style={s.row2}>
            <View style={{ flex: 1 }}>
              <Field
                label="Ville"
                required
                value={ville}
                onChangeText={setVille}
                withClear
                withLocation
                isDark={isDark}
              />
            </View>
            <View style={{ width: 12 }} />
            <View style={{ flex: 1 }}>
              <Field
                label="Code postal"
                required
                value={codePostal}
                onChangeText={setCodePostal}
                keyboardType="numeric"
                isDark={isDark}
              />
            </View>
          </View>

          {/* ── Adresse */}
          <Field
            label="Adresse"
            value={adresse}
            onChangeText={setAdresse}
            withClear
            withLocation
            hint="Optionnel – Utile si vous recevez des clients à votre domicile/salon"
            isDark={isDark}
          />

          {/* ── Nom affiché */}
          <Field
            label="Nom affiché"
            required
            value={nomAffiche}
            onChangeText={setNomAffiche}
            isDark={isDark}
          />

          {/* ── Expérience */}
          <Field
            label="Expérience professionnelle"
            value={experience}
            onChangeText={setExperience}
            multiline
            maxLength={150}
            charCount={`${experience.length}/150 caractères`}
            isDark={isDark}
          />

          {/* ── Description */}
          <Field
            label="Description"
            value={description}
            onChangeText={setDescription}
            multiline
            maxLength={200}
            charCount={`${description.length}/200 caractères`}
            isDark={isDark}
          />

          {/* ── Avertissement description */}
          <View style={s.warnBox}>
            <Ionicons name="warning-outline" size={16} color="#B8860B" style={{ marginRight: 8 }} />
            <Text style={s.warnText}>
              Interdit : réseaux sociaux, téléphone, email, liens externes
            </Text>
          </View>

          {/* ── Boutons Enregistrer / Annuler */}
          <View style={s.btnRow}>
            <TouchableOpacity style={s.btnSave} onPress={handleSave}>
              <Text style={s.btnSaveText}>Enregistrer</Text>
            </TouchableOpacity>
            <TouchableOpacity style={s.btnCancel} onPress={() => router.back()}>
              <Text style={s.btnCancelText}>Annuler</Text>
            </TouchableOpacity>
          </View>

          {/* ── Supprimer compte */}
          <TouchableOpacity style={s.btnDelete} onPress={handleDelete}>
            <MaterialCommunityIcons name="delete-outline" size={20} color={WHITE} style={{ marginRight: 10 }} />
            <Text style={s.btnDeleteText}>Supprimer mon compte</Text>
          </TouchableOpacity>

          <View style={{ height: 40 }} />
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

// ── Styles Field ──────────────────────────────────────────────────────────────
const f = StyleSheet.create({
  wrap:           { marginBottom: 18 },
  labelRow:       { flexDirection: 'row', alignItems: 'center', marginBottom: 8 },
  label:          { fontSize: 15, fontWeight: '600' },
  star:           { fontSize: 15, color: RED, fontWeight: '700' },
  charCount:      { fontSize: 13, color: '#aaa' },
  inputWrap:      { flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderRadius: 30, paddingHorizontal: 16, paddingVertical: 12, minHeight: 50 },
  inputWrapMulti: { borderRadius: 16, paddingVertical: 14, minHeight: 90, alignItems: 'flex-start' },
  input:          { flex: 1, fontSize: 15, padding: 0 },
  inputMulti:     { minHeight: 70 },
  iconBtn:        { padding: 4, marginLeft: 6 },
  hint:           { fontSize: 12, color: '#aaa', marginTop: 6, lineHeight: 17 },
});

// ── Styles écran ──────────────────────────────────────────────────────────────
const s = StyleSheet.create({
  safe:       { flex: 1 },
  scroll:     { paddingHorizontal: 20, paddingBottom: 20 },

  handleWrap: { alignItems: 'center', paddingTop: 12, marginBottom: 8 },
  handle:     { width: 40, height: 4, borderRadius: 2, backgroundColor: '#ddd' },

  title:      { fontSize: 22, fontWeight: '700', textAlign: 'center', marginBottom: 24 },

  // Photo
  photoRow:        { flexDirection: 'row', alignItems: 'center', marginBottom: 28, gap: 16 },
  avatarPlaceholder: { width: 60, height: 60, borderRadius: 30, backgroundColor: '#FDEBD0', alignItems: 'center', justifyContent: 'center' },
  photoBtn:        { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: '#ddd', borderRadius: 30, paddingVertical: 13, backgroundColor: WHITE },
  photoBtnText:    { fontSize: 15, color: '#333', fontWeight: '500' },

  // 2 colonnes
  row2: { flexDirection: 'row', marginBottom: 0 },

  // Avertissement
  warnBox:  { flexDirection: 'row', alignItems: 'center', backgroundColor: '#FFF8E1', borderWidth: 1, borderColor: '#FFD54F', borderRadius: 12, padding: 14, marginBottom: 24 },
  warnText: { flex: 1, fontSize: 13, color: '#7B6200', lineHeight: 18 },

  // Boutons
  btnRow:        { flexDirection: 'row', gap: 12, marginBottom: 16 },
  btnSave:       { flex: 1, backgroundColor: GOLD, borderRadius: 30, paddingVertical: 15, alignItems: 'center' },
  btnSaveText:   { color: WHITE, fontSize: 16, fontWeight: '600' },
  btnCancel:     { flex: 1, borderWidth: 1, borderColor: '#ddd', borderRadius: 30, paddingVertical: 15, alignItems: 'center', backgroundColor: WHITE },
  btnCancelText: { color: '#333', fontSize: 16, fontWeight: '500' },

  btnDelete:     { backgroundColor: RED, borderRadius: 30, paddingVertical: 16, flexDirection: 'row', alignItems: 'center', justifyContent: 'center' },
  btnDeleteText: { color: WHITE, fontSize: 16, fontWeight: '600' },
});
