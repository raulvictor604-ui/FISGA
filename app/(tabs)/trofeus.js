import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { SafeAreaView, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function Trofeus() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Troféus</Text>
        </View>

        <View style={styles.tabContainer}>
          <TouchableOpacity style={[styles.tabButton, styles.tabActive]}>
            <Text style={[styles.tabText, styles.tabTextActive]}>Conquistas</Text>
          </TouchableOpacity>
          {/* BOTÃO QUE ABRE AS MISSÕES */}
          <TouchableOpacity onPress={() => router.push('/missoes')} style={styles.tabButton}>
            <Text style={styles.tabText}>Missões</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.grid}>
          <View style={styles.badgeCard}>
            <View style={styles.iconContainerDefault}><Ionicons name="fish" size={32} color="#FFF" /></View>
            <Text style={styles.badgeTitle}>Primeiro peixe</Text>
            <Text style={styles.badgeStatusText}>Conquistado</Text>
          </View>

          <View style={styles.badgeCard}>
            <View style={styles.iconContainerGreen}><Text style={styles.iconTextBig}>10</Text></View>
            <Text style={styles.badgeTitle}>10 capturas</Text>
            <Text style={styles.badgeStatusText}>Conquistado</Text>
          </View>

          <View style={styles.badgeCardLocked}>
            <View style={styles.iconContainerLocked}><Ionicons name="lock-closed" size={24} color="#94A3B8" /></View>
            <Text style={styles.badgeTitleLocked}>Peixe de 10kg</Text>
            <Text style={styles.badgeProgressText}>0/1</Text>
          </View>
        </View>

        <View style={styles.progressContainer}>
          <View style={styles.progressHeader}>
            <Text style={styles.progressTitle}>Progresso geral</Text>
            <Text style={styles.progressValues}>17 / 40</Text>
          </View>
          <View style={styles.progressBarBackground}><View style={styles.progressBarFill} /></View>
        </View>

        <View style={{ height: 40 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#0F172A' },
  container: { flex: 1, paddingHorizontal: 20 },
  header: { alignItems: 'center', marginTop: 20, marginBottom: 20 },
  headerTitle: { color: '#FFF', fontSize: 18, fontWeight: 'bold' },
  tabContainer: { flexDirection: 'row', borderBottomWidth: 1, borderBottomColor: '#334155', marginBottom: 25 },
  tabButton: { flex: 1, paddingVertical: 15, alignItems: 'center' },
  tabActive: { borderBottomWidth: 2, borderBottomColor: '#22C55E' },
  tabText: { color: '#94A3B8', fontSize: 16, fontWeight: '600' },
  tabTextActive: { color: '#22C55E' },
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  badgeCard: { width: '48%', backgroundColor: '#1E293B', borderRadius: 15, padding: 15, alignItems: 'center', marginBottom: 15 },
  iconContainerDefault: { width: 60, height: 60, borderRadius: 15, backgroundColor: '#334155', justifyContent: 'center', alignItems: 'center', marginBottom: 10 },
  iconContainerGreen: { width: 60, height: 60, borderRadius: 15, backgroundColor: '#064E3B', borderWidth: 2, borderColor: '#22C55E', justifyContent: 'center', alignItems: 'center', marginBottom: 10 },
  iconTextBig: { color: '#FFF', fontSize: 20, fontWeight: 'bold' },
  badgeTitle: { color: '#FFF', fontSize: 14, fontWeight: 'bold', textAlign: 'center' },
  badgeStatusText: { color: '#22C55E', fontSize: 12, fontWeight: '600', marginTop: 5 },
  badgeCardLocked: { width: '48%', backgroundColor: '#0F172A', borderRadius: 15, padding: 15, alignItems: 'center', marginBottom: 15, borderWidth: 1, borderColor: '#1E293B' },
  iconContainerLocked: { width: 60, height: 60, borderRadius: 15, backgroundColor: '#1E293B', justifyContent: 'center', alignItems: 'center', marginBottom: 10 },
  badgeTitleLocked: { color: '#94A3B8', fontSize: 14, fontWeight: 'bold', textAlign: 'center' },
  badgeProgressText: { color: '#64748B', fontSize: 12, fontWeight: '600', marginTop: 5 },
  progressContainer: { marginTop: 10, backgroundColor: '#1E293B', padding: 20, borderRadius: 15 },
  progressHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 },
  progressTitle: { color: '#94A3B8', fontSize: 14 },
  progressValues: { color: '#FFF', fontSize: 14, fontWeight: 'bold' },
  progressBarBackground: { height: 8, backgroundColor: '#334155', borderRadius: 4 },
  progressBarFill: { width: '42.5%', height: '100%', backgroundColor: '#22C55E' },
});