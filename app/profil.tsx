

import { Feather, Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import {
    ActivityIndicator,
    Alert,
    Image,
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
import { signOut } from '../auth/authService';
import { supabase } from '../lib/supabase';

const GREEN       = '#2D7A4F';
const GREEN_LIGHT = '#E8F5EE';
const WHITE       = '#FFFFFF';
const RED         = '#E53935';
const GREY_BG     = '#F5F5F5';
const BORDER      = '#E8E8E8';

// ── Champ de saisie ───────────────────────────────────────────────────────────
function Field({
  label, value, onChangeText, placeholder = '', required = false,
  multiline = false, maxLength, keyboardType = 'default', editable = true,
  hint, charCount, withClear = false, withLocation = false, isDark = false,
}: {
  label?: string; value: string; onChangeText: (t: string) => void;
  placeholder?: string; required?: boolean; multiline?: boolean;
  maxLength?: number; keyboardType?: any; editable?: boolean;
  hint?: string; charCount?: string; withClear?: boolean;
  withLocation?: boolean; isDark?: boolean;
}) {
  const inputBg = isDark ? '#2a2a2a' : WHITE;
  const textCol = isDark ? '#fff'    : '#111';
  const borderC = isDark ? '#333'    : BORDER;

  return (
    <View style={f.wrap}>
      {label ? (
        <View style={f.labelRow}>
          <Text style={[f.label, { color: isDark ? '#ddd' : '#111' }]}>{label}</Text>
          {required  && <Text style={f.star}> *</Text>}
          {charCount && <Text style={f.charCount}> ({charCount})</Text>}
        </View>
      ) : null}
      <View style={[
        f.inputWrap,
        { backgroundColor: inputBg, borderColor: borderC },
        multiline && f.inputWrapMulti,
        !editable && f.inputDisabled,
      ]}>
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
  const [isDark]      = useState(false);
  const [loading,     setLoading]     = useState(true);
  const [saving,      setSaving]      = useState(false);
  const [userId,      setUserId]      = useState<string | null>(null);

  const [photoUri,    setPhotoUri]    = useState<string | null>(null);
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

  const bg = isDark ? '#121212' : GREY_BG;

  // ── Charger le profil depuis la table profiles ────────────────────────────
  const loadProfile = async (uid: string, userEmail: string) => {
    try {
      setEmail(userEmail);

      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', uid)
        .single();

      if (error) {
        console.warn('[Profil] Erreur lecture:', error.message, '| code:', error.code);
        // Ligne inexistante → on la crée
        if (error.code === 'PGRST116') {
          await supabase.from('profiles').insert({ id: uid, email: userEmail });
        }
        setLoading(false);
        return;
      }

      console.log('[Profil] data:', JSON.stringify(data));

      // Noms de colonnes courants — s'adapte à ta structure
      setPrenom(      data.first_name    ?? data.prenom      ?? '');
      setNom(         data.last_name     ?? data.nom         ?? '');
      setEmail(       data.email         ?? userEmail);
      setTelephone(   data.phone         ?? data.telephone   ?? '');
      setVille(       data.city          ?? data.ville       ?? '');
      setCodePostal(  data.zip_code      ?? data.code_postal ?? '');
      setAdresse(     data.address       ?? data.adresse     ?? '');
      setNomAffiche(  data.display_name  ?? data.username    ?? '');
      setExperience(  data.experience    ?? '');
      setDescription( data.description   ?? data.bio         ?? '');
      setPhotoUri(    data.avatar_url    ?? data.photo_url   ?? null);
    } catch (e) {
      console.warn('[Profil] Exception loadProfile:', e);
    } finally {
      setLoading(false);
    }
  };

  // ── Auth : utilise onAuthStateChange pour éviter le lock getSession ───────
  useEffect(() => {
    // Timeout de sécurité : si rien ne répond en 8s, on débloque quand même
    const timeout = setTimeout(() => {
      if (loading) {
        console.warn('[Profil] Timeout auth — aucune session reçue');
        setLoading(false);
      }
    }, 8000);

    // 1. Écoute l'état auth sans bloquer sur un lock
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (event, session) => {
        clearTimeout(timeout);
        if (session?.user) {
          setUserId(session.user.id);
          await loadProfile(session.user.id, session.user.email ?? '');
        } else {
          // Pas connecté
          setLoading(false);
        }
      }
    );

    // 2. Tenter aussi getUser() qui ne passe pas par le lock
    supabase.auth.getUser().then(({ data: { user } }) => {
      if (user && loading) {
        clearTimeout(timeout);
        setUserId(user.id);
        loadProfile(user.id, user.email ?? '');
      }
    }).catch(() => {/* ignore */});

    return () => {
      clearTimeout(timeout);
      subscription.unsubscribe();
    };
  }, []);

  // ── Choisir photo ─────────────────────────────────────────────────────────
  const handlePickPhoto = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Permission refusée', "Autorisez l'accès à la galerie dans les réglages.");
      return;
    }
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
    });
    if (result.canceled || !result.assets?.length) return;
    const uri = result.assets[0].uri;
    setPhotoUri(uri);
    await uploadPhoto(uri);
  };

  // ── Upload photo ──────────────────────────────────────────────────────────
  const uploadPhoto = async (uri: string) => {
    if (!userId) return;
    try {
      const ext    = uri.split('.').pop()?.toLowerCase() ?? 'jpg';
      const path   = `${userId}/avatar.${ext}`;
      const resp   = await fetch(uri);
      const blob   = await resp.blob();
      const buffer = await blob.arrayBuffer();
      const { error } = await supabase.storage
        .from('avatars')
        .upload(path, buffer, { contentType: `image/${ext}`, upsert: true });
      if (error) { console.warn('Upload:', error.message); return; }
      const { data: urlData } = supabase.storage.from('avatars').getPublicUrl(path);
      if (urlData?.publicUrl) {
        await supabase.from('profiles').update({ avatar_url: urlData.publicUrl }).eq('id', userId);
      }
    } catch (e) { console.warn('uploadPhoto:', e); }
  };

  // ── Enregistrer ───────────────────────────────────────────────────────────
  const handleSave = async () => {
    if (!prenom.trim() || !nom.trim()) {
      Alert.alert('Champs requis', 'Le prénom et le nom sont obligatoires.');
      return;
    }
    if (!userId) { Alert.alert('Erreur', 'Utilisateur non identifié.'); return; }

    setSaving(true);
    const { error } = await supabase
      .from('profiles')
      .update({
        first_name: prenom,   last_name: nom,
        phone: telephone,     city: ville,
        zip_code: codePostal, address: adresse,
        display_name: nomAffiche,
        experience,           description,
      })
      .eq('id', userId);
    setSaving(false);

    if (error) {
      Alert.alert('Erreur', `Impossible de sauvegarder : ${error.message}`);
    } else {
      Alert.alert('Succès', 'Profil mis à jour !');
      router.back();
    }
  };

  // ── Supprimer compte ──────────────────────────────────────────────────────
  const handleDelete = () => {
    Alert.alert(
      'Supprimer mon compte',
      'Cette action est irréversible.',
      [
        { text: 'Annuler', style: 'cancel' },
        {
          text: 'Supprimer', style: 'destructive',
          onPress: async () => { await signOut(); router.replace('/login' as any); },
        },
      ]
    );
  };

  // ── Loading ───────────────────────────────────────────────────────────────
  if (loading) {
    return (
      <SafeAreaView style={[s.safe, { backgroundColor: bg, alignItems: 'center', justifyContent: 'center' }]}>
        <ActivityIndicator size="large" color={GREEN} />
        <Text style={{ marginTop: 12, color: '#888', fontSize: 14 }}>Chargement...</Text>
      </SafeAreaView>
    );
  }

  // ── Rendu ─────────────────────────────────────────────────────────────────
  return (
    <SafeAreaView style={[s.safe, { backgroundColor: bg }]}>
      <StatusBar barStyle="dark-content" />
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView
          style={{ flex: 1 }}
          contentContainerStyle={[s.scroll, { backgroundColor: bg }]}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {/* Handle */}
          <View style={s.handleWrap}><View style={s.handle} /></View>

          {/* Titre */}
          <Text style={[s.title, { color: '#111' }]}>Modifier le profil</Text>

          {/* Photo */}
          <View style={s.photoRow}>
            <TouchableOpacity style={s.avatarWrap} onPress={handlePickPhoto}>
              {photoUri
                ? <Image source={{ uri: photoUri }} style={s.avatarImage} />
                : <View style={s.avatarPlaceholder}><Ionicons name="person" size={36} color={GREEN} /></View>}
              <View style={s.cameraBadge}><Feather name="camera" size={12} color={WHITE} /></View>
            </TouchableOpacity>
            <TouchableOpacity style={s.photoBtn} onPress={handlePickPhoto}>
              <Feather name="upload" size={16} color={GREEN} style={{ marginRight: 8 }} />
              <Text style={s.photoBtnText}>Changer la photo</Text>
            </TouchableOpacity>
          </View>

          {/* Prénom + Nom */}
          <View style={s.row2}>
            <View style={{ flex: 1 }}><Field label="Prénom" required value={prenom} onChangeText={setPrenom} /></View>
            <View style={{ width: 12 }} />
            <View style={{ flex: 1 }}><Field label="Nom" required value={nom} onChangeText={setNom} /></View>
          </View>

          {/* Email */}
          <Field label="Email" required value={email} onChangeText={setEmail} keyboardType="email-address" editable={false} />

          {/* Téléphone */}
          <Field label="Téléphone" required value={telephone} onChangeText={setTelephone} keyboardType="phone-pad" />

          {/* Ville + Code postal */}
          <View style={s.row2}>
            <View style={{ flex: 1 }}><Field label="Ville" required value={ville} onChangeText={setVille} withClear withLocation /></View>
            <View style={{ width: 12 }} />
            <View style={{ flex: 1 }}><Field label="Code postal" required value={codePostal} onChangeText={setCodePostal} keyboardType="numeric" /></View>
          </View>

          {/* Adresse */}
          <Field
            label="Adresse" value={adresse} onChangeText={setAdresse} withClear withLocation
            hint="Optionnel – Utile si vous recevez des clients à votre domicile/salon"
          />

          {/* Nom affiché */}
          <Field label="Nom affiché" required value={nomAffiche} onChangeText={setNomAffiche} />

          {/* Expérience */}
          <Field
            label="Expérience professionnelle" value={experience} onChangeText={setExperience}
            multiline maxLength={150} charCount={`${experience.length}/150 caractères`}
          />

          {/* Description */}
          <Field
            label="Description" value={description} onChangeText={setDescription}
            multiline maxLength={200} charCount={`${description.length}/200 caractères`}
          />

          {/* Avertissement */}
          <View style={s.warnBox}>
            <Ionicons name="warning-outline" size={16} color="#B8860B" style={{ marginRight: 8 }} />
            <Text style={s.warnText}>Interdit : réseaux sociaux, téléphone, email, liens externes</Text>
          </View>

          {/* Boutons */}
          <View style={s.btnRow}>
            <TouchableOpacity style={[s.btnSave, saving && { opacity: 0.7 }]} onPress={handleSave} disabled={saving}>
              <Text style={s.btnSaveText}>{saving ? 'Enregistrement...' : 'Enregistrer'}</Text>
            </TouchableOpacity>
            <TouchableOpacity style={s.btnCancel} onPress={() => router.back()}>
              <Text style={s.btnCancelText}>Annuler</Text>
            </TouchableOpacity>
          </View>

          {/* Supprimer compte */}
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
  inputDisabled:  { backgroundColor: '#F9F9F9', borderColor: '#eee' },
  input:          { flex: 1, fontSize: 15, padding: 0 },
  inputMulti:     { minHeight: 70 },
  iconBtn:        { padding: 4, marginLeft: 6 },
  hint:           { fontSize: 12, color: '#aaa', marginTop: 6, lineHeight: 17 },
});

