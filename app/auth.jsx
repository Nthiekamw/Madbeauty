























































// app/auth.jsx
// signIn simple — _layout.jsx gère la redirection via onAuthStateChange

import { useState } from 'react';
import {
  ActivityIndicator, Alert, KeyboardAvoidingView, Linking,
  Platform, Pressable, ScrollView, StyleSheet,
  Text, TextInput, TouchableOpacity, View,
} from 'react-native';
import { resetPassword, signIn, signUpClient, signUpProvider } from '../auth/authService';

const GREEN       = '#2D7A4F';
const GREEN_LIGHT = '#E8F5EE';
const GREY_BG     = '#F2F2F7';
const TEXT_DARK   = '#1A1A1A';
const TEXT_GREY   = '#8E8E93';
const WHITE       = '#FFFFFF';

const PROVIDER_TYPES = [
  { key: 'hairdresser', label: 'Coiffeur(se)',       icon: '✂️' },
  { key: 'makeup',      label: 'Maquilleur(se)',      icon: '💄' },
  { key: 'manicure',    label: 'Manucure / Pédicure', icon: '💅' },
];

const WORK_LOCATIONS = [
  { key: 'home',   label: 'À mon salon / chez moi', icon: '🏠' },
  { key: 'client', label: 'Chez le client',          icon: '🚗' },
  { key: 'both',   label: 'Les deux',                icon: '🔄' },
];

