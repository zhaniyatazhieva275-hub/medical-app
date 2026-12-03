import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

export default function PaymentMethodScreen({ onNavigate }: { onNavigate: (s: string) => void }) {
  const [selected, setSelected] = useState('Credit / Debit Card');
  const methods = ['Credit / Debit Card', 'Apple Pay', 'PayPal', 'Google Pay'];
  return (
    <View style={s.container}>
      <Text style={s.title}>Payment Method Options</Text>
      {methods.map(x => (
        <TouchableOpacity key={x} style={s.card} onPress={() => setSelected(x)}>
          <Text style={s.label}>{x}</Text>
          <Text style={s.radio}>{selected === x ? '🔘' : '⚪'}</Text>
        </TouchableOpacity>
      ))}
      <TouchableOpacity style={s.secondary} onPress={() => onNavigate('addCard')}>
        <Text style={s.blue}>＋ Add New Card</Text>
      </TouchableOpacity>
      <TouchableOpacity style={s.button} onPress={() => onNavigate('payment')}>
        <Text style={s.white}>Continue</Text>
      </TouchableOpacity>
    </View>
  );
}
const s = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F7F8FC', padding: 20 },
  title: { fontSize: 22, fontWeight: 'bold', color: '#202B50', marginBottom: 20 },
  card: { backgroundColor: 'white', padding: 17, borderRadius: 13, marginBottom: 12, flexDirection: 'row', justifyContent: 'space-between' },
  label: { color: '#202B50', fontWeight: '600' },
  radio: { color: '#365FF5' },
  secondary: { backgroundColor: '#E9EEFF', padding: 15, borderRadius: 13, alignItems: 'center', marginTop: 8 },
  blue: { color: '#365FF5', fontWeight: 'bold' },
  button: { backgroundColor: '#365FF5', padding: 16, borderRadius: 13, alignItems: 'center', marginTop: 15 },
  white: { color: 'white', fontWeight: 'bold' },
});