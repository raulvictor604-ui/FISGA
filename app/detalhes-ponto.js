import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Image, SafeAreaView, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function DetalhesPonto() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="#FFF" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Detalhes do Ponto</Text>
        <TouchableOpacity>
          <Ionicons name="share-social-outline" size={24} color="#FFF" />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        
        {/* BANNER DO PONTO */}
        <Image 
          source={{ uri: 'https://picsum.photos/id/124/500/300' }} 
          style={styles.spotImage} 
        />

        <View style={styles.content}>
          <View style={styles.titleRow}>
            <View>
              <Text style={styles.spotName}>Molhes de Itajaí</Text>
              <Text style={styles.spotType}>Pesca de Arremesso / Costeira</Text>
            </View>
            <View style={styles.ratingBox}>
              <Ionicons name="star" size={16} color="#FBBF24" />
              <Text style={styles.ratingText}>4.8</Text>
            </View>
          </View>

          {/* ESTATÍSTICAS DO PONTO */}
          <View style={styles.statsRow}>
            <View style={styles.statItem}>
              <Ionicons name="fish-outline" size={20} color="#38BDF8" />
              <Text style={styles.statValue}>+250</Text>
              <Text style={styles.statLabel}>Capturas</Text>
            </View>
            <View style={styles.statItem}>
              <Ionicons name="people-outline" size={20} color="#38BDF8" />
              <Text style={styles.statValue}>42</Text>
              <Text style={styles.statLabel}>Pescadores</Text>
            </View>
            <View style={styles.statItem}>
              <Ionicons name="trophy-outline" size={20} color="#38BDF8" />
              <Text style={styles.statValue}>Robalo</Text>
              <Text style={styles.statLabel}>Principal</Text>
            </View>
          </View>

          <Text style={styles.sectionTitle}>Sobre este local</Text>
          <Text style={styles.description}>
            Ponto clássico da região, excelente para pesca de Robalo e Corvina. 
            Melhor época durante a maré enchente com iscas artificiais de fundo. 
            Cuidado com as pedras escorregadias em dias de chuva.
          </Text>

          {/* BOTÃO DE ROTA */}
          <TouchableOpacity style={styles.routeButton}>
            <Ionicons name="navigate" size={20} color="#FFF" />
            <Text style={styles.routeButtonText}>Como chegar (GPS)</Text>
          </TouchableOpacity>

          <Text style={styles.sectionTitle}>Capturas recentes no local</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.recentCatches}>
            <Image source={{ uri: 'https://picsum.photos/id/13/150/150' }} style={styles.catchPhoto} />
            <Image source={{ uri: 'https://picsum.photos/id/14/150/150' }} style={styles.catchPhoto} />
            <Image source={{ uri: 'https://picsum.photos/id/15/150/150' }} style={styles.catchPhoto} />
            <Image source={{ uri: 'https://picsum.photos/id/16/150/150' }} style={styles.catchPhoto} />
          </ScrollView>
        </View>

        <View style={{ height: 40 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#0F172A' },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 20, backgroundColor: '#1E293B' },
  headerTitle: { color: '#FFF', fontSize: 18, fontWeight: 'bold' },
  container: { flex: 1 },
  spotImage: { width: '100%', height: 250 },
  content: { padding: 20, backgroundColor: '#0F172A', marginTop: -20, borderTopLeftRadius: 25, borderTopRightRadius: 25 },
  titleRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 20 },
  spotName: { color: '#FFF', fontSize: 24, fontWeight: 'bold' },
  spotType: { color: '#94A3B8', fontSize: 14, marginTop: 4 },
  ratingBox: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#1E293B', paddingHorizontal: 10, paddingVertical: 5, borderRadius: 10 },
  ratingText: { color: '#FFF', marginLeft: 5, fontWeight: 'bold' },
  statsRow: { flexDirection: 'row', justifyContent: 'space-between', backgroundColor: '#1E293B', padding: 20, borderRadius: 20, marginBottom: 25 },
  statItem: { alignItems: 'center', flex: 1 },
  statValue: { color: '#FFF', fontSize: 16, fontWeight: 'bold', marginTop: 8 },
  statLabel: { color: '#94A3B8', fontSize: 11, marginTop: 2 },
  sectionTitle: { color: '#FFF', fontSize: 18, fontWeight: 'bold', marginBottom: 12, marginTop: 10 },
  description: { color: '#94A3B8', fontSize: 15, lineHeight: 24, marginBottom: 25 },
  routeButton: { backgroundColor: '#38BDF8', flexDirection: 'row', alignItems: 'center', justifyContent: 'center', padding: 18, borderRadius: 15, marginBottom: 30 },
  routeButtonText: { color: '#FFF', fontSize: 16, fontWeight: 'bold', marginLeft: 10 },
  recentCatches: { flexDirection: 'row' },
  catchPhoto: { width: 100, height: 100, borderRadius: 12, marginRight: 12, backgroundColor: '#1E293B' },
});