export default function AuthScreen() {
  const [userType,     setUserType]     = useState('client');
  const [authMode,     setAuthMode]     = useState('login');
  const [email,        setEmail]        = useState('');
  const [password,     setPassword]     = useState('');
  const [showPass,     setShowPass]     = useState(false);
  const [firstName,    setFirstName]    = useState('');
  const [lastName,     setLastName]     = useState('');
  const [phone,        setPhone]        = useState('');
  const [city,         setCity]         = useState('');
  const [address,      setAddress]      = useState('');
  const [acceptedCGU,  setAcceptedCGU]  = useState(false);
  const [providerType, setProviderType] = useState('hairdresser');
  const [workLocation, setWorkLocation] = useState('home');
  const [bio,          setBio]          = useState('');
  const [experience,   setExperience]   = useState('');
  const [loading,      setLoading]      = useState(false);

  const isProvider = userType === 'provider';
  const isLogin    = authMode  === 'login';

  // ── Connexion ─────────────────────────────────────────────────────────────
  // NE PAS mettre router.replace ici — _layout écoute onAuthStateChange
  // et redirige automatiquement selon le rôle
  const handleLogin = async () => {
    if (!email.trim() || !password.trim()) {
      Alert.alert('Champs manquants', 'Email et mot de passe requis.');
      return;
    }
    setLoading(true);
    const result = await signIn(email.trim(), password);
    setLoading(false);
    if (result?.error) {
      Alert.alert('Erreur de connexion', result.error.message);
    }
    // ✅ _layout.jsx reçoit SIGNED_IN via onAuthStateChange et redirige
  };

  // ── Inscription client ────────────────────────────────────────────────────
  const handleRegisterClient = async () => {
    if (!firstName || !lastName || !email || !password || !city) {
      Alert.alert('Champs manquants', 'Prénom, nom, ville, email et mot de passe sont obligatoires.');
      return;
    }
    if (password.length < 6) { Alert.alert('Mot de passe trop court', 'Minimum 6 caractères.'); return; }
    if (!acceptedCGU) { Alert.alert('CGU requises', 'Acceptez les CGU pour continuer.'); return; }

    setLoading(true);
    const res = await signUpClient(email.trim(), password, {
      first_name: firstName, last_name: lastName, phone, city, address,
    });
    setLoading(false);

    if (res?.error) { Alert.alert('Erreur', res.error.message); return; }
    Alert.alert('🎉 Compte créé !', 'Vérifiez votre email puis connectez-vous.', [
      { text: 'OK', onPress: () => setAuthMode('login') },
    ]);
  };

  // ── Inscription prestataire ───────────────────────────────────────────────
  const handleRegisterProvider = async () => {
    if (!firstName || !lastName || !email || !password || !city || !bio) {
      Alert.alert('Champs manquants', 'Tous les champs obligatoires (*) doivent être remplis.');
      return;
    }
    if (password.length < 6) { Alert.alert('Mot de passe trop court', 'Minimum 6 caractères.'); return; }
    if (!acceptedCGU) { Alert.alert('CGU requises', 'Acceptez les CGU pour continuer.'); return; }

    setLoading(true);
    const res = await signUpProvider(email.trim(), password, {
      first_name: firstName, last_name: lastName, phone, city, address,
      provider_type: providerType, work_location: workLocation, bio, experience,
    });
    setLoading(false);

    if (res?.error) { Alert.alert('Erreur', res.error.message); return; }
    Alert.alert('🎉 Compte Pro créé !', 'Vérifiez votre email puis connectez-vous.', [
      { text: 'OK', onPress: () => setAuthMode('login') },
    ]);
  };

  const handleRegister = isProvider ? handleRegisterProvider : handleRegisterClient;

  const handleForgot = async () => {
    if (!email) { Alert.alert('Email requis', 'Entrez votre email ci-dessus.'); return; }
    const res = await resetPassword(email.trim());
    res?.error
      ? Alert.alert('Erreur', res.error.message)
      : Alert.alert('Email envoyé', 'Consultez votre boîte mail.');
  };

  return (
    <KeyboardAvoidingView style={s.root} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
      <ScrollView contentContainerStyle={s.scroll} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>

        <Text style={s.title}>Bienvenue</Text>

        {/* Toggle Client / Prestataire */}
        <View style={s.roleRow}>
          {[
            { type: 'client',   label: '👥  Client' },
            { type: 'provider', label: '✂️  Prestataire' },
          ].map(({ type, label }) => (
            <Pressable key={type} style={[s.roleBtn, userType === type && s.roleBtnActive]} onPress={() => setUserType(type)}>
              <Text style={[s.roleBtnText, userType === type && s.roleBtnTextActive]}>{label}</Text>
            </Pressable>
          ))}
        </View>

        {/* Toggle Connexion / Inscription */}
        <View style={s.modeToggle}>
          {[
            { mode: 'login',    label: 'Connexion' },
            { mode: 'register', label: 'Inscription' },
          ].map(({ mode, label }) => (
            <Pressable key={mode} style={[s.modeBtn, authMode === mode && s.modeBtnActive]} onPress={() => setAuthMode(mode)}>
              <Text style={[s.modeBtnText, authMode === mode && s.modeBtnTextActive]}>{label}</Text>
            </Pressable>
          ))}
        </View>

        {/* Carte formulaire */}
        <View style={s.card}>
          <Text style={s.cardTitle}>
            {isLogin ? 'Se connecter' : "S'inscrire"} – {isProvider ? 'Prestataire Pro' : 'Client'}
          </Text>
          <Text style={s.cardSubtitle}>
            {isLogin ? 'Accédez à votre espace personnel'
              : isProvider ? 'Créez votre espace professionnel'
              : 'Créez votre compte gratuitement'}
          </Text>

          {/* INSCRIPTION SEULEMENT */}
          {!isLogin && (
            <>
              <SectionLabel text="👤 Identité" />
              <Field label="Prénom *"  value={firstName} onChangeText={setFirstName} placeholder="Votre prénom" />
              <Field label="Nom *"     value={lastName}  onChangeText={setLastName}  placeholder="Votre nom" />
              <Field label="Téléphone" value={phone}     onChangeText={setPhone}     placeholder="+33 6 00 00 00 00" keyboardType="phone-pad" autoCapitalize="none" />

              <SectionLabel text="📍 Localisation" />
              <Field label="Ville *"  value={city}    onChangeText={setCity}    placeholder="Paris, Lyon…" />
              <Field label="Adresse"  value={address} onChangeText={setAddress} placeholder="12 rue des Lilas (facultatif)" />

              {isProvider && (
                <>
                  <SectionLabel text="💼 Activité professionnelle" />
                  <View style={s.fieldGroup}>
                    <Text style={s.fieldLabel}>Spécialité *</Text>
                    {PROVIDER_TYPES.map((pt) => (
                      <ChoiceBtn key={pt.key} icon={pt.icon} label={pt.label} active={providerType === pt.key} onPress={() => setProviderType(pt.key)} />
                    ))}
                  </View>
                  <View style={s.fieldGroup}>
                    <Text style={s.fieldLabel}>Où travaillez-vous ? *</Text>
                    {WORK_LOCATIONS.map((wl) => (
                      <ChoiceBtn key={wl.key} icon={wl.icon} label={wl.label} active={workLocation === wl.key} onPress={() => setWorkLocation(wl.key)} />
                    ))}
                  </View>
                  <SectionLabel text="📋 Profil pro" />
                  <View style={s.fieldGroup}>
                    <Text style={s.fieldLabel}>Années d'expérience</Text>
                    <TextInput style={s.input} value={experience} onChangeText={setExperience} placeholder="Ex : 5 ans en coiffure afro" placeholderTextColor={TEXT_GREY} />
                  </View>
                  <View style={s.fieldGroup}>
                    <Text style={s.fieldLabel}>Bio / Présentation *</Text>
                    <TextInput style={[s.input, s.textArea]} value={bio} onChangeText={setBio} placeholder="Parlez de vous, votre style, vos techniques…" placeholderTextColor={TEXT_GREY} multiline numberOfLines={4} textAlignVertical="top" />
                  </View>
                </>
              )}
            </>
          )}

          {/* Email + Mot de passe */}
          <Field label="Email" value={email} onChangeText={setEmail} placeholder="votre@email.com" keyboardType="email-address" autoCapitalize="none" />

          <View style={s.fieldGroup}>
            <Text style={s.fieldLabel}>Mot de passe</Text>
            <View style={s.passwordRow}>
              <TextInput style={s.passwordInput} value={password} onChangeText={setPassword} placeholder="••••••••" placeholderTextColor={TEXT_GREY} secureTextEntry={!showPass} autoCapitalize="none" />
              <Pressable onPress={() => setShowPass(!showPass)} style={s.eyeBtn}>
                <Text style={s.eyeIcon}>{showPass ? '🙈' : '👁'}</Text>
              </Pressable>
            </View>
          </View>

          {/* CGU */}
          {!isLogin && (
            <Pressable style={s.cguRow} onPress={() => setAcceptedCGU(!acceptedCGU)}>
              <View style={[s.checkbox, acceptedCGU && s.checkboxActive]}>
                {acceptedCGU && <Text style={s.checkboxTick}>✓</Text>}
              </View>
              <Text style={s.cguText}>
                J'accepte les{' '}
                <Text style={s.cguLink} onPress={() => Linking.openURL('https://madbeauty.fr/cgu')}>
                  conditions générales d'utilisation
                </Text>
              </Text>
            </Pressable>
          )}

          {/* Bouton principal */}
          <TouchableOpacity
            style={[s.submitBtn, loading && { opacity: 0.7 }, !isLogin && !acceptedCGU && s.submitBtnDisabled]}
            onPress={isLogin ? handleLogin : handleRegister}
            disabled={loading || (!isLogin && !acceptedCGU)}
            activeOpacity={0.85}
          >
            {loading
              ? <ActivityIndicator color={WHITE} />
              : <Text style={s.submitBtnText}>
                  {isLogin ? 'Se connecter' : isProvider ? 'Créer mon espace Pro' : 'Créer mon compte'}
                </Text>
            }
          </TouchableOpacity>

          {isLogin && (
            <TouchableOpacity style={s.forgotBtn} onPress={handleForgot}>
              <Text style={s.forgotText}>Mot de passe oublié ?</Text>
            </TouchableOpacity>
          )}
        </View>

      </ScrollView>
    </KeyboardAvoidingView>
  );
}

// ── Sous-composants ───────────────────────────────────────────────────────────
function SectionLabel({ text }) {
  return <Text style={s.sectionLabel}>{text}</Text>;
}
function Field({ label, value, onChangeText, placeholder, keyboardType = 'default', autoCapitalize = 'words' }) {
  return (
    <View style={s.fieldGroup}>
      <Text style={s.fieldLabel}>{label}</Text>
      <TextInput style={s.input} value={value} onChangeText={onChangeText} placeholder={placeholder} placeholderTextColor={TEXT_GREY} keyboardType={keyboardType} autoCapitalize={autoCapitalize} />
    </View>
  );
}
function ChoiceBtn({ icon, label, active, onPress }) {
  return (
    <Pressable style={[s.choiceBtn, active && s.choiceBtnActive]} onPress={onPress}>
      <Text style={s.choiceIcon}>{icon}</Text>
      <Text style={[s.choiceText, active && s.choiceTextActive]}>{label}</Text>
      {active && <Text style={s.checkmark}>✓</Text>}
    </Pressable>
  );
}

