import { useState } from 'react';
import { Button, Text, TextInput, View } from 'react-native';
import { signUp } from '../auth/authService';

export default function RegisterScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('client');
  const [loading, setLoading] = useState(false);

  const handleRegister = async () => {
    setLoading(true);

    const result = await signUp(email, password, role);

    setLoading(false);

    if (result?.error) {
      console.log('ERREUR:', result.error.message);
      return;
    }

    console.log('COMPTE CRÉÉ ✔');
  };

  return (
    <View style={{ padding: 20 }}>

      <Text style={{ fontSize: 22, marginBottom: 20 }}>
        Inscription
      </Text>

      {/* EMAIL */}
      <TextInput
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        style={{ borderWidth: 1, marginBottom: 10, padding: 10 }}
      />

      {/* PASSWORD */}
      <TextInput
        placeholder="Mot de passe"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
        style={{ borderWidth: 1, marginBottom: 20, padding: 10 }}
      />

      {/* CHOIX ROLE */}
      <Text style={{ marginBottom: 10 }}>Tu es :</Text>

      <Button
        title={role === 'client' ? "✔ Client" : "Client"}
        onPress={() => setRole('client')}
      />

      <View style={{ height: 10 }} />

      <Button
        title={role === 'provider' ? "✔ Prestataire" : "Prestataire"}
        onPress={() => setRole('provider')}
      />

      <View style={{ height: 20 }} />

      {/* SUBMIT */}
      <Button
        title={loading ? "Création..." : "Créer compte"}
        onPress={handleRegister}
      />

    </View>
  );
}