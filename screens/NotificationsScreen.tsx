import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';

export default function NotificationsScreen({ onNavigate }: { onNavigate: (s: string) => void }) {
  const notices = [
    ['📅', 'Appointment Confirmed', 'Your appointment with Dr. Olivia is confirmed.'],
    ['🔔', 'Appointment Reminder', 'Your appointment is coming soon.'],
    ['📋', 'Medical Notes', 'Your medical notes have been updated.'],
    ['💳', 'Payment Successful', 'Your payment was completed.'],
  ];
  return (
    <View style={s.container}>
      <Text style={s.title}>Notifications</Text>
      <ScrollView>
        {notices.map(x => (
          <TouchableOpacity style={s.card} key={x[1]} onPress={() => onNavigate('appointments')}>
            <Text style={s.icon}>{x[0]}</Text>
            <View style={{ flex: 1 }}>
              <Text style={s.name}>{x[1]}</Text>
              <Text style={s.gray}>{x[2]}</Text>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
}
const s = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F7F8FC', padding: 20 },
  title: { fontSize: 22, fontWeight: 'bold', color: '#202B50', marginBottom: 20 },
  card: { backgroundColor: 'white', padding: 15, borderRadius: 13, flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  icon: { fontSize: 25, marginRight: 13 },
  name: { color: '#202B50', fontWeight: 'bold' },
  gray: { color: '#929BB2', marginTop: 5, lineHeight: 19 },
});