// ── Styles ────────────────────────────────────────────────────────────────────
const s = StyleSheet.create({
  root:   { flex: 1, backgroundColor: WHITE },
  scroll: { padding: 24, paddingTop: 60, paddingBottom: 40 },
  title:  { fontSize: 32, fontWeight: '800', color: TEXT_DARK, textAlign: 'center', marginBottom: 28 },

  roleRow:           { flexDirection: 'row', gap: 12, marginBottom: 16 },
  roleBtn:           { flex: 1, paddingVertical: 12, borderRadius: 50, borderWidth: 1.5, borderColor: GREEN, alignItems: 'center' },
  roleBtnActive:     { backgroundColor: GREEN },
  roleBtnText:       { fontSize: 15, fontWeight: '600', color: GREEN },
  roleBtnTextActive: { color: WHITE },

  modeToggle:        { flexDirection: 'row', backgroundColor: GREY_BG, borderRadius: 14, padding: 4, marginBottom: 20 },
  modeBtn:           { flex: 1, paddingVertical: 10, borderRadius: 12, alignItems: 'center' },
  modeBtnActive:     { backgroundColor: GREEN },
  modeBtnText:       { fontSize: 15, fontWeight: '600', color: TEXT_GREY },
  modeBtnTextActive: { color: WHITE },

  card:         { backgroundColor: WHITE, borderRadius: 20, padding: 22, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.08, shadowRadius: 12, elevation: 4, marginBottom: 20, borderWidth: 1, borderColor: '#EBEBEB' },
  cardTitle:    { fontSize: 20, fontWeight: '700', color: TEXT_DARK, marginBottom: 4 },
  cardSubtitle: { fontSize: 14, color: TEXT_GREY, marginBottom: 22 },

  sectionLabel: { fontSize: 13, fontWeight: '700', color: GREEN, textTransform: 'uppercase', letterSpacing: 0.8, marginTop: 8, marginBottom: 12 },

  fieldGroup: { marginBottom: 16 },
  fieldLabel: { fontSize: 14, fontWeight: '600', color: TEXT_DARK, marginBottom: 8 },
  input:      { backgroundColor: WHITE, borderWidth: 1, borderColor: '#E0E0E0', borderRadius: 12, paddingHorizontal: 16, paddingVertical: 13, fontSize: 15, color: TEXT_DARK },
  textArea:   { height: 110, paddingTop: 13 },

  passwordRow:   { flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderColor: '#E0E0E0', borderRadius: 12, paddingHorizontal: 16, backgroundColor: WHITE },
  passwordInput: { flex: 1, paddingVertical: 13, fontSize: 15, color: TEXT_DARK },
  eyeBtn:        { padding: 4 },
  eyeIcon:       { fontSize: 18 },

  choiceBtn:        { flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 13, paddingHorizontal: 14, borderRadius: 12, borderWidth: 1.5, borderColor: '#E0E0E0', backgroundColor: WHITE, marginBottom: 8 },
  choiceBtnActive:  { borderColor: GREEN, backgroundColor: GREEN_LIGHT },
  choiceIcon:       { fontSize: 20 },
  choiceText:       { flex: 1, fontSize: 14, fontWeight: '500', color: TEXT_GREY },
  choiceTextActive: { color: GREEN, fontWeight: '700' },
  checkmark:        { fontSize: 16, color: GREEN, fontWeight: '700' },

  cguRow:         { flexDirection: 'row', alignItems: 'flex-start', gap: 12, marginBottom: 18 },
  checkbox:       { width: 22, height: 22, borderRadius: 6, borderWidth: 1.5, borderColor: '#E0E0E0', alignItems: 'center', justifyContent: 'center', marginTop: 1 },
  checkboxActive: { backgroundColor: GREEN, borderColor: GREEN },
  checkboxTick:   { color: WHITE, fontSize: 13, fontWeight: '700' },
  cguText:        { flex: 1, fontSize: 13, color: TEXT_GREY, lineHeight: 20 },
  cguLink:        { color: GREEN, fontWeight: '600', textDecorationLine: 'underline' },

  submitBtn:         { backgroundColor: GREEN, borderRadius: 50, paddingVertical: 15, alignItems: 'center', marginTop: 4, marginBottom: 14 },
  submitBtnDisabled: { backgroundColor: '#A0C4B0' },
  submitBtnText:     { color: WHITE, fontSize: 16, fontWeight: '700' },

  forgotBtn:  { alignItems: 'center' },
  forgotText: { color: GREEN, fontSize: 14, fontWeight: '500', textDecorationLine: 'underline' },
});





















// // import { router } from 'expo-router';
// // import { useState } from 'react';
// // import {
// //     ActivityIndicator,
// //     Alert,
// //     KeyboardAvoidingView,
// //     Linking,
// //     Platform,
// //     Pressable,
// //     ScrollView,
// //     StyleSheet,
// //     Text,
// //     TextInput,
// //     TouchableOpacity,
// //     View,
// // } from 'react-native';
// // import { getProfile, resetPassword, signIn, signUp } from '../auth/authService';

// // const GREEN      = '#2D7A4F';
// // const GREEN_LIGHT= '#E8F5EE';
// // const GREY_BG    = '#F2F2F7';
// // const TEXT_DARK  = '#1A1A1A';
// // const TEXT_GREY  = '#8E8E93';
// // const WHITE      = '#FFFFFF';
// // const RED        = '#FF3B30';

// // const PROVIDER_TYPES = [
// //   { key: 'hairdresser', label: 'Coiffeur(se)',       icon: '✂️' },
// //   { key: 'makeup',      label: 'Maquilleur(se)',      icon: '💄' },
// //   { key: 'manicure',    label: 'Manucure / Pédicure', icon: '💅' },
// // ];

// // const WORK_LOCATIONS = [
// //   { key: 'home',   label: 'À mon salon / chez moi', icon: '🏠' },
// //   { key: 'client', label: 'Chez le client',          icon: '🚗' },
// //   { key: 'both',   label: 'Les deux',                icon: '🔄' },
// // ];

// // export default function AuthScreen() {
// //   // Onglets
// //   const [userType,      setUserType]      = useState('client');
// //   const [authMode,      setAuthMode]      = useState('login');

// //   // Champs communs
// //   const [email,         setEmail]         = useState('');
// //   const [password,      setPassword]      = useState('');
// //   const [showPass,      setShowPass]      = useState(false);

// //   // Champs inscription communs
// //   const [firstName,     setFirstName]     = useState('');
// //   const [lastName,      setLastName]      = useState('');
// //   const [phone,         setPhone]         = useState('');
// //   const [city,          setCity]          = useState('');
// //   const [address,       setAddress]       = useState('');
// //   const [acceptedCGU,   setAcceptedCGU]   = useState(false);

