import React, { useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput,
} from 'react-native';
import CurrencyCard from '../components/CurrencyCard';

type Props = {
  onNavigate: (screen: string) => void;
  expenses: any[];
};

const doctors = [
  { name: 'Dr. Olivia Turner', specialty: 'Dermatologist', rating: '4.9', avatar: '👩🏻‍⚕️' },
  { name: 'Dr. Alexander Brown', specialty: 'Skin Specialist', rating: '4.8', avatar: '👨🏻‍⚕️' },
  { name: 'Dr. Sophia Martinez', specialty: 'Cosmetologist', rating: '4.9', avatar: '👩🏼‍⚕️' },
];

export default function HomeScreen({ onNavigate, expenses }: Props) {
  const [search, setSearch] = useState('');

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Hello, Zhaniya 👋</Text>
            <Text style={styles.subtitle}>How are you feeling today?</Text>
          </View>
          <TouchableOpacity onPress={() => onNavigate('notifications')} style={styles.iconButton}>
            <Text style={styles.icon}>🔔</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.searchBox}>
          <Text>🔍 </Text>
          <TextInput
            placeholder="Search doctors..."
            value={search}
            onChangeText={setSearch}
            style={styles.searchInput}
          />
        </View>

        <View style={styles.banner}>
          <View style={{ flex: 1 }}>
            <Text style={styles.bannerTitle}>Your health, our priority</Text>
            <Text style={styles.bannerText}>Find the best specialists for your skin</Text>
            <TouchableOpacity
              style={styles.whiteButton}
              onPress={() => onNavigate('doctors')}
            >
              <Text style={styles.blueText}>Book Appointment</Text>
            </TouchableOpacity>
          </View>
          <Text style={{ fontSize: 55 }}>👩🏻‍⚕️</Text>
        </View>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Categories</Text>
          <TouchableOpacity onPress={() => onNavigate('doctors')}>
            <Text style={styles.seeAll}>See all</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.categories}>
          {[
            ['👩🏻‍⚕️', 'Doctors', 'doctors'],
            ['❤️', 'Favorites', 'favorites'],
            ['📅', 'Schedule', 'schedule'],
            ['💬', 'Messages', 'chat'],
          ].map(([emoji, title, screen]) => (
            <TouchableOpacity
              key={screen}
              style={styles.category}
              onPress={() => onNavigate(screen)}
            >
              <Text style={styles.categoryIcon}>{emoji}</Text>
              <Text style={styles.categoryText}>{title}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Top Doctors</Text>
          <TouchableOpacity onPress={() => onNavigate('doctors')}>
            <Text style={styles.seeAll}>See all</Text>
          </TouchableOpacity>
        </View>

        {doctors
          .filter(d => d.name.toLowerCase().includes(search.toLowerCase()))
          .map((doctor, index) => (
            <TouchableOpacity
              key={index}
              style={styles.doctorCard}
              onPress={() => onNavigate('doctorInfo')}
            >
              <Text style={styles.avatar}>{doctor.avatar}</Text>
              <View style={{ flex: 1 }}>
                <Text style={styles.doctorName}>{doctor.name}</Text>
                <Text style={styles.doctorSpecialty}>{doctor.specialty}</Text>
                <Text style={styles.rating}>⭐ {doctor.rating}  •  Available</Text>
              </View>
              <Text style={styles.arrow}>›</Text>
            </TouchableOpacity>
          ))}

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Currency Exchange</Text>
        </View>
        <CurrencyCard totalKzt={0} />

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>My Profile</Text>
          <TouchableOpacity onPress={() => onNavigate('profile')}>
            <Text style={styles.seeAll}>Open</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          style={styles.profileCard}
          onPress={() => onNavigate('profile')}
        >
          <Text style={styles.avatar}>👩🏻</Text>
          <View style={{ flex: 1 }}>
            <Text style={styles.doctorName}>Zhaniya Tazhieva</Text>
            <Text style={styles.doctorSpecialty}>View your personal information</Text>
          </View>
          <Text style={styles.arrow}>›</Text>
        </TouchableOpacity>

        <View style={{ height: 25 }} />
      </ScrollView>

      <View style={styles.bottomBar}>
        {[
          ['⌂', 'Home', 'home'],
          ['♡', 'Doctors', 'doctors'],
          ['▣', 'Schedule', 'schedule'],
          ['♙', 'Profile', 'profile'],
        ].map(([icon, label, screen]) => (
          <TouchableOpacity
            key={screen}
            style={styles.tab}
            onPress={() => onNavigate(screen)}
          >
            <Text style={styles.tabIcon}>{icon}</Text>
            <Text style={styles.tabText}>{label}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F7F8FC' },
  header: { padding: 22, paddingTop: 55, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  greeting: { fontSize: 23, fontWeight: 'bold', color: '#202B50' },
  subtitle: { color: '#929BB2', marginTop: 5 },
  iconButton: { backgroundColor: '#E9EEFF', padding: 12, borderRadius: 15 },
  icon: { fontSize: 20 },
  searchBox: { marginHorizontal: 20, backgroundColor: 'white', borderRadius: 14, paddingHorizontal: 15, flexDirection: 'row', alignItems: 'center', height: 48 },
  searchInput: { flex: 1, color: '#202B50' },
  banner: { margin: 20, marginTop: 22, backgroundColor: '#365FF5', borderRadius: 20, padding: 18, flexDirection: 'row', alignItems: 'center' },
  bannerTitle: { color: 'white', fontSize: 18, fontWeight: 'bold' },
  bannerText: { color: '#E0E7FF', marginTop: 7, fontSize: 12 },
  whiteButton: { backgroundColor: 'white', borderRadius: 10, padding: 11, alignSelf: 'flex-start', marginTop: 15 },
  blueText: { color: '#365FF5', fontWeight: 'bold', fontSize: 12 },
  sectionHeader: { marginHorizontal: 20, marginTop: 18, marginBottom: 13, flexDirection: 'row', justifyContent: 'space-between' },
  sectionTitle: { color: '#202B50', fontSize: 18, fontWeight: 'bold' },
  seeAll: { color: '#365FF5', fontWeight: '600' },
  categories: { flexDirection: 'row', justifyContent: 'space-around', marginHorizontal: 15 },
  category: { alignItems: 'center', backgroundColor: 'white', padding: 13, borderRadius: 15, width: '22%' },
  categoryIcon: { fontSize: 25 },
  categoryText: { color: '#46516F', fontSize: 11, marginTop: 7 },
  doctorCard: { marginHorizontal: 20, marginBottom: 11, padding: 13, backgroundColor: 'white', borderRadius: 16, flexDirection: 'row', alignItems: 'center' },
  avatar: { fontSize: 35, marginRight: 13 },
  doctorName: { color: '#202B50', fontSize: 14, fontWeight: 'bold' },
  doctorSpecialty: { color: '#929BB2', fontSize: 12, marginTop: 4 },
  rating: { color: '#5570C8', fontSize: 11, marginTop: 5 },
  arrow: { color: '#365FF5', fontSize: 28 },
  profileCard: { marginHorizontal: 20, backgroundColor: 'white', padding: 14, borderRadius: 16, flexDirection: 'row', alignItems: 'center' },
  bottomBar: { height: 68, backgroundColor: '#365FF5', flexDirection: 'row', justifyContent: 'space-around', alignItems: 'center', borderTopLeftRadius: 18, borderTopRightRadius: 18 },
  tab: { alignItems: 'center' },
  tabIcon: { color: 'white', fontSize: 22 },
  tabText: { color: 'white', fontSize: 10, marginTop: 3 },
});