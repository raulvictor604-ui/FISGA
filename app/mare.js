import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { SafeAreaView, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function Mare() {
  const router = useRouter();
  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}><Ionicons name="arrow-back" size={24} color="#FFF" /></TouchableOpacity>
        <Text style={styles.headerTitle}>Tábua de Marés</Text>
        <View style={{ width: 24 }} />
      </View>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        <View style={styles.mainInfo}>
          <Text style={styles.location}>Itajaí, SC</Text>
          <Text style={styles.currentHeight}>1.2m</Text>
          <Text style={styles.status}>Maré enchendo</Text>
        </View>

        {/* GRÁFICO SIMULADO */}
        <View style={styles.chartCard}>
          <Text style={styles.chartTitle}>Variação hoje</Text>
          <View style={styles.chartPlaceholder}>
             <View style={[styles.bar, {height: '40%'}]} />
             <View style={[styles.bar, {height: '60%'}]} />
             <View style={[styles.bar, {height: '85%', backgroundColor: '#22C55E'}]} />
             <View style={[styles.bar, {height: '70%'}]} />
             <View style={[styles.bar, {height: '45%'}]} />
             <View style={[styles.bar, {height: '30%'}]} />
          </View>
          <View style={styles.timeLabels}>
            <Text style={styles.timeText}>06:00</Text>
            <Text style={styles.timeText}>12:00</Text>
            <Text style={styles.timeText}>18:00</Text>
          </View>
        </View>

        {/* LISTA DE EVENTOS */}
        <View style={styles.listCard}>
          <View style={styles.listItem}><Text style={styles.listLabel}>Baixamar</Text><Text style={styles.listValue}>0.2m às 04:15</Text></View>
          <View style={styles.listItem}><Text style={styles.listLabel}>Preamar</Text><Text style={styles.listValue}>1.4m às 10:30</Text></View>
          <View style={styles.listItem}><Text style={styles.listLabel}>Baixamar</Text><Text style={styles.listValue}>0.3m às 16:45</Text></View>
          <View style={styles.listItem}><Text style={styles.listLabel}>Preamar</Text><Text style={styles.listValue}>1.3m às 22:50</Text></View>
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
  mainInfo: { alignItems: 'center', marginVertical: 30 },
  location: { color: '#94A3B8', fontSize: 16 },
  currentHeight: { color: '#FFF', fontSize: 64, fontWeight: 'bold' },
  status: { color: '#22C55E', fontSize: 18, fontWeight: '600' },
  chartCard: { backgroundColor: '#1E293B', borderRadius: 20, padding: 20, marginBottom: 20 },
  chartTitle: { color: '#94A3B8', fontSize: 14, marginBottom: 20 },
  chartPlaceholder: { height: 120, flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-between' },
  bar: { width: '12%', backgroundColor: '#334155', borderRadius: 5 },
  timeLabels: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 10 },
  timeText: { color: '#64748B', fontSize: 12 },
  listCard: { backgroundColor: '#1E293B', borderRadius: 20, padding: 10 },
  listItem: { flexDirection: 'row', justifyContent: 'space-between', padding: 15, borderBottomWidth: 1, borderBottomColor: '#334155' },
  listLabel: { color: '#FFF', fontSize: 16 },
  listValue: { color: '#94A3B8', fontSize: 16 },
});