// //   // Champs prestataire uniquement
// //   const [providerType,  setProviderType]  = useState('hairdresser');
// //   const [workLocation,  setWorkLocation]  = useState('home');
// //   const [bio,           setBio]           = useState('');
// //   const [experience,    setExperience]    = useState('');

// //   const [loading,       setLoading]       = useState(false);

// //   const isProvider = userType === 'provider';
// //   const isLogin    = authMode  === 'login';

// //   // ── Connexion ────────────────────────────────────────────────────────────────
// //   const handleLogin = async () => {
// //     if (!email || !password) {
// //       Alert.alert('Champs manquants', "Veuillez remplir l'email et le mot de passe.");
// //       return;
// //     }
// //     setLoading(true);
// //     const result = await signIn(email, password);
// //     setLoading(false);
// //     if (result?.error) { Alert.alert('Erreur de connexion', result.error.message); return; }

// //     const profileResult = await getProfile(result.user.id);
// //     if (profileResult?.error) { Alert.alert('Erreur', profileResult.error.message); return; }

// //     profileResult.profile.role === 'provider'
// //       ? router.replace('/provider')
// //       : router.replace('/');
// //   };

// //   // ── Inscription ──────────────────────────────────────────────────────────────
// //   const handleRegister = async () => {
// //     if (!firstName || !lastName || !email || !password) {
// //       Alert.alert('Champs manquants', 'Prénom, nom, email et mot de passe sont obligatoires.');
// //       return;
// //     }
// //     if (!city) {
// //       Alert.alert('Localisation requise', 'Veuillez indiquer votre ville.');
// //       return;
// //     }
// //     if (password.length < 6) {
// //       Alert.alert('Mot de passe trop court', 'Minimum 6 caractères.');
// //       return;
// //     }
// //     if (!acceptedCGU) {
// //       Alert.alert('CGU requises', "Veuillez accepter les conditions générales d'utilisation.");
// //       return;
// //     }
// //     if (isProvider && !bio) {
// //       Alert.alert('Bio manquante', 'Veuillez renseigner votre bio.');
// //       return;
// //     }

// //     setLoading(true);
// //     const res = await signUp(email, password, isProvider ? 'provider' : 'client', {
// //       first_name:    firstName,
// //       last_name:     lastName,
// //       phone,
// //       city,
// //       address,
// //       provider_type: isProvider ? providerType  : null,
// //       work_location: isProvider ? workLocation   : null,
// //       bio:           isProvider ? bio            : null,
// //       experience:    isProvider ? experience     : null,
// //     });
// //     setLoading(false);

// //     if (res?.error) { Alert.alert('Erreur', res.error.message); return; }
// //     Alert.alert('🎉 Compte créé !', 'Vérifiez votre email pour confirmer votre inscription.', [
// //       { text: 'OK', onPress: () => setAuthMode('login') },
// //     ]);
// //   };


// // // Redirection prestataire après connexion
// //  router.replace('/provider-home');



// //   // ── Mot de passe oublié ──────────────────────────────────────────────────────
// //   const handleForgot = async () => {
// //     if (!email) { Alert.alert('Email requis', 'Entrez votre email ci-dessus puis réessayez.'); return; }
// //     const res = await resetPassword(email);
// //     res?.error
// //       ? Alert.alert('Erreur', res.error.message)
// //       : Alert.alert('Email envoyé', 'Consultez votre boîte mail pour réinitialiser votre mot de passe.');
// //   };

// //   return (
// //     <KeyboardAvoidingView style={styles.root} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
// //       <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>

// //         <Text style={styles.title}>Bienvenue</Text>

// //         {/* ── Toggle Client / Prestataire ── */}
// //         <View style={styles.roleRow}>
// //           {[
// //             { type: 'client',   label: '👥  Client' },
// //             { type: 'provider', label: '✂️  Prestataire' },
// //           ].map(({ type, label }) => (
// //             <Pressable key={type} style={[styles.roleBtn, userType === type && styles.roleBtnActive]} onPress={() => setUserType(type)}>
// //               <Text style={[styles.roleBtnText, userType === type && styles.roleBtnTextActive]}>{label}</Text>
// //             </Pressable>
// //           ))}
// //         </View>

// //         {/* ── Toggle Connexion / Inscription ── */}
// //         <View style={styles.modeToggle}>
// //           {[
// //             { mode: 'login',    label: 'Connexion' },
// //             { mode: 'register', label: 'Inscription' },
// //           ].map(({ mode, label }) => (
// //             <Pressable key={mode} style={[styles.modeBtn, authMode === mode && styles.modeBtnActive]} onPress={() => setAuthMode(mode)}>
// //               <Text style={[styles.modeBtnText, authMode === mode && styles.modeBtnTextActive]}>{label}</Text>
// //             </Pressable>
// //           ))}
// //         </View>

// //         {/* ── Carte formulaire ── */}
// //         <View style={styles.card}>
// //           <Text style={styles.cardTitle}>
// //             {isLogin ? 'Se connecter' : "S'inscrire"} – {isProvider ? 'Prestataire' : 'Client'}
// //           </Text>
// //           <Text style={styles.cardSubtitle}>
// //             {isLogin ? 'Accédez à votre espace personnel' : 'Créez votre compte gratuitement'}
// //           </Text>

// //           {/* ════ CHAMPS INSCRIPTION SEULEMENT ════ */}
// //           {!isLogin && (
// //             <>
// //               {/* Identité */}
// //               <SectionTitle label="Identité" />
// //               <Field label="Prénom *"  value={firstName} onChangeText={setFirstName} placeholder="Votre prénom" />
// //               <Field label="Nom *"     value={lastName}  onChangeText={setLastName}  placeholder="Votre nom" />
// //               <Field label="Téléphone" value={phone}     onChangeText={setPhone}     placeholder="+33 6 00 00 00 00" keyboardType="phone-pad" autoCapitalize="none" />

// //               {/* Localisation — commun client & presta */}
// //               <SectionTitle label="📍 Localisation" />
// //               <Field label="Ville *"   value={city}    onChangeText={setCity}    placeholder="Paris, Lyon, Marseille…" />
// //               <Field label="Adresse"   value={address} onChangeText={setAddress} placeholder="12 rue des Lilas (facultatif)" />

