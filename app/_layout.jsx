// app/_layout.jsx

import { Slot, router, useRootNavigationState } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import { ActivityIndicator, View } from 'react-native';
import { supabase } from '../lib/supabase';

export default function RootLayout() {
  const [ready,     setReady]   = useState(false);
  const targetRef               = useRef(null);
  const didRedirect             = useRef(false);
  const navigationState         = useRootNavigationState();

  useEffect(() => {
    // Timeout sécurité 8s
    const timeout = setTimeout(() => {
      if (!ready) {
        targetRef.current = '/auth';
        setReady(true);
      }
    }, 8000);

    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (event, session) => {
        clearTimeout(timeout);
        console.log('[Layout] event:', event);

        // Réinitialise à chaque changement d'état
        didRedirect.current = false;

        if (!session) {
          // Pas connecté → page auth
          targetRef.current = '/auth';
          setReady(r => { if (!r) return true; return r; });
          // Force re-render pour déclencher la redirection
          setReady(true);
          return;
        }

        // Connecté → lire le rôle
        try {
          // Essaie table "users" d'abord
          let role = 'client';
          const { data: u } = await supabase
            .from('users')
            .select('role')
            .eq('id', session.user.id)
            .maybeSingle();

          if (u?.role) {
            role = u.role;
          } else {
            // Fallback table "profiles"
            const { data: p } = await supabase
              .from('profiles')
              .select('role')
              .eq('id', session.user.id)
              .maybeSingle();
            if (p?.role) role = p.role;
          }

          console.log('[Layout] role:', role);
          // ✅ client → /index   |   provider → /provider-home
          targetRef.current = role === 'provider' ? '/provider-home' : '/';
        } catch (e) {
          console.warn('[Layout] erreur rôle:', e);
          targetRef.current = '/';
        }

        setReady(true);
      }
    );

    return () => {
      subscription.unsubscribe();
      clearTimeout(timeout);
    };
  }, []);

  // Redirige quand navigateur prêt + cible définie
  useEffect(() => {
    if (!navigationState?.key)   return;
    if (!targetRef.current)      return;
    if (didRedirect.current)     return;

    didRedirect.current = true;
    console.log('[Layout] → redirect to:', targetRef.current);
    router.replace(targetRef.current);
  }, [navigationState?.key, ready]);

  if (!ready) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#fff' }}>
        <ActivityIndicator size="large" color="#2D7A4F" />
      </View>
    );
  }

  return <Slot />;
}

































// import { Slot, router, useRootNavigationState } from 'expo-router';
// import { useEffect, useState } from 'react';
// import { ActivityIndicator, View } from 'react-native';
// import { supabase } from '../lib/supabase';

// export default function RootLayout() {
//   const [ready, setReady] = useState(false);
//   const [target, setTarget] = useState(null); // route cible
//   const navigationState = useRootNavigationState();

//   useEffect(() => {
//     const { data: listener } = supabase.auth.onAuthStateChange(async (_event, session) => {
//       if (!session) {
//         setTarget('/auth');
//       } else {
//         const { data } = await supabase
//           .from('users')
//           .select('role')
//           .eq('id', session.user.id)
//           .single();

//         const role = data?.role ?? 'client';
//         setTarget(role === 'provider' ? '/provider-home' : '/');
//       }
//       setReady(true);
//     });

//     return () => listener.subscription.unsubscribe();
//   }, []);

//   // Attend que le navigateur soit prêt ET qu'on ait une cible
//   useEffect(() => {
//     if (!navigationState?.key || !target) return;
//     router.replace(target);
//   }, [navigationState?.key, target]);

//   if (!ready) {
//     return (
//       <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#fff' }}>
//         <ActivityIndicator size="large" color="#2D7A4F" />
//       </View>
//     );
//   }

//   return <Slot />;
// }














// import { Slot, router } from 'expo-router';
// import { useEffect, useState } from 'react';
// import { ActivityIndicator, View } from 'react-native';
// import { supabase } from '../lib/supabase';

// async function getRole(userId) {
//   const { data, error } = await supabase
//     .from('users')
//     .select('role')
//     .eq('id', userId)
//     .single();
//   if (error) return null;
//   return data?.role ?? null;
// }

// export default function RootLayout() {
//   const [checking, setChecking] = useState(true);

//   const redirect = async (session) => {
//     if (!session) {
//       router.replace('/auth');
//       return;
//     }
//     const role = await getRole(session.user.id);
//     if (role === 'provider') {
//       router.replace('/provider-home');
//     } else {
//       router.replace('/');
//     }
//   };

//   useEffect(() => {
//     // Vérification initiale
//     supabase.auth.getSession().then(({ data: { session } }) => {
//       redirect(session).finally(() => setChecking(false));
//     });

//     // Écoute login / logout
//     const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
//       redirect(session);
//     });

//     return () => listener.subscription.unsubscribe();
//   }, []);

//   if (checking) {
//     return (
//       <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#fff' }}>
//         <ActivityIndicator size="large" color="#2D7A4F" />
//       </View>
//     );
//   }

//   return <Slot />;
// }


















// import { Feather, Ionicons } from '@expo/vector-icons';
// import { Tabs } from 'expo-router';

// const GREEN = '#4CAF50';

// export default function TabLayout() {
//   return (
//     <Tabs
//       screenOptions={{
//         headerShown: false,
//         tabBarActiveTintColor: GREEN,
//         tabBarInactiveTintColor: '#888',
//         tabBarStyle: {
//           backgroundColor: '#fff',
//           borderTopWidth: 1,
//           borderTopColor: '#eee',
//           paddingBottom: 8,
//           paddingTop: 6,
//           height: 62,
//         },
//         tabBarLabelStyle: {
//           fontSize: 11,
//           fontWeight: '500',
//         },
//       }}
//     >
//       {/* Accueil - maison outline */}
//       <Tabs.Screen
//         name="index"
//         options={{
//           title: 'Accueil',
//           tabBarIcon: ({ color }) => (
//             <Ionicons name="home-outline" size={24} color={color} />
//           ),
//         }}
//       />
//       {/* Rechercher - loupe */}
//       <Tabs.Screen
//         name="rechercher"
//         options={{
//           title: 'Rechercher',
//           tabBarIcon: ({ color }) => (
//             <Feather name="search" size={23} color={color} />
//           ),
//         }}
//       />
//       {/* Rendez-vous - calendrier */}
//       <Tabs.Screen
//         name="rendez-vous"
//         options={{
//           title: 'Rendez-vous',
//           tabBarIcon: ({ color }) => (
//             <Feather name="calendar" size={23} color={color} />
//           ),
//         }}
//       />
//       {/* Chat - bulle outline */}
//       <Tabs.Screen
//         name="chat"
//         options={{
//           title: 'Chat',
//           tabBarIcon: ({ color }) => (
//             <Ionicons name="chatbubble-outline" size={23} color={color} />
//           ),
//         }}
//       />
//     </Tabs>
//   );
// }
