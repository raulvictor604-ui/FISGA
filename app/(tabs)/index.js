import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Image, SafeAreaView, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function Home() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        
        {/* CABEÇALHO */}
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Bom dia,</Text>
            <Text style={styles.userName}>Raul 👋</Text>
            <View style={styles.locationContainer}>
              <Ionicons name="location-outline" size={14} color="#94A3B8" />
              <Text style={styles.locationText}>Itajaí, SC</Text>
            </View>
          </View>
          <View style={styles.headerIcons}>
            <TouchableOpacity onPress={() => router.push('/notificacoes')}>
              <Ionicons name="notifications-outline" size={24} color="#FFF" style={styles.bellIcon} />
              <View style={styles.bellBadge} />
            </TouchableOpacity>
            
            {/* FOTO DE PERFIL CLICÁVEL QUE ABRE A ABA PERFIL */}
            <TouchableOpacity onPress={() => router.push('/perfil')}>
              <Image source={{ uri: 'https://i.pravatar.cc/150?img=11' }} style={styles.avatar} />
            </TouchableOpacity>
          </View>
        </View>

        {/* CARD DE ATIVIDADE DE PEIXE */}
        <View style={styles.activityCard}>
          <Text style={styles.activityTitle}>ATIVIDADE DE PEIXE</Text>
          <View style={styles.scoreRow}>
            <View>
              <View style={styles.scoreNumberContainer}>
                <Text style={styles.scoreNumber}>78</Text>
                <Text style={styles.scoreMax}>/100</Text>
              </View>
              <Text style={styles.scoreStatus}>Alta atividade</Text>
            </View>
            <View style={styles.gaugePlaceholder} />
          </View>
          <View style={styles.divider} />
          <View style={styles.timeRow}>
            <Text style={styles.timeLabel}>Melhor horário</Text>
            <Text style={styles.timeValue}>17:30 - 19:00</Text>
          </View>
        </View>

        {/* GRID DE CLIMA (Tudo clicável!) */}
        <View style={styles.gridContainer}>
          <View style={styles.gridRow}>
            <TouchableOpacity onPress={() => router.push('/temperatura')} style={styles.smallCard}>
              <Ionicons name="thermometer-outline" size={24} color="#38BDF8" />
              <Text style={styles.smallValue}>24°C</Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={() => router.push('/vento')} style={styles.smallCard}>
              <Ionicons name="leaf-outline" size={24} color="#38BDF8" />
              <Text style={styles.smallValue}>18 km/h</Text>
            </TouchableOpacity>
          </View>
          
          <View style={styles.gridRow}>
            <TouchableOpacity onPress={() => router.push('/mare')} style={styles.smallCard}>
               <Ionicons name="water-outline" size={24} color="#38BDF8" />
               <Text style={styles.smallValue}>Maré: 1.2m</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => router.push('/lua')} style={styles.smallCard}>
               <Ionicons name="moon-outline" size={24} color="#FBBF24" />
               <Text style={styles.smallValue}>Lua: 52%</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* BANNER DE AVISO */}
        <View style={styles.alertBanner}>
          <Ionicons name="star" size={24} color="#22C55E" style={styles.alertIcon} />
          <Text style={styles.alertText}>
            Agora é um ótimo horário para <Text style={styles.alertTextBold}>pescar robalo e corvina!</Text>
          </Text>
        </View>

        {/* ÚLTIMAS CAPTURAS */}
        <View style={styles.catchesSection}>
          <View style={styles.catchesHeader}>
            <Text style={styles.catchesTitle}>ÚLTIMAS CAPTURAS</Text>
            <TouchableOpacity><Text style={styles.seeAllText}>Ver todas</Text></TouchableOpacity>
          </View>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.carousel}>
            <Image source={{ uri: 'https://picsum.photos/id/28/200/150' }} style={styles.catchImage} />
            <Image source={{ uri: 'https://picsum.photos/id/16/200/150' }} style={styles.catchImage} />
            <Image source={{ uri: 'https://picsum.photos/id/13/200/150' }} style={styles.catchImage} />
          </ScrollView>
        </View>

        <View style={{ height: 40 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#0F172A' },
  container: { flex: 1, paddingHorizontal: 20 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 20, marginBottom: 25 },
  greeting: { color: '#94A3B8', fontSize: 16 },
  userName: { color: '#FFF', fontSize: 28, fontWeight: 'bold' },
  locationContainer: { flexDirection: 'row', alignItems: 'center', marginTop: 4 },
  locationText: { color: '#94A3B8', fontSize: 14, marginLeft: 4 },
  headerIcons: { flexDirection: 'row', alignItems: 'center' },
  bellIcon: { marginRight: 15 },
  bellBadge: { width: 10, height: 10, borderRadius: 5, backgroundColor: '#22C55E', position: 'absolute', right: 15, top: 0, borderWidth: 2, borderColor: '#0F172A' },
  avatar: { width: 50, height: 50, borderRadius: 25, borderWidth: 2, borderColor: '#22C55E' },
  activityCard: { backgroundColor: '#1E293B', borderRadius: 20, padding: 20 },
  activityTitle: { color: '#94A3B8', fontSize: 12, fontWeight: 'bold', letterSpacing: 1, marginBottom: 10 },
  scoreRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  scoreNumberContainer: { flexDirection: 'row', alignItems: 'baseline' },
  scoreNumber: { color: '#22C55E', fontSize: 52, fontWeight: 'bold' },
  scoreMax: { color: '#94A3B8', fontSize: 16, marginLeft: 4 },
  scoreStatus: { color: '#22C55E', fontSize: 14, fontWeight: '600' },
  gaugePlaceholder: { width: 80, height: 40, borderTopLeftRadius: 40, borderTopRightRadius: 40, borderWidth: 8, borderColor: '#22C55E', borderBottomWidth: 0 },
  divider: { height: 1, backgroundColor: '#334155', marginVertical: 15 },
  timeRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  timeLabel: { color: '#94A3B8', fontSize: 14 },
  timeValue: { color: '#F59E0B', fontSize: 16, fontWeight: 'bold' },
  gridContainer: { marginTop: 15 },
  gridRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 15 },
  smallCard: { backgroundColor: '#1E293B', borderRadius: 15, padding: 15, width: '48%', flexDirection: 'row', alignItems: 'center' },
  smallValue: { color: '#FFF', marginLeft: 10, fontWeight: 'bold', fontSize: 14 },
  alertBanner: { backgroundColor: '#064E3B', borderRadius: 15, padding: 15, flexDirection: 'row', alignItems: 'center', marginTop: 5, borderWidth: 1, borderColor: '#047857' },
  alertIcon: { marginRight: 10 },
  alertText: { color: '#D1FAE5', fontSize: 14, flex: 1, lineHeight: 20 },
  alertTextBold: { color: '#34D399', fontWeight: 'bold' },
  catchesSection: { marginTop: 25 },
  catchesHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 15 },
  catchesTitle: { color: '#94A3B8', fontSize: 12, fontWeight: 'bold', letterSpacing: 1 },
  seeAllText: { color: '#38BDF8', fontSize: 14, fontWeight: '600' },
  carousel: { flexDirection: 'row' },
  catchImage: { width: 110, height: 80, borderRadius: 10, marginRight: 12, backgroundColor: '#334155' },
});