// //               {/* ── Prestataire uniquement ── */}
// //               {isProvider && (
// //                 <>
// //                   {/* Spécialité */}
// //                   <SectionTitle label="💼 Votre activité" />
// //                   <View style={styles.fieldGroup}>
// //                     <Text style={styles.fieldLabel}>Spécialité *</Text>
// //                     {PROVIDER_TYPES.map((pt) => (
// //                       <ChoiceBtn
// //                         key={pt.key}
// //                         icon={pt.icon}
// //                         label={pt.label}
// //                         active={providerType === pt.key}
// //                         onPress={() => setProviderType(pt.key)}
// //                       />
// //                     ))}
// //                   </View>

// //                   {/* Lieu de prestation */}
// //                   <View style={styles.fieldGroup}>
// //                     <Text style={styles.fieldLabel}>Où travaillez-vous ? *</Text>
// //                     {WORK_LOCATIONS.map((wl) => (
// //                       <ChoiceBtn
// //                         key={wl.key}
// //                         icon={wl.icon}
// //                         label={wl.label}
// //                         active={workLocation === wl.key}
// //                         onPress={() => setWorkLocation(wl.key)}
// //                       />
// //                     ))}
// //                   </View>

// //                   {/* Expérience */}
// //                   <SectionTitle label="📋 Profil professionnel" />
// //                   <View style={styles.fieldGroup}>
// //                     <Text style={styles.fieldLabel}>Années d'expérience</Text>
// //                     <TextInput
// //                       style={styles.input}
// //                       value={experience}
// //                       onChangeText={setExperience}
// //                       placeholder="Ex : 5 ans d'expérience en coiffure afro"
// //                       placeholderTextColor={TEXT_GREY}
// //                       keyboardType="default"
// //                     />
// //                   </View>

// //                   {/* Bio */}
// //                   <View style={styles.fieldGroup}>
// //                     <Text style={styles.fieldLabel}>Bio / Présentation *</Text>
// //                     <TextInput
// //                       style={[styles.input, styles.textArea]}
// //                       value={bio}
// //                       onChangeText={setBio}
// //                       placeholder="Parlez de vous, de votre style, de vos techniques…"
// //                       placeholderTextColor={TEXT_GREY}
// //                       multiline
// //                       numberOfLines={4}
// //                       textAlignVertical="top"
// //                     />
// //                   </View>
// //                 </>
// //               )}
// //             </>
// //           )}

// //           {/* ── Email ── */}
// //           <Field label="Email" value={email} onChangeText={setEmail} placeholder="votre@email.com" keyboardType="email-address" autoCapitalize="none" />

// //           {/* ── Mot de passe ── */}
// //           <View style={styles.fieldGroup}>
// //             <Text style={styles.fieldLabel}>Mot de passe</Text>
// //             <View style={styles.passwordRow}>
// //               <TextInput
// //                 style={styles.passwordInput}
// //                 value={password}
// //                 onChangeText={setPassword}
// //                 placeholder="••••••••"
// //                 placeholderTextColor={TEXT_GREY}
// //                 secureTextEntry={!showPass}
// //                 autoCapitalize="none"
// //               />
// //               <Pressable onPress={() => setShowPass(!showPass)} style={styles.eyeBtn}>
// //                 <Text style={styles.eyeIcon}>{showPass ? '🙈' : '👁'}</Text>
// //               </Pressable>
// //             </View>
// //           </View>

// //           {/* ── CGU ── */}
// //           {!isLogin && (
// //             <Pressable style={styles.cguRow} onPress={() => setAcceptedCGU(!acceptedCGU)}>
// //               <View style={[styles.checkbox, acceptedCGU && styles.checkboxActive]}>
// //                 {acceptedCGU && <Text style={styles.checkboxTick}>✓</Text>}
// //               </View>
// //               <Text style={styles.cguText}>
// //                 J'accepte les{' '}
// //                 <Text style={styles.cguLink} onPress={() => Linking.openURL('https://madbeauty.fr/cgu')}>
// //                   conditions générales d'utilisation
// //                 </Text>
// //               </Text>
// //             </Pressable>
// //           )}

// //           {/* ── Bouton principal ── */}
// //           <TouchableOpacity
// //             style={[styles.submitBtn, !isLogin && !acceptedCGU && styles.submitBtnDisabled]}
// //             onPress={isLogin ? handleLogin : handleRegister}
// //             disabled={loading || (!isLogin && !acceptedCGU)}
// //             activeOpacity={0.85}
// //           >
// //             {loading
// //               ? <ActivityIndicator color={WHITE} />
// //               : <Text style={styles.submitBtnText}>{isLogin ? 'Se connecter' : 'Créer mon compte'}</Text>
// //             }
// //           </TouchableOpacity>

// //           {isLogin && (
// //             <TouchableOpacity style={styles.forgotBtn} onPress={handleForgot}>
// //               <Text style={styles.forgotText}>Mot de passe oublié ?</Text>
// //             </TouchableOpacity>
// //           )}
// //         </View>

// //         <TouchableOpacity style={styles.browseBtn} onPress={() => router.replace('/')}>
// //           <Text style={styles.browseBtnText}>🔍  Parcourir les coiffeurs</Text>
// //         </TouchableOpacity>

// //       </ScrollView>
// //     </KeyboardAvoidingView>
// //   );
// // }

// // // ─── Sous-composants ──────────────────────────────────────────────────────────
// // function SectionTitle({ label }) {
// //   return <Text style={styles.sectionTitle}>{label}</Text>;
// // }

// // function Field({ label, value, onChangeText, placeholder, keyboardType = 'default', autoCapitalize = 'words' }) {
// //   return (
// //     <View style={styles.fieldGroup}>
// //       <Text style={styles.fieldLabel}>{label}</Text>
// //       <TextInput
// //         style={styles.input}
// //         value={value}
// //         onChangeText={onChangeText}
// //         placeholder={placeholder}
// //         placeholderTextColor={TEXT_GREY}
// //         keyboardType={keyboardType}
// //         autoCapitalize={autoCapitalize}
// //       />
// //     </View>
// //   );
// // }

// // function ChoiceBtn({ icon, label, active, onPress }) {
// //   return (
// //     <Pressable style={[styles.choiceBtn, active && styles.choiceBtnActive]} onPress={onPress}>
// //       <Text style={styles.choiceIcon}>{icon}</Text>
// //       <Text style={[styles.choiceText, active && styles.choiceTextActive]}>{label}</Text>
// //       {active && <Text style={styles.checkmark}>✓</Text>}
// //     </Pressable>
// //   );
// // }

