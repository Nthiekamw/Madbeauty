import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { SafeAreaView, ScrollView, Text, TouchableOpacity, View } from 'react-native';

import { getConversations } from '../auth/chatService';
import { AppHeader, BottomNav, HelloCard } from '../components/AppShell';
import { useAppShell } from '../hooks/useAppShell';
import { supabase } from '../lib/supabase';

/* ✅ Type Conversation */
type Conversation = {
  id: string;
  service_type?: string;
  provider?: {
    first_name?: string;
  };
  client?: {
    first_name?: string;
  };
};

export default function ChatScreen() {
  const { isDark, toggleTheme, profile, prenom, handleLogout } = useAppShell();
  const router = useRouter();

  /* ✅ typage ici */
  const [conversations, setConversations] = useState<Conversation[]>([]);

  const bg = isDark ? '#121212' : '#fff';

  useEffect(() => {
    const load = async () => {
      const { data: authData } = await supabase.auth.getUser();
      const user = authData?.user;

      if (!user) return;

      const res = await getConversations(user.id);

      setConversations(res.conversations ?? []);
    };

    load();
  }, []);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: bg }}>
      <AppHeader
        profile={profile}
        isDark={isDark}
        onToggleTheme={toggleTheme}
        onLogout={handleLogout}
      />

      <View style={{ flex: 1, padding: 16 }}>
        <HelloCard prenom={prenom} isDark={isDark} />

        {conversations.length === 0 ? (
          <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
            <Ionicons name="chatbubble-outline" size={70} color="#ccc" />
            <Text>Aucune conversation</Text>
          </View>
        ) : (
          <ScrollView>
            {conversations.map((c) => (
              <TouchableOpacity
                key={c.id}
                onPress={() => router.push(`/chat/${c.id}`)}
                style={{
                  padding: 15,
                  borderBottomWidth: 1,
                  borderColor: '#eee',
                }}
              >
                <Text style={{ fontWeight: 'bold' }}>
                  {c.provider?.first_name ?? c.client?.first_name}
                </Text>

                <Text style={{ color: '#999' }}>
                  {c.service_type}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        )}
      </View>

      <BottomNav active="chat" isDark={isDark} />
    </SafeAreaView>
  );
}








// import { Ionicons } from '@expo/vector-icons';
// import { useRouter } from 'expo-router';
// import { useEffect, useState } from 'react';
// import { SafeAreaView, ScrollView, Text, TouchableOpacity, View } from 'react-native';

// import { getConversations } from '../auth/chatService';
// import { AppHeader, BottomNav, HelloCard } from '../components/AppShell';
// import { useAppShell } from '../hooks/useAppShell';
// import { supabase } from '../lib/supabase';

// export default function ChatScreen() {
//   const { isDark, toggleTheme, profile, prenom, handleLogout } = useAppShell();
//   const router = useRouter();

//   const [conversations, setConversations] = useState<any[]>([]);

//   const bg = isDark ? '#121212' : '#fff';

//   const load = async () => {
//     const { data } = await supabase.auth.getUser();
//     const user = data?.user;

//     if (!user) return;

//     const res = await getConversations(user.id);
//     setConversations(res.conversations || []);
//   };

//   useEffect(() => {
//     load();
//   }, []);

//   return (
//     <SafeAreaView style={{ flex: 1, backgroundColor: bg }}>
//       <AppHeader
//         profile={profile}
//         isDark={isDark}
//         onToggleTheme={toggleTheme}
//         onLogout={handleLogout}
//       />

//       <View style={{ flex: 1, padding: 16 }}>
//         <HelloCard prenom={prenom} isDark={isDark} />

//         {conversations.length === 0 ? (
//           <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
//             <Ionicons name="chatbubble-outline" size={70} color="#ccc" />
//             <Text>Aucune conversation</Text>
//           </View>
//         ) : (
//           <ScrollView>
//             {conversations.map((c) => (
//               <TouchableOpacity
//                 key={c.id}
//                 onPress={() => router.push(`/chat/${c.id}`)}
//                 style={{ padding: 15, borderBottomWidth: 1, borderColor: '#eee' }}
//               >
//                 <Text style={{ fontWeight: 'bold' }}>
//                   {c.provider?.first_name || c.client?.first_name}
//                 </Text>

//                 <Text style={{ color: '#999' }}>
//                   {c.service_type}
//                 </Text>
//               </TouchableOpacity>
//             ))}
//           </ScrollView>
//         )}
//       </View>

//       <BottomNav active="chat" isDark={isDark} />
//     </SafeAreaView>
//   );
// }
