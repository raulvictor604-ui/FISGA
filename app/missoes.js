import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { SafeAreaView, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function Missoes() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color="#FFF" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Missões Diárias</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        
        <View style={styles.infoBanner}>
          <Text style={styles.infoText}>Complete missões para ganhar emblemas exclusivos e subir no Ranking!</Text>
        </View>

        {/* MISSÃO 1 - EM ANDAMENTO */}
        <View style={styles.missionCard}>
          <View style={styles.missionHeader}>
            <View style={styles.iconBox}><Ionicons name="flash" size={24} color="#FBBF24" /></View>
            <View style={{ flex: 1, marginLeft: 15 }}>
              <Text style={styles.missionName}>Madrugador</Text>
              <Text style={styles.missionReward}>+50 pts</Text>
            </View>
          </View>
          <Text style={styles.missionDesc}>Faça uma captura antes das 07:00 da manhã.</Text>
          <View style={styles.progressRow}>
            <View style={styles.progressBarBg}><View style={[styles.progressBarFill, { width: '0%' }]} /></View>
            <Text style={styles.progressLabel}>0/1</Text>
          </View>
        </View>

        {/* MISSÃO 2 - QUASE LÁ */}
        <View style={styles.missionCard}>
          <View style={styles.missionHeader}>
            <View style={styles.iconBoxBlue}><Ionicons name="water" size={24} color="#38BDF8" /></View>
            <View style={{ flex: 1, marginLeft: 15 }}>
              <Text style={styles.missionName}>Mestre das Marés</Text>
              <Text style={styles.missionReward}>+100 pts</Text>
            </View>
          </View>
          <Text style={styles.missionDesc}>Registre 3 capturas em maré enchente esta semana.</Text>
          <View style={styles.progressRow}>
            <View style={styles.progressBarBg}><View style={[styles.progressBarFill, { width: '66%' }]} /></View>
            <Text style={styles.progressLabel}>2/3</Text>
          </View>
        </View>

        {/* MISSÃO 3 - CONCLUÍDA */}
        <View style={[styles.missionCard, { opacity: 0.6 }]}>
          <View style={styles.missionHeader}>
            <View style={styles.iconBoxGreen}><Ionicons name="checkmark-circle" size={24} color="#22C55E" /></View>
            <View style={{ flex: 1, marginLeft: 15 }}>
              <Text style={styles.missionName}>Variedade</Text>
              <Text style={styles.missionReward}>Concluída</Text>
            </View>
          </View>
          <Text style={styles.missionDesc}>Pesque duas espécies diferentes no mesmo dia.</Text>
          <View style={styles.progressRow}>
            <View style={styles.progressBarBg}><View style={[styles.progressBarFill, { width: '100%', backgroundColor: '#22C55E' }]} /></View>
            <Text style={styles.progressLabel}>2/2</Text>
          </View>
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
  infoBanner: { backgroundColor: '#1E293B', padding: 15, borderRadius: 12, marginBottom: 25, borderLeftWidth: 4, borderLeftColor: '#22C55E' },
  infoText: { color: '#94A3B8', fontSize: 14, lineHeight: 20 },
  missionCard: { backgroundColor: '#1E293B', borderRadius: 20, padding: 20, marginBottom: 15, borderWidth: 1, borderColor: '#334155' },
  missionHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 15 },
  iconBox: { width: 50, height: 50, borderRadius: 12, backgroundColor: 'rgba(251, 191, 36, 0.1)', justifyContent: 'center', alignItems: 'center' },
  iconBoxBlue: { width: 50, height: 50, borderRadius: 12, backgroundColor: 'rgba(56, 189, 248, 0.1)', justifyContent: 'center', alignItems: 'center' },
  iconBoxGreen: { width: 50, height: 50, borderRadius: 12, backgroundColor: 'rgba(34, 197, 94, 0.1)', justifyContent: 'center', alignItems: 'center' },
  missionName: { color: '#FFF', fontSize: 18, fontWeight: 'bold' },
  missionReward: { color: '#22C55E', fontSize: 14, fontWeight: 'bold' },
  missionDesc: { color: '#94A3B8', fontSize: 14, marginBottom: 20, lineHeight: 20 },
  progressRow: { flexDirection: 'row', alignItems: 'center' },
  progressBarBg: { flex: 1, height: 8, backgroundColor: '#334155', borderRadius: 4, marginRight: 15, overflow: 'hidden' },
  progressBarFill: { height: '100%', backgroundColor: '#38BDF8' },
  progressLabel: { color: '#FFF', fontSize: 12, fontWeight: 'bold' },
});