// // // ─── Styles ───────────────────────────────────────────────────────────────────
// // const styles = StyleSheet.create({
// //   root:   { flex: 1, backgroundColor: WHITE },
// //   scroll: { padding: 24, paddingTop: 60, paddingBottom: 40 },
// //   title:  { fontSize: 32, fontWeight: '800', color: TEXT_DARK, textAlign: 'center', marginBottom: 28 },

// //   // Rôle
// //   roleRow:           { flexDirection: 'row', gap: 12, marginBottom: 16 },
// //   roleBtn:           { flex: 1, paddingVertical: 12, borderRadius: 50, borderWidth: 1.5, borderColor: GREEN, alignItems: 'center' },
// //   roleBtnActive:     { backgroundColor: GREEN },
// //   roleBtnText:       { fontSize: 15, fontWeight: '600', color: GREEN },
// //   roleBtnTextActive: { color: WHITE },

// //   // Mode
// //   modeToggle:        { flexDirection: 'row', backgroundColor: GREY_BG, borderRadius: 14, padding: 4, marginBottom: 20 },
// //   modeBtn:           { flex: 1, paddingVertical: 10, borderRadius: 12, alignItems: 'center' },
// //   modeBtnActive:     { backgroundColor: GREEN },
// //   modeBtnText:       { fontSize: 15, fontWeight: '600', color: TEXT_GREY },
// //   modeBtnTextActive: { color: WHITE },

// //   // Carte
// //   card:         { backgroundColor: WHITE, borderRadius: 20, padding: 22, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.08, shadowRadius: 12, elevation: 4, marginBottom: 20, borderWidth: 1, borderColor: '#EBEBEB' },
// //   cardTitle:    { fontSize: 20, fontWeight: '700', color: TEXT_DARK, marginBottom: 4 },
// //   cardSubtitle: { fontSize: 14, color: TEXT_GREY, marginBottom: 22 },

// //   // Section
// //   sectionTitle: { fontSize: 13, fontWeight: '700', color: GREEN, textTransform: 'uppercase', letterSpacing: 0.8, marginTop: 8, marginBottom: 12 },

// //   // Champs
// //   fieldGroup: { marginBottom: 16 },
// //   fieldLabel: { fontSize: 14, fontWeight: '600', color: TEXT_DARK, marginBottom: 8 },
// //   input:      { backgroundColor: WHITE, borderWidth: 1, borderColor: '#E0E0E0', borderRadius: 12, paddingHorizontal: 16, paddingVertical: 13, fontSize: 15, color: TEXT_DARK },
// //   textArea:   { height: 110, paddingTop: 13 },

// //   // Mot de passe
// //   passwordRow:   { flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderColor: '#E0E0E0', borderRadius: 12, paddingHorizontal: 16, backgroundColor: WHITE },
// //   passwordInput: { flex: 1, paddingVertical: 13, fontSize: 15, color: TEXT_DARK },
// //   eyeBtn:        { padding: 4 },
// //   eyeIcon:       { fontSize: 18 },

// //   // Boutons de choix (spécialité, lieu)
// //   choiceBtn:        { flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 13, paddingHorizontal: 14, borderRadius: 12, borderWidth: 1.5, borderColor: '#E0E0E0', backgroundColor: WHITE, marginBottom: 8 },
// //   choiceBtnActive:  { borderColor: GREEN, backgroundColor: GREEN_LIGHT },
// //   choiceIcon:       { fontSize: 20 },
// //   choiceText:       { flex: 1, fontSize: 14, fontWeight: '500', color: TEXT_GREY },
// //   choiceTextActive: { color: GREEN, fontWeight: '700' },
// //   checkmark:        { fontSize: 16, color: GREEN, fontWeight: '700' },

// //   // CGU
// //   cguRow:        { flexDirection: 'row', alignItems: 'flex-start', gap: 12, marginBottom: 18 },
// //   checkbox:      { width: 22, height: 22, borderRadius: 6, borderWidth: 1.5, borderColor: '#E0E0E0', alignItems: 'center', justifyContent: 'center', marginTop: 1 },
// //   checkboxActive:{ backgroundColor: GREEN, borderColor: GREEN },
// //   checkboxTick:  { color: WHITE, fontSize: 13, fontWeight: '700' },
// //   cguText:       { flex: 1, fontSize: 13, color: TEXT_GREY, lineHeight: 20 },
// //   cguLink:       { color: GREEN, fontWeight: '600', textDecorationLine: 'underline' },

// //   // Bouton principal
// //   submitBtn:         { backgroundColor: GREEN, borderRadius: 50, paddingVertical: 15, alignItems: 'center', marginTop: 4, marginBottom: 14 },
// //   submitBtnDisabled: { backgroundColor: '#A0C4B0' },
// //   submitBtnText:     { color: WHITE, fontSize: 16, fontWeight: '700' },

// //   // Mot de passe oublié
// //   forgotBtn:  { alignItems: 'center' },
// //   forgotText: { color: GREEN, fontSize: 14, fontWeight: '500', textDecorationLine: 'underline' },

// //   // Parcourir
// //   browseBtn:     { alignSelf: 'center', paddingVertical: 12, paddingHorizontal: 24, borderRadius: 50, borderWidth: 1, borderColor: '#E0E0E0' },
// //   browseBtnText: { color: TEXT_GREY, fontSize: 14, fontWeight: '500' },
// // });


























// // // import { router } from 'expo-router';
// // // import { useState } from 'react';
// // // import {
// // //     ActivityIndicator,
// // //     Alert,
// // //     KeyboardAvoidingView,
// // //     Platform,
// // //     Pressable,
// // //     ScrollView,
// // //     StyleSheet,
// // //     Text,
// // //     TextInput,
// // //     TouchableOpacity,
// // //     View,
// // // } from 'react-native';
// // // import { getProfile, resetPassword, signIn, signUp } from '../auth/authService';

// // // const GOLD       = '#2D7A4F';
// // // const GOLD_LIGHT = '#E8F5EE';
// // // const GREY_BG    = '#F2F2F7';
// // // const TEXT_DARK  = '#1A1A1A';
// // // const TEXT_GREY  = '#8E8E93';
// // // const WHITE      = '#FFFFFF';

// // // const PROVIDER_TYPES = [
// // //   { key: 'hairdresser', label: 'Coiffeur(se)',        icon: '✂️' },
// // //   { key: 'makeup',      label: 'Maquilleur(se)',       icon: '💄' },
// // //   { key: 'manicure',    label: 'Manucure / Pédicure',  icon: '💅' },
// // // ];