// ── Styles écran ──────────────────────────────────────────────────────────────
const s = StyleSheet.create({
  safe:   { flex: 1 },
  scroll: { paddingHorizontal: 20, paddingBottom: 20 },

  handleWrap: { alignItems: 'center', paddingTop: 12, marginBottom: 8 },
  handle:     { width: 40, height: 4, borderRadius: 2, backgroundColor: '#ddd' },
  title:      { fontSize: 22, fontWeight: '700', textAlign: 'center', marginBottom: 24 },

  photoRow:          { flexDirection: 'row', alignItems: 'center', marginBottom: 28, gap: 16 },
  avatarWrap:        { position: 'relative' },
  avatarImage:       { width: 64, height: 64, borderRadius: 32, borderWidth: 2, borderColor: GREEN },
  avatarPlaceholder: { width: 64, height: 64, borderRadius: 32, backgroundColor: GREEN_LIGHT, alignItems: 'center', justifyContent: 'center', borderWidth: 2, borderColor: GREEN },
  cameraBadge:       { position: 'absolute', bottom: 0, right: 0, width: 22, height: 22, borderRadius: 11, backgroundColor: GREEN, alignItems: 'center', justifyContent: 'center', borderWidth: 2, borderColor: WHITE },
  photoBtn:          { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', borderWidth: 1.5, borderColor: GREEN, borderRadius: 30, paddingVertical: 13, backgroundColor: GREEN_LIGHT },
  photoBtnText:      { fontSize: 15, color: GREEN, fontWeight: '600' },

  row2: { flexDirection: 'row', marginBottom: 0 },

  warnBox:  { flexDirection: 'row', alignItems: 'center', backgroundColor: '#FFF8E1', borderWidth: 1, borderColor: '#FFD54F', borderRadius: 12, padding: 14, marginBottom: 24 },
  warnText: { flex: 1, fontSize: 13, color: '#7B6200', lineHeight: 18 },

  btnRow:        { flexDirection: 'row', gap: 12, marginBottom: 16 },
  btnSave:       { flex: 1, backgroundColor: GREEN, borderRadius: 30, paddingVertical: 15, alignItems: 'center' },
  btnSaveText:   { color: WHITE, fontSize: 16, fontWeight: '600' },
  btnCancel:     { flex: 1, borderWidth: 1.5, borderColor: GREEN, borderRadius: 30, paddingVertical: 15, alignItems: 'center', backgroundColor: WHITE },
  btnCancelText: { color: GREEN, fontSize: 16, fontWeight: '500' },
  btnDelete:     { backgroundColor: RED, borderRadius: 30, paddingVertical: 16, flexDirection: 'row', alignItems: 'center', justifyContent: 'center' },
  btnDeleteText: { color: WHITE, fontSize: 16, fontWeight: '600' },
});