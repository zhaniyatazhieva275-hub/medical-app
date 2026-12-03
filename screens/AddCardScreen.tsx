import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, Alert } from 'react-native';

export default function AddCardScreen({ onNavigate }: { onNavigate: (s: string) => void }) {
  const [holder, setHolder] = useState('');
  const [number, setNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvv, setCvv] = useState('');

  return (
    <View style={s.container}>
      <Text style={s.title}>Add New Card</Text>
      <View style={s.preview}>
        <Text style={s.white}>MEDCARE</Text>
        <Text style={s.number}>{number || '•••• •••• •••• ••••'}</Text>
        <Text style={s.white}>{holder || 'CARD HOLDER NAME'}</Text>
      </View>
      <TextInput style={s.input} placeholder="Card Holder Name" value={holder} onChangeText={setHolder}/>
      <TextInput style={s.input} placeholder="Card Number" keyboardType="number-pad" value={number} onChangeText={setNumber} maxLength={19}/>
      <View style={s.row}>
        <TextInput style={[s.input,{flex:1}]} placeholder="MM/YY" value={expiry} onChangeText={setExpiry}/>
        <TextInput style={[s.input,{flex:1}]} placeholder="CVV" keyboardType="number-pad" value={cvv} onChangeText={setCvv} maxLength={4}/>
      </View>
      <TouchableOpacity style={s.button} onPress={() => { if (!holder || !number || !expiry || !cvv) Alert.alert('Error', 'Fill in all card details'); else { Alert.alert('Card added', 'Demo card saved'); onNavigate('payment'); } }}>
        <Text style={s.white}>Save Card</Text>
      </TouchableOpacity>
    </View>
  );
}
const s = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F7F8FC', padding: 20 },
  title: { fontSize: 22, fontWeight: 'bold', color: '#202B50', marginBottom: 20 },
  preview: { backgroundColor: '#365FF5', padding: 22, borderRadius: 16, marginBottom: 22, minHeight: 145, justifyContent: 'space-between' },
  white: { color: 'white', fontWeight: 'bold' },
  number: { color: 'white', fontSize: 20, marginVertical: 18 },
  input: { backgroundColor: 'white', padding: 15, borderRadius: 12, marginBottom: 14, color: '#202B50' },
  row: { flexDirection: 'row', gap: 10 },
  button: { backgroundColor: '#365FF5', padding: 16, borderRadius: 13, alignItems: 'center' },
});