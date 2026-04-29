

import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { useColorScheme } from 'react-native';
import { getProfile } from '../auth/authService';
import { supabase } from '../lib/supabase';

export function useAppShell() {
  const sys = useColorScheme();

  const [isDark, setIsDark] = useState(sys === 'dark');
  const [profile, setProfile] = useState<any>(null);

  useEffect(() => {
    const load = async () => {
      const { data } = await supabase.auth.getUser();
      const user = data?.user;

      if (!user) return;

      const res = await getProfile(user.id);
      setProfile(res?.profile ?? null);
    };

    load();
  }, []);

  const toggleTheme = () => setIsDark((p) => !p);
const handleLogout = async () => {
  try {
    await supabase.auth.signOut();
    router.replace('/auth');
  } catch (e) {
    console.log('logout error', e);
  }
};


  return {
    isDark,
    toggleTheme,
    profile,
    prenom: profile?.first_name ?? '',
    handleLogout,
  };
}
































































































// // hooks/useAppShell.ts
// // Hook partagé — thème, profil, déconnexion

// import { router } from 'expo-router';
// import { useEffect, useState } from 'react';
// import { Alert, useColorScheme } from 'react-native';
// import { getProfile, signOut } from '../auth/authService';
// import { supabase } from '../lib/supabase';

// export type Profile = {
//   first_name?: string;
//   last_name?: string;
//   role?: string;
// };

// export function useAppShell() {
//   const sys = useColorScheme();

//   const [isDark, setIsDark] = useState(sys === 'dark');
//   const [profile, setProfile] = useState<Profile | null>(null);

//   useEffect(() => {
//     const load = async () => {
//       const {
//         data: { session },
//       } = await supabase.auth.getSession();

//       if (session?.user) {
//         const res = await getProfile(session.user.id);

//         if (res?.profile) {
//           setProfile(res.profile);
//         }
//       }
//     };

//     load();
//   }, []);

//   const toggleTheme = () => {
//     setIsDark((prev) => !prev);
//   };

//   const handleLogout = () => {
//     Alert.alert(
//       'Déconnexion',
//       'Voulez-vous vraiment vous déconnecter ?',
//       [
//         {
//           text: 'Annuler',
//           style: 'cancel',
//         },
//         {
//           text: 'Déconnecter',
//           style: 'destructive',
//           onPress: async () => {
//             try {
//               await signOut();
//               router.replace('/login' as any);
//             } catch (error) {
//               console.log('Erreur logout :', error);
//             }
//           },
//         },
//       ]
//     );
//   };

//   const prenom = profile?.first_name ?? '';

//   return {
//     isDark,
//     toggleTheme,
//     profile,
//     prenom,
//     handleLogout,
//   };
// }


































// // hooks/useAppShell.ts
// // Hook partagé — thème, profil, déconnexion
// import { router } from 'expo-router';
// import { useEffect, useState } from 'react';
// import { Alert, useColorScheme } from 'react-native';
// import { getProfile, signOut } from '../auth/authService';
// import { supabase } from '../lib/supabase';

// export type Profile = { first_name?: string; last_name?: string; role?: string };

// export function useAppShell() {
//   const sys = useColorScheme();
//   const [isDark, setIsDark]   = useState(sys === 'dark');
//   const [profile, setProfile] = useState<Profile | null>(null);

//   useEffect(() => {
//     const load = async () => {
//       const { data: { session } } = await supabase.auth.getSession();
//       if (session?.user) {
//         const res = await getProfile(session.user.id);
//         if (res?.profile) setProfile(res.profile);
//       }
//     };
//     load();
//   }, []);

//   const toggleTheme = () => setIsDark(p => !p);

//   const handleLogout = () => {
//     Alert.alert(
//       'Déconnexion',
//       'Voulez-vous vraiment vous déconnecter ?',
//       [
//         { text: 'Annuler', style: 'cancel' },
//         {
//           text: 'Déconnecter',
//           style: 'destructive',
//           onPress: async () => {
//             await signOut();
//             router.replace('/login' as any);
//           },
//         },
//       ]
//     );
//   };

//   const prenom = profile?.first_name ?? '';

//   return { isDark, toggleTheme, profile, prenom, handleLogout };
// }


























// // hooks/useAppShell.ts
// // Hook partagé — thème, profil, déconnexion
// import { router } from 'expo-router';
// import { useEffect, useState } from 'react';
// import { Alert, useColorScheme } from 'react-native';
// import { getProfile, signOut } from '../auth/authService';
// import { supabase } from '../lib/supabase';

// export type Profile = { first_name?: string; last_name?: string; role?: string };

// export function useAppShell() {
//   const sys = useColorScheme();
//   const [isDark, setIsDark]   = useState(sys === 'dark');
//   const [profile, setProfile] = useState<Profile | null>(null);

//   useEffect(() => {
//     const load = async () => {
//       const { data: { session } } = await supabase.auth.getSession();
//       if (session?.user) {
//         const res = await getProfile(session.user.id);
//         if (res?.profile) setProfile(res.profile);
//       }
//     };
//     load();
//   }, []);

//   const toggleTheme = () => setIsDark(p => !p);

//   const handleLogout = () => {
//     Alert.alert(
//       'Déconnexion',
//       'Voulez-vous vraiment vous déconnecter ?',
//       [
//         { text: 'Annuler', style: 'cancel' },
//         {
//           text: 'Déconnecter',
//           style: 'destructive',
//           onPress: async () => {
//             await signOut();
//             router.replace('/login' as any);
//           },
//         },
//       ]
//     );
//   };

//   const prenom = profile?.first_name ?? '';

//   return { isDark, toggleTheme, profile, prenom, handleLogout };
// }