// // // export default function AuthScreen() {
// // //   const [userType,     setUserType]     = useState('client');
// // //   const [authMode,     setAuthMode]     = useState('login');
// // //   const [email,        setEmail]        = useState('');
// // //   const [password,     setPassword]     = useState('');
// // //   const [showPass,     setShowPass]     = useState(false);
// // //   const [firstName,    setFirstName]    = useState('');
// // //   const [lastName,     setLastName]     = useState('');
// // //   const [phone,        setPhone]        = useState('');
// // //   const [providerType, setProviderType] = useState('hairdresser');
// // //   const [loading,      setLoading]      = useState(false);

// // //   const isProvider = userType === 'provider';
// // //   const isLogin    = authMode  === 'login';

// // //   const handleLogin = async () => {
// // //     if (!email || !password) {
// // //       Alert.alert('Champs manquants', "Veuillez remplir l'email et le mot de passe.");
// // //       return;
// // //     }
// // //     setLoading(true);
// // //     const result = await signIn(email, password);
// // //     setLoading(false);
// // //     if (result?.error) { Alert.alert('Erreur de connexion', result.error.message); return; }

// // //     const profileResult = await getProfile(result.user.id);
// // //     if (profileResult?.error) { Alert.alert('Erreur', profileResult.error.message); return; }

// // //     profileResult.profile.role === 'provider'
// // //       ? router.replace('/provider')
// // //       : router.replace('/');
// // //   };

// // //   const handleRegister = async () => {
// // //     if (!email || !password || !firstName || !lastName) {
// // //       Alert.alert('Champs manquants', 'Prénom, nom, email et mot de passe sont obligatoires.');
// // //       return;
// // //     }
// // //     if (password.length < 6) { Alert.alert('Mot de passe trop court', 'Minimum 6 caractères.'); return; }

// // //     setLoading(true);
// // //     const res = await signUp(email, password, isProvider ? 'provider' : 'client', {
// // //       first_name: firstName, last_name: lastName, phone,
// // //       provider_type: isProvider ? providerType : null,
// // //     });
// // //     setLoading(false);

// // //     if (res?.error) { Alert.alert('Erreur', res.error.message); return; }
// // //     Alert.alert('🎉 Compte créé !', 'Vérifiez votre email pour confirmer votre inscription.', [
// // //       { text: 'OK', onPress: () => setAuthMode('login') },
// // //     ]);
// // //   };

// // //   const handleForgot = async () => {
// // //     if (!email) { Alert.alert('Email requis', 'Entrez votre email ci-dessus puis réessayez.'); return; }
// // //     const res = await resetPassword(email);
// // //     res?.error
// // //       ? Alert.alert('Erreur', res.error.message)
// // //       : Alert.alert('Email envoyé', 'Consultez votre boîte mail pour réinitialiser votre mot de passe.');
// // //   };

// // //   return (
// // //     <KeyboardAvoidingView style={styles.root} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
// // //       <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>

// // //         <Text style={styles.title}>Bienvenue</Text>

// // //         {/* Toggle Client / Prestataire */}
// // //         <View style={styles.roleRow}>
// // //           {[
// // //             { type: 'client',   label: '👥  Client' },
// // //             { type: 'provider', label: '✂️  Prestataire' },
// // //           ].map(({ type, label }) => (
// // //             <Pressable
// // //               key={type}
// // //               style={[styles.roleBtn, userType === type && styles.roleBtnActive]}
// // //               onPress={() => setUserType(type)}
// // //             >
// // //               <Text style={[styles.roleBtnText, userType === type && styles.roleBtnTextActive]}>
// // //                 {label}
// // //               </Text>
// // //             </Pressable>
// // //           ))}
// // //         </View>

// // //         {/* Toggle Connexion / Inscription */}
// // //         <View style={styles.modeToggle}>
// // //           {[
// // //             { mode: 'login',    label: 'Connexion' },
// // //             { mode: 'register', label: 'Inscription' },
// // //           ].map(({ mode, label }) => (
// // //             <Pressable
// // //               key={mode}
// // //               style={[styles.modeBtn, authMode === mode && styles.modeBtnActive]}
// // //               onPress={() => setAuthMode(mode)}
// // //             >
// // //               <Text style={[styles.modeBtnText, authMode === mode && styles.modeBtnTextActive]}>
// // //                 {label}
// // //               </Text>
// // //             </Pressable>
// // //           ))}
// // //         </View>

// // //         {/* Carte formulaire */}
// // //         <View style={styles.card}>
// // //           <Text style={styles.cardTitle}>
// // //             {isLogin ? 'Se connecter' : "S'inscrire"} – {isProvider ? 'Prestataire' : 'Client'}
// // //           </Text>
// // //           <Text style={styles.cardSubtitle}>
// // //             {isLogin ? 'Accédez à votre espace personnel' : 'Créez votre compte gratuitement'}
// // //           </Text>

// // //           {/* Champs inscription uniquement */}
// // //           {!isLogin && (
// // //             <>
// // //               <Field label="Prénom *"   value={firstName} onChangeText={setFirstName} placeholder="Votre prénom" />
// // //               <Field label="Nom *"      value={lastName}  onChangeText={setLastName}  placeholder="Votre nom" />
// // //               <Field label="Téléphone"  value={phone}     onChangeText={setPhone}     placeholder="+33 6 00 00 00 00" keyboardType="phone-pad" autoCapitalize="none" />

// // //               {/* Spécialité prestataire */}
// // //               {isProvider && (
// // //                 <View style={styles.fieldGroup}>
// // //                   <Text style={styles.fieldLabel}>Votre spécialité *</Text>
// // //                   {PROVIDER_TYPES.map((pt) => (
// // //                     <Pressable
// // //                       key={pt.key}
// // //                       style={[styles.specialtyBtn, providerType === pt.key && styles.specialtyBtnActive]}
// // //                       onPress={() => setProviderType(pt.key)}
// // //                     >
// // //                       <Text style={styles.specialtyIcon}>{pt.icon}</Text>
// // //                       <Text style={[styles.specialtyText, providerType === pt.key && styles.specialtyTextActive]}>
// // //                         {pt.label}
// // //                       </Text>
// // //                       {providerType === pt.key && <Text style={styles.checkmark}>✓</Text>}
// // //                     </Pressable>
// // //                   ))}
// // //                 </View>
// // //               )}
// // //             </>
// // //           )}

// // //           <Field label="Email" value={email} onChangeText={setEmail} placeholder="votre@email.com" keyboardType="email-address" autoCapitalize="none" />

