import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Image, SafeAreaView, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function Ranking() {
  const router = useRouter();
  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}><Ionicons name="arrow-back" size={24} color="#FFF" /></TouchableOpacity>
        <Text style={styles.headerTitle}>Ranking semanal</Text>
        <View style={{ width: 24 }} />
      </View>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        <View style={styles.tabsContainer}>
          <TouchableOpacity style={[styles.tabButton, styles.tabActive]}><Text style={[styles.tabText, styles.tabTextActive]}>Geral</Text></TouchableOpacity>
          <TouchableOpacity style={styles.tabButton}><Text style={styles.tabText}>Maior peixe</Text></TouchableOpacity>
          <TouchableOpacity style={styles.tabButton}><Text style={styles.tabText}>Mais espécies</Text></TouchableOpacity>
        </View>
        <View style={styles.podiumContainer}>
          <View style={[styles.podiumItem, { marginTop: 40 }]}>
            <View style={styles.avatarContainerSilver}><Text style={styles.positionBadgeSilver}>2</Text><Image source={{ uri: 'https://i.pravatar.cc/150?img=12' }} style={styles.podiumAvatar} /></View>
            <Text style={styles.podiumName}>João P.</Text>
            <Text style={styles.podiumScore}>15 capturas</Text>
          </View>
          <View style={styles.podiumItem}>
            <Ionicons name="crown" size={32} color="#FBBF24" style={{ marginBottom: -10, zIndex: 1 }} />
            <View style={styles.avatarContainerGold}><Text style={styles.positionBadgeGold}>1</Text><Image source={{ uri: 'https://i.pravatar.cc/150?img=11' }} style={styles.podiumAvatarGold} /></View>
            <Text style={styles.podiumNameGold}>Raul P.</Text>
            <Text style={styles.podiumScoreGold}>23 capturas</Text>
          </View>
          <View style={[styles.podiumItem, { marginTop: 50 }]}>
            <View style={styles.avatarContainerBronze}><Text style={styles.positionBadgeBronze}>3</Text><Image source={{ uri: 'https://i.pravatar.cc/150?img=13' }} style={styles.podiumAvatar} /></View>
            <Text style={styles.podiumName}>Lucas S.</Text>
            <Text style={styles.podiumScore}>12 capturas</Text>
          </View>
        </View>
        <View style={styles.listContainer}>
          <View style={styles.listItem}>
            <Text style={styles.listPosition}>4</Text>
            <Image source={{ uri: 'https://i.pravatar.cc/150?img=14' }} style={styles.listAvatar} />
            <Text style={styles.listName}>Rafael M.</Text>
            <Text style={styles.listScore}>11 capturas</Text>
          </View>
          <View style={styles.listItem}>
            <Text style={styles.listPosition}>5</Text>
            <Image source={{ uri: 'https://i.pravatar.cc/150?img=15' }} style={styles.listAvatar} />
            <Text style={styles.listName}>André L.</Text>
            <Text style={styles.listScore}>10 capturas</Text>
          </View>
          <View style={styles.listItem}>
            <Text style={styles.listPosition}>6</Text>
            <Image source={{ uri: 'https://i.pravatar.cc/150?img=16' }} style={styles.listAvatar} />
            <Text style={styles.listName}>Carlos H.</Text>
            <Text style={styles.listScore}>9 capturas</Text>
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
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 20, marginBottom: 10, paddingHorizontal: 20 },
  headerTitle: { color: '#FFF', fontSize: 18, fontWeight: 'bold' },
  tabsContainer: { flexDirection: 'row', backgroundColor: '#1E293B', borderRadius: 20, padding: 5, marginVertical: 20 },
  tabButton: { flex: 1, paddingVertical: 10, alignItems: 'center', borderRadius: 15 },
  tabActive: { backgroundColor: '#064E3B' },
  tabText: { color: '#94A3B8', fontSize: 14, fontWeight: '600' },
  tabTextActive: { color: '#22C55E' },
  podiumContainer: { flexDirection: 'row', justifyContent: 'center', alignItems: 'flex-start', marginBottom: 30 },
  podiumItem: { alignItems: 'center', width: '30%' },
  podiumAvatar: { width: 60, height: 60, borderRadius: 30 },
  podiumAvatarGold: { width: 80, height: 80, borderRadius: 40 },
  avatarContainerGold: { borderWidth: 3, borderColor: '#FBBF24', borderRadius: 50, padding: 3 },
  avatarContainerSilver: { borderWidth: 3, borderColor: '#94A3B8', borderRadius: 40, padding: 3 },
  avatarContainerBronze: { borderWidth: 3, borderColor: '#B45309', borderRadius: 40, padding: 3 },
  positionBadgeGold: { position: 'absolute', bottom: -10, alignSelf: 'center', backgroundColor: '#FBBF24', color: '#000', width: 22, height: 22, textAlign: 'center', lineHeight: 22, borderRadius: 11, fontWeight: 'bold', overflow: 'hidden', zIndex: 10 },
  positionBadgeSilver: { position: 'absolute', bottom: -10, alignSelf: 'center', backgroundColor: '#94A3B8', color: '#000', width: 22, height: 22, textAlign: 'center', lineHeight: 22, borderRadius: 11, fontWeight: 'bold', overflow: 'hidden', zIndex: 10 },
  positionBadgeBronze: { position: 'absolute', bottom: -10, alignSelf: 'center', backgroundColor: '#B45309', color: '#FFF', width: 22, height: 22, textAlign: 'center', lineHeight: 22, borderRadius: 11, fontWeight: 'bold', overflow: 'hidden', zIndex: 10 },
  podiumName: { color: '#FFF', fontSize: 13, fontWeight: 'bold', marginTop: 15 },
  podiumScore: { color: '#94A3B8', fontSize: 11 },
  podiumNameGold: { color: '#FBBF24', fontSize: 15, fontWeight: 'bold', marginTop: 15 },
  podiumScoreGold: { color: '#FFF', fontSize: 13, fontWeight: 'bold' },
  listContainer: { backgroundColor: '#1E293B', borderRadius: 20, padding: 10 },
  listItem: { flexDirection: 'row', alignItems: 'center', paddingVertical: 15, borderBottomWidth: 1, borderBottomColor: '#334155' },
  listPosition: { color: '#94A3B8', fontSize: 16, fontWeight: 'bold', width: 30, textAlign: 'center' },
  listAvatar: { width: 40, height: 40, borderRadius: 20, marginHorizontal: 10 },
  listName: { flex: 1, color: '#FFF', fontSize: 15, fontWeight: '600' },
  listScore: { color: '#FFF', fontSize: 14, fontWeight: 'bold' },
});