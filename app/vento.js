import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { SafeAreaView, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function Vento() {
  const router = useRouter();
  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}><Ionicons name="arrow-back" size={24} color="#FFF" /></TouchableOpacity>
        <Text style={styles.headerTitle}>Condições do Vento</Text>
        <View style={{ width: 24 }} />
      </View>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        <View style={styles.heroSection}>
          <View style={styles.compassContainer}>
            <Ionicons name="navigate" size={80} color="#22C55E" style={{ transform: [{ rotate: '45deg' }] }} />
          </View>
          <Text style={styles.currentSpeed}>18 km/h</Text>
          <Text style={styles.direction}>Noroeste (NW)</Text>
        </View>

        <View style={styles.statsRow}>
          <View style={styles.statBox}>
            <Text style={styles.statLabel}>Rajadas</Text>
            <Text style={styles.statValue}>26 km/h</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statLabel}>Escala Beaufort</Text>
            <Text style={styles.statValue}>3 - Brisa leve</Text>
          </View>
        </View>

        <View style={styles.chartCard}>
          <Text style={styles.chartTitle}>Intensidade nas próximas horas</Text>
          <View style={styles.chartPlaceholder}>
             {[12, 18, 22, 26, 20, 15].map((h, i) => (
               <View key={i} style={[styles.bar, { height: h * 4 }]} />
             ))}
          </View>
          <View style={styles.timeLabels}>
            <Text style={styles.timeText}>14:00</Text>
            <Text style={styles.timeText}>17:00</Text>
            <Text style={styles.timeText}>20:00</Text>
          </View>
        </View>

        <View style={styles.alertCard}>
          <Ionicons name="information-circle" size={24} color="#38BDF8" />
          <Text style={styles.alertText}>Condições favoráveis para navegação costeira até às 18:00.</Text>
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
  compassContainer: { width: 150, height: 150, borderRadius: 75, borderWeight: 2, borderColor: '#334155', backgroundColor: '#1E293B', justifyContent: 'center', alignItems: 'center', marginBottom: 20 },
  currentSpeed: { color: '#FFF', fontSize: 56, fontWeight: 'bold' },
  direction: { color: '#22C55E', fontSize: 18, fontWeight: '600' },
  statsRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 25 },
  statBox: { backgroundColor: '#1E293B', width: '48%', padding: 20, borderRadius: 15, alignItems: 'center' },
  statLabel: { color: '#94A3B8', fontSize: 12, marginBottom: 5 },
  statValue: { color: '#FFF', fontSize: 18, fontWeight: 'bold' },
  chartCard: { backgroundColor: '#1E293B', borderRadius: 20, padding: 20, marginBottom: 20 },
  chartTitle: { color: '#94A3B8', fontSize: 14, marginBottom: 20 },
  chartPlaceholder: { height: 120, flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-between', paddingHorizontal: 10 },
  bar: { width: '10%', backgroundColor: '#22C55E', borderRadius: 5, opacity: 0.8 },
  timeLabels: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 10 },
  timeText: { color: '#64748B', fontSize: 12 },
  alertCard: { backgroundColor: '#0C4A6E', padding: 15, borderRadius: 15, flexDirection: 'row', alignItems: 'center' },
  alertText: { color: '#38BDF8', fontSize: 14, marginLeft: 10, flex: 1 }
});