// // //           {/* Mot de passe */}
// // //           <View style={styles.fieldGroup}>
// // //             <Text style={styles.fieldLabel}>Mot de passe</Text>
// // //             <View style={styles.passwordRow}>
// // //               <TextInput
// // //                 style={styles.passwordInput}
// // //                 value={password}
// // //                 onChangeText={setPassword}
// // //                 placeholder="••••••••"
// // //                 placeholderTextColor={TEXT_GREY}
// // //                 secureTextEntry={!showPass}
// // //                 autoCapitalize="none"
// // //               />
// // //               <Pressable onPress={() => setShowPass(!showPass)} style={styles.eyeBtn}>
// // //                 <Text style={styles.eyeIcon}>{showPass ? '🙈' : '👁'}</Text>
// // //               </Pressable>
// // //             </View>
// // //           </View>

// // //           <TouchableOpacity style={styles.submitBtn} onPress={isLogin ? handleLogin : handleRegister} disabled={loading} activeOpacity={0.85}>
// // //             {loading
// // //               ? <ActivityIndicator color={WHITE} />
// // //               : <Text style={styles.submitBtnText}>{isLogin ? 'Se connecter' : 'Créer mon compte'}</Text>
// // //             }
// // //           </TouchableOpacity>

// // //           {isLogin && (
// // //             <TouchableOpacity style={styles.forgotBtn} onPress={handleForgot}>
// // //               <Text style={styles.forgotText}>Mot de passe oublié ?</Text>
// // //             </TouchableOpacity>
// // //           )}
// // //         </View>

// // //         <TouchableOpacity style={styles.browseBtn} onPress={() => router.replace('/')}>
// // //           <Text style={styles.browseBtnText}>🔍  Parcourir les coiffeurs</Text>
// // //         </TouchableOpacity>

// // //       </ScrollView>
// // //     </KeyboardAvoidingView>
// // //   );
// // // }

// // // function Field({ label, value, onChangeText, placeholder, keyboardType = 'default', autoCapitalize = 'words' }) {
// // //   return (
// // //     <View style={styles.fieldGroup}>
// // //       <Text style={styles.fieldLabel}>{label}</Text>
// // //       <TextInput
// // //         style={styles.input}
// // //         value={value}
// // //         onChangeText={onChangeText}
// // //         placeholder={placeholder}
// // //         placeholderTextColor={TEXT_GREY}
// // //         keyboardType={keyboardType}
// // //         autoCapitalize={autoCapitalize}
// // //       />
// // //     </View>
// // //   );
// // // }

// // // const styles = StyleSheet.create({
// // //   root:   { flex: 1, backgroundColor: WHITE },
// // //   scroll: { padding: 24, paddingTop: 60, paddingBottom: 40 },
// // //   title:  { fontSize: 32, fontWeight: '800', color: TEXT_DARK, textAlign: 'center', marginBottom: 28 },

// // //   roleRow:           { flexDirection: 'row', gap: 12, marginBottom: 16 },
// // //   roleBtn:           { flex: 1, paddingVertical: 12, borderRadius: 50, borderWidth: 1.5, borderColor: GOLD, alignItems: 'center' },
// // //   roleBtnActive:     { backgroundColor: GOLD },
// // //   roleBtnText:       { fontSize: 15, fontWeight: '600', color: GOLD },
// // //   roleBtnTextActive: { color: WHITE },

// // //   modeToggle:        { flexDirection: 'row', backgroundColor: GREY_BG, borderRadius: 14, padding: 4, marginBottom: 20 },
// // //   modeBtn:           { flex: 1, paddingVertical: 10, borderRadius: 12, alignItems: 'center' },
// // //   modeBtnActive:     { backgroundColor: GOLD },
// // //   modeBtnText:       { fontSize: 15, fontWeight: '600', color: TEXT_GREY },
// // //   modeBtnTextActive: { color: WHITE },

// // //   card:        { backgroundColor: WHITE, borderRadius: 20, padding: 22, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.08, shadowRadius: 12, elevation: 4, marginBottom: 20, borderWidth: 1, borderColor: '#EBEBEB' },
// // //   cardTitle:   { fontSize: 20, fontWeight: '700', color: TEXT_DARK, marginBottom: 4 },
// // //   cardSubtitle:{ fontSize: 14, color: TEXT_GREY, marginBottom: 22 },

// // //   fieldGroup: { marginBottom: 16 },
// // //   fieldLabel: { fontSize: 14, fontWeight: '600', color: TEXT_DARK, marginBottom: 8 },
// // //   input:      { backgroundColor: WHITE, borderWidth: 1, borderColor: '#E0E0E0', borderRadius: 12, paddingHorizontal: 16, paddingVertical: 13, fontSize: 15, color: TEXT_DARK },

// // //   passwordRow:  { flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderColor: '#E0E0E0', borderRadius: 12, paddingHorizontal: 16, backgroundColor: WHITE },
// // //   passwordInput:{ flex: 1, paddingVertical: 13, fontSize: 15, color: TEXT_DARK },
// // //   eyeBtn:       { padding: 4 },
// // //   eyeIcon:      { fontSize: 18 },

// // //   specialtyBtn:        { flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 13, paddingHorizontal: 14, borderRadius: 12, borderWidth: 1.5, borderColor: '#E0E0E0', backgroundColor: WHITE, marginBottom: 8 },
// // //   specialtyBtnActive:  { borderColor: GOLD, backgroundColor: GOLD_LIGHT },
// // //   specialtyIcon:       { fontSize: 20 },
// // //   specialtyText:       { flex: 1, fontSize: 14, fontWeight: '500', color: TEXT_GREY },
// // //   specialtyTextActive: { color: GOLD, fontWeight: '700' },
// // //   checkmark:           { fontSize: 16, color: GOLD, fontWeight: '700' },

// // //   submitBtn:     { backgroundColor: GOLD, borderRadius: 50, paddingVertical: 15, alignItems: 'center', marginTop: 6, marginBottom: 14 },
// // //   submitBtnText: { color: WHITE, fontSize: 16, fontWeight: '700' },

// // //   forgotBtn:  { alignItems: 'center' },
// // //   forgotText: { color: GOLD, fontSize: 14, fontWeight: '500', textDecorationLine: 'underline' },

// // //   browseBtn:     { alignSelf: 'center', paddingVertical: 12, paddingHorizontal: 24, borderRadius: 50, borderWidth: 1, borderColor: '#E0E0E0' },
// // //   browseBtnText: { color: TEXT_GREY, fontSize: 14, fontWeight: '500' },
// // // });
