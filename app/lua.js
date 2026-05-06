import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { SafeAreaView, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function Lua() {
  const router = useRouter();
  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}><Ionicons name="arrow-back" size={24} color="#FFF" /></TouchableOpacity>
        <Text style={styles.headerTitle}>Fases da Lua</Text>
        <View style={{ width: 24 }} />
      </View>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        <View style={styles.moonHero}>
           <View style={styles.moonGraphic}>
              <View style={styles.moonShadow} />
           </View>
           <Text style={styles.moonPhaseName}>Lua Crescente</Text>
           <Text style={styles.moonPercentage}>52% visível</Text>
        </View>

        <View style={styles.infoGrid}>
          <View style={styles.infoBox}><Text style={styles.infoLabel}>Nascer da Lua</Text><Text style={styles.infoValue}>10:14</Text></View>
          <View style={styles.infoBox}><Text style={styles.infoLabel}>Ocaso da Lua</Text><Text style={styles.infoValue}>23:45</Text></View>
        </View>

        <Text style={styles.sectionTitle}>Próximas fases</Text>
        <View style={styles.calendarCard}>
           <View style={styles.calendarItem}><Text style={styles.calDate}>12 Mai</Text><Ionicons name="moon" size={24} color="#FFF" /><Text style={styles.calName}>Cheia</Text></View>
           <View style={styles.calendarItem}><Text style={styles.calDate}>19 Mai</Text><Ionicons name="moon-outline" size={24} color="#94A3B8" /><Text style={styles.calName}>Minguante</Text></View>
           <View style={styles.calendarItem}><Text style={styles.calDate}>27 Mai</Text><Ionicons name="sunny-outline" size={24} color="#334155" /><Text style={styles.calName}>Nova</Text></View>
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
  moonHero: { alignItems: 'center', marginVertical: 40 },
  moonGraphic: { width: 120, height: 120, borderRadius: 60, backgroundColor: '#FBBF24', overflow: 'hidden', justifyContent: 'center' },
  moonShadow: { width: '60%', height: '100%', backgroundColor: '#0F172A', opacity: 0.8 },
  moonPhaseName: { color: '#FFF', fontSize: 24, fontWeight: 'bold', marginTop: 20 },
  moonPercentage: { color: '#22C55E', fontSize: 16, marginTop: 5 },
  infoGrid: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 30 },
  infoBox: { backgroundColor: '#1E293B', width: '48%', padding: 20, borderRadius: 15, alignItems: 'center' },
  infoLabel: { color: '#94A3B8', fontSize: 12, marginBottom: 5 },
  infoValue: { color: '#FFF', fontSize: 18, fontWeight: 'bold' },
  sectionTitle: { color: '#FFF', fontSize: 16, fontWeight: 'bold', marginBottom: 15 },
  calendarCard: { backgroundColor: '#1E293B', borderRadius: 20, padding: 10 },
  calendarItem: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 15, borderBottomWidth: 1, borderBottomColor: '#334155' },
  calDate: { color: '#94A3B8', fontSize: 14, width: 60 },
  calName: { color: '#FFF', fontSize: 14, width: 80, textAlign: 'right' },
});