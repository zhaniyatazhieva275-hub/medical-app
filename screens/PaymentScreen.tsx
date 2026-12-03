import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

export default function PaymentScreen({ onNavigate }: { onNavigate: (s: string) => void }) {
  return (
    <View style={s.container}>
      <Text style={s.title}>Payment Summary</Text>
      <View style={s.card}>
        <Text style={s.amount}>$100.00</Text>
        <Text style={s.gray}>Total Amount</Text>
      </View>
      {[
        ['Doctor','Dr. Olivia Turner'],
        ['Service','Dermatology Consultation'],
        ['Date','24 November 2026'],
        ['Time','10:00 AM'],
        ['Payment Method','Credit / Debit Card'],
      ].map(x => <View style={s.row} key={x[0]}><Text style={s.gray}>{x[0]}</Text><Text style={s.value}>{x[1]}</Text></View>)}
      <TouchableOpacity style={s.button} onPress={() => onNavigate('paymentSuccess')}>
        <Text style={s.white}>Pay Now · $100.00</Text>
      </TouchableOpacity>
      <TouchableOpacity style={s.secondary} onPress={() => onNavigate('paymentMethods')}>
        <Text style={s.blue}>Change Payment Method</Text>
      </TouchableOpacity>
    </View>
  );
}
const s = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F7F8FC', padding: 20 },
  title: { fontSize: 22, fontWeight: 'bold', color: '#202B50', marginBottom: 20 },
  card: { backgroundColor: '#365FF5', padding: 25, borderRadius: 16, alignItems: 'center', marginBottom: 20 },
  amount: { color: 'white', fontSize: 32, fontWeight: 'bold' },
  gray: { color: '#929BB2' },
  row: { backgroundColor: 'white', padding: 16, borderRadius: 12, marginBottom: 9, flexDirection: 'row', justifyContent: 'space-between' },
  value: { color: '#202B50', fontWeight: '600' },
  button: { backgroundColor: '#365FF5', padding: 16, borderRadius: 13, alignItems: 'center', marginTop: 20 },
  white: { color: 'white', fontWeight: 'bold' },
  secondary: { backgroundColor: '#E9EEFF', padding: 15, borderRadius: 13, alignItems: 'center', marginTop: 10 },
  blue: { color: '#365FF5', fontWeight: 'bold' },
});