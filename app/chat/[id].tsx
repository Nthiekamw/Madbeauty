import { useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import {
    ScrollView,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';

import { getMessages, sendMessage } from '../../auth/chatService';
import { supabase } from '../../lib/supabase';

/* ✅ Type Message */
type Message = {
  id: string;
  message: string;
  sender_id?: string;
  conversation_id?: string;
};

export default function ChatRoom() {
  const { id } = useLocalSearchParams<{ id: string }>();

  const [messages, setMessages] = useState<Message[]>([]);
  const [text, setText] = useState('');

  useEffect(() => {
    const load = async () => {
      const res = await getMessages(id);

      setMessages(res?.messages ?? []);
    };

    load();

    const channel = supabase
      .channel('chat')
      .on(
        'postgres_changes',
        {
          event: 'INSERT',
          schema: 'public',
          table: 'messages',
          filter: `conversation_id=eq.${id}`,
        },
        (payload) => {
          const newMsg = payload.new as Message;

          if (!newMsg) return;

          setMessages((prev: Message[]) => [...prev, newMsg]);
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [id]);

  const send = async () => {
    const { data } = await supabase.auth.getUser();
    const user = data?.user;

    if (!user || !text.trim()) return;

    await sendMessage({
      conversation_id: id as string,
      sender_id: user.id,
      message: text,
    });

    setText('');
  };

  return (
    <View style={{ flex: 1 }}>
      <ScrollView>
        {messages.map((m: Message) => (
          <View key={m.id} style={{ padding: 10 }}>
            <Text>{m.message}</Text>
          </View>
        ))}
      </ScrollView>

      <View style={{ flexDirection: 'row', padding: 10 }}>
        <TextInput
          value={text}
          onChangeText={setText}
          style={{
            flex: 1,
            borderWidth: 1,
            borderRadius: 20,
            padding: 10,
          }}
        />

        <TouchableOpacity onPress={send} style={{ marginLeft: 10 }}>
          <Text>Envoyer</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}























// import { useLocalSearchParams } from 'expo-router';
// import { useEffect, useState } from 'react';
// import { ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native';

// import { getMessages, sendMessage } from '../../auth/chatService';
// import { supabase } from '../../lib/supabase';

// export default function ChatRoom() {
//   const { id } = useLocalSearchParams();

//   const [messages, setMessages] = useState<any[]>([]);
//   const [text, setText] = useState('');

//   const loadMessages = async () => {
//     const res = await getMessages(String(id));
//     setMessages(res.messages || []);
//   };

//   useEffect(() => {
//     loadMessages();

//     const channel = supabase
//       .channel('chat-room')
//       .on(
//         'postgres_changes',
//         {
//           event: 'INSERT',
//           schema: 'public',
//           table: 'messages',
//           filter: `conversation_id=eq.${id}`,
//         },
//         (payload) => {
//           setMessages((prev) => [...prev, payload.new]);
//         }
//       )
//       .subscribe();

//     return () => {
//       supabase.removeChannel(channel);
//     };
//   }, [id]);

//   const send = async () => {
//     const { data } = await supabase.auth.getUser();
//     const user = data?.user;

//     if (!user || !text) return;

//     await sendMessage({
//       conversation_id: id,
//       sender_id: user.id,
//       message: text,
//     });

//     setText('');
//   };

//   return (
//     <View style={{ flex: 1 }}>
//       <ScrollView style={{ flex: 1 }}>
//         {messages.map((m) => (
//           <View key={m.id} style={{ padding: 10 }}>
//             <Text>{m.message}</Text>
//           </View>
//         ))}
//       </ScrollView>

//       <View style={{ flexDirection: 'row', padding: 10 }}>
//         <TextInput
//           value={text}
//           onChangeText={setText}
//           style={{
//             flex: 1,
//             borderWidth: 1,
//             borderRadius: 20,
//             padding: 10,
//           }}
//         />

//         <TouchableOpacity onPress={send} style={{ marginLeft: 10 }}>
//           <Text>Envoyer</Text>
//         </TouchableOpacity>
//       </View>
//     </View>
//   );
// }
