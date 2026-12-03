import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, ScrollView } from 'react-native';

export default function ChatScreen() {
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState(['Hello! How can I help you today?', 'I would like to ask about my appointment.']);

  return (
    <View style={s.container}>
      <View style={s.header}>
        <Text style={s.avatar}>👩🏻‍⚕️</Text>
        <View><Text style={s.name}>Dr. Olivia Turner</Text><Text style={s.online}>Online</Text></View>
      </View>
      <ScrollView style={s.messages}>
        {messages.map((x, i) => (
          <View key={i} style={[s.bubble, i % 2 === 1 && s.mine]}>
            <Text style={s.message}>{x}</Text>
          </View>
        ))}
      </ScrollView>
      <View style={s.inputRow}>
        <TextInput style={s.input} placeholder="Write a message..." value={message} onChangeText={setMessage}/>
        <TouchableOpacity style={s.send} onPress={() => { if (message.trim()) { setMessages(old => [...old, message.trim()]); setMessage(''); } }}>
          <Text style={s.white}>➤</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
const s = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F7F8FC' },
  header: { backgroundColor: 'white', padding: 16, flexDirection: 'row', alignItems: 'center' },
  avatar: { fontSize: 38, marginRight: 12 },
  name: { color: '#202B50', fontWeight: 'bold' },
  online: { color: '#38A878', fontSize: 12, marginTop: 4 },
  messages: { flex: 1, padding: 15 },
  bubble: { backgroundColor: 'white', padding: 14, borderRadius: 15, alignSelf: 'flex-start', marginBottom: 12, maxWidth: '85%' },
  mine: { backgroundColor: '#DCE4FF', alignSelf: 'flex-end' },
  message: { color: '#202B50', lineHeight: 20 },
  inputRow: { flexDirection: 'row', padding: 12, gap: 8 },
  input: { flex: 1, backgroundColor: 'white', borderRadius: 12, padding: 13 },
  send: { backgroundColor: '#365FF5', padding: 15, borderRadius: 12 },
  white: { color: 'white' },
});