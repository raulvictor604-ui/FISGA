import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Image, SafeAreaView, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function Perfil() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        
        {/* CABEÇALHO REVISADO */}
        <View style={styles.headerCard}>
          <View style={styles.headerTop}>
            <View style={styles.avatarWrapper}>
              <Image source={{ uri: 'https://i.pravatar.cc/150?img=11' }} style={styles.avatar} />
              <View style={styles.levelBadge}>
                <Text style={styles.levelBadgeText}>Lvl 14</Text>
              </View>
            </View>
            
            <View style={styles.userInfo}>
              <Text style={styles.userName}>Raul Pescador</Text>
              <View style={styles.titleBadge}>
                <Text style={styles.titleText}>MESTRE DO MAR</Text>
              </View>
            </View>

            {/* ENGRENAGEM AGORA ABRE CONFIGURAÇÕES */}
            <TouchableOpacity onPress={() => router.push('/configuracoes')} style={styles.settingsButton}>
              <Ionicons name="settings-outline" size={26} color="#94A3B8" />
            </TouchableOpacity>
          </View>

          <View style={styles.xpSection}>
            <View style={styles.xpHeader}>
              <Text style={styles.xpLabel}>Experiência (XP)</Text>
              <Text style={styles.xpValue}>2.450 / 3.000</Text>
            </View>
            <View style={styles.xpBarBg}>
              <View style={[styles.xpBarFill, { width: '80%' }]} />
            </View>
          </View>
        </View>

        {/* BOTÕES DE NAVEGAÇÃO */}
        <View style={styles.testButtonsRow}>
          <TouchableOpacity onPress={() => router.push('/ranking')} style={styles.testButton}>
            <Ionicons name="trophy-outline" size={18} color="#FFF" />
            <Text style={styles.testButtonText}>Ranking</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => router.push('/premium')} style={[styles.testButton, {backgroundColor: '#78350F'}]}>
            <Ionicons name="star" size={18} color="#FBBF24" />
            <Text style={styles.testButtonText}>Assinar</Text>
          </TouchableOpacity>
        </View>

        {/* ESTATÍSTICAS */}
        <View style={styles.statsContainer}>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>78</Text>
            <Text style={styles.statLabel}>Capturas</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>12</Text>
            <Text style={styles.statLabel}>Espécies</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>8.7kg</Text>
            <Text style={styles.statLabel}>Recorde</Text>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Últimas Capturas</Text>
          <View style={styles.galleryGrid}>
            <Image source={{ uri: 'https://picsum.photos/id/10/100/100' }} style={styles.galleryImage} />
            <Image source={{ uri: 'https://picsum.photos/id/11/100/100' }} style={styles.galleryImage} />
            <Image source={{ uri: 'https://picsum.photos/id/12/100/100' }} style={styles.galleryImage} />
          </View>
        </View>

        <View style={{ height: 40 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#0F172A' },
  container: { flex: 1, paddingHorizontal: 20 },
  headerCard: { backgroundColor: '#1E293B', borderRadius: 25, padding: 20, marginTop: 20, marginBottom: 15, borderWidth: 1, borderColor: '#334155' },
  headerTop: { flexDirection: 'row', alignItems: 'center' },
  avatarWrapper: { position: 'relative' },
  avatar: { width: 80, height: 80, borderRadius: 40, borderWidth: 3, borderColor: '#22C55E' },
  levelBadge: { position: 'absolute', bottom: -5, right: -5, backgroundColor: '#22C55E', paddingHorizontal: 8, paddingVertical: 2, borderRadius: 10, borderWidth: 2, borderColor: '#1E293B' },
  levelBadgeText: { color: '#FFF', fontSize: 10, fontWeight: 'bold' },
  userInfo: { flex: 1, marginLeft: 20 },
  userName: { color: '#FFF', fontSize: 22, fontWeight: 'bold' },
  titleBadge: { backgroundColor: 'rgba(34, 197, 94, 0.1)', alignSelf: 'flex-start', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 6, marginTop: 8 },
  titleText: { color: '#22C55E', fontSize: 11, fontWeight: 'bold', letterSpacing: 1 },
  settingsButton: { padding: 5 },
  xpSection: { marginTop: 25 },
  xpHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 },
  xpLabel: { color: '#94A3B8', fontSize: 12 },
  xpValue: { color: '#FFF', fontSize: 12, fontWeight: 'bold' },
  xpBarBg: { height: 10, backgroundColor: '#0F172A', borderRadius: 5, overflow: 'hidden' },
  xpBarFill: { height: '100%', backgroundColor: '#22C55E' },
  testButtonsRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 25 },
  testButton: { backgroundColor: '#334155', flex: 0.48, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingVertical: 12, borderRadius: 15 },
  testButtonText: { color: '#FFF', fontWeight: 'bold', marginLeft: 8, fontSize: 14 },
  statsContainer: { flexDirection: 'row', justifyContent: 'space-between', backgroundColor: '#1E293B', borderRadius: 20, padding: 20, marginBottom: 25 },
  statItem: { alignItems: 'center', flex: 1 },
  statNumber: { color: '#FFF', fontSize: 20, fontWeight: 'bold' },
  statLabel: { color: '#94A3B8', fontSize: 11, marginTop: 4 },
  statDivider: { width: 1, backgroundColor: '#334155', height: '100%' },
  section: { marginBottom: 25 },
  sectionTitle: { color: '#FFF', fontSize: 16, fontWeight: 'bold', marginBottom: 15 },
  galleryGrid: { flexDirection: 'row', justifyContent: 'space-between' },
  galleryImage: { width: '31%', height: 100, borderRadius: 12, backgroundColor: '#334155' },
});