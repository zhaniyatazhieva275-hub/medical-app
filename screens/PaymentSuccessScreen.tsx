import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

export default function PaymentSuccessScreen({ onNavigate }: { onNavigate: (s: string) => void }) {
  return (
    <View style={s.container}>
      <View style={s.circle}><Text style={s.check}>✓</Text></View>
      <Text style={s.title}>Payment Successful!</Text>
      <Text style={s.gray}>Your appointment payment has been completed successfully.</Text>
      <View style={s.card}>
        <Text style={s.amount}>$100.00</Text>
        <Text style={s.gray}>Paid successfully</Text>
      </View>
      <TouchableOpacity style={s.button} onPress={() => onNavigate('appointments')}>
        <Text style={s.white}>View Appointment</Text>
      </TouchableOpacity>
      <TouchableOpacity style={s.secondary} onPress={() => onNavigate('home')}>
        <Text style={s.blue}>Back to Home</Text>
      </TouchableOpacity>
    </View>
  );
}
const s = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F7F8FC', padding: 25, justifyContent: 'center', alignItems: 'center' },
  circle: { width: 110, height: 110, borderRadius: 55, backgroundColor: '#E0F5EA', justifyContent: 'center', alignItems: 'center' },
  check: { fontSize: 65, color: '#2DA66B' },
  title: { fontSize: 24, fontWeight: 'bold', color: '#202B50', marginTop: 25 },
  gray: { color: '#929BB2', textAlign: 'center', marginTop: 10, lineHeight: 22 },
  card: { backgroundColor: 'white', padding: 25, borderRadius: 15, width: '100%', alignItems: 'center', marginVertical: 25 },
  amount: { fontSize: 30, fontWeight: 'bold', color: '#202B50' },
  button: { backgroundColor: '#365FF5', padding: 16, borderRadius: 13, alignItems: 'center', width: '100%' },
  white: { color: 'white', fontWeight: 'bold' },
  secondary: { backgroundColor: '#E9EEFF', padding: 16, borderRadius: 13, alignItems: 'center', width: '100%', marginTop: 12 },
  blue: { color: '#365FF5', fontWeight: 'bold' },
});