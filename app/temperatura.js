import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { SafeAreaView, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function Temperatura() {
  const router = useRouter();
  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}><Ionicons name="arrow-back" size={24} color="#FFF" /></TouchableOpacity>
        <Text style={styles.headerTitle}>Clima e Temperatura</Text>
        <View style={{ width: 24 }} />
      </View>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        <View style={styles.heroSection}>
          <Ionicons name="sunny" size={80} color="#FBBF24" />
          <Text style={styles.currentTemp}>24°C</Text>
          <Text style={styles.condition}>Céu Limpo</Text>
          <Text style={styles.feelsLike}>Sensação térmica: 26°C</Text>
        </View>

        <View style={styles.detailsGrid}>
          <View style={styles.detailBox}>
            <Text style={styles.detailLabel}>Umidade</Text>
            <Text style={styles.detailValue}>65%</Text>
          </View>
          <View style={styles.detailBox}>
            <Text style={styles.detailLabel}>Prob. Chuva</Text>
            <Text style={styles.detailValue}>10%</Text>
          </View>
          <View style={styles.detailBox}>
            <Text style={styles.detailLabel}>Pressão</Text>
            <Text style={styles.detailValue}>1015 hPa</Text>
          </View>
          <View style={styles.detailBox}>
            <Text style={styles.detailLabel}>Visibilidade</Text>
            <Text style={styles.detailValue}>10 km</Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Previsão por hora</Text>
        <View style={styles.forecastCard}>
          {[
            { hora: '14:00', temp: '24°', icon: 'sunny' },
            { hora: '16:00', temp: '23°', icon: 'partly-sunny' },
            { hora: '18:00', temp: '21°', icon: 'cloudy-night' },
            { hora: '20:00', temp: '19°', icon: 'moon' },
          ].map((item, index) => (
            <View key={index} style={styles.forecastItem}>
              <Text style={styles.forecastHour}>{item.hora}</Text>
              <Ionicons name={item.icon} size={24} color="#FFF" />
              <Text style={styles.forecastTemp}>{item.temp}</Text>
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#0F172A' },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 20 },
  headerTitle: { color: '#FFF', fontSize: 18, fontWeight: 'bold' },
  container: { flex: 1, paddingHorizontal: 20 },
  heroSection: { alignItems: 'center', marginVertical: 30 },
  currentTemp: { color: '#FFF', fontSize: 72, fontWeight: 'bold' },
  condition: { color: '#FFF', fontSize: 24, fontWeight: '600' },
  feelsLike: { color: '#94A3B8', fontSize: 16, marginTop: 5 },
  detailsGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', marginBottom: 30 },
  detailBox: { backgroundColor: '#1E293B', width: '48%', padding: 15, borderRadius: 15, marginBottom: 15, alignItems: 'center' },
  detailLabel: { color: '#94A3B8', fontSize: 12, marginBottom: 5 },
  detailValue: { color: '#FFF', fontSize: 18, fontWeight: 'bold' },
  sectionTitle: { color: '#FFF', fontSize: 16, fontWeight: 'bold', marginBottom: 15 },
  forecastCard: { backgroundColor: '#1E293B', borderRadius: 20, padding: 20, flexDirection: 'row', justifyContent: 'space-between' },
  forecastItem: { alignItems: 'center' },
  forecastHour: { color: '#94A3B8', fontSize: 12, marginBottom: 10 },
  forecastTemp: { color: '#FFF', fontSize: 16, fontWeight: 'bold', marginTop: 10 },
});
