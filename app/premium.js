import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { ImageBackground, SafeAreaView, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function Premium() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        
        <ImageBackground 
          source={{ uri: 'https://images.unsplash.com/photo-1544837424-df3d8b9e67a6?q=80&w=1000' }} 
          style={styles.heroImage}
        >
          <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
            <Ionicons name="arrow-back" size={24} color="#FFF" />
          </TouchableOpacity>
          <View style={styles.heroContent}>
            <Ionicons name="ribbon" size={40} color="#FBBF24" />
            <Text style={styles.heroTitle}>Seja Premium</Text>
          </View>
        </ImageBackground>

        <View style={styles.content}>
          <Text style={styles.mainTitle}>Pesque com vantagem</Text>
          <Text style={styles.mainDescription}>Tenha acesso a recursos exclusivos e aumente suas chances de sucesso!</Text>

          <View style={styles.benefitsList}>
            <View style={styles.benefitItem}><Ionicons name="checkmark-circle" size={22} color="#22C55E" /><Text style={styles.benefitText}>Previsão avançada de atividade</Text></View>
            <View style={styles.benefitItem}><Ionicons name="checkmark-circle" size={22} color="#22C55E" /><Text style={styles.benefitText}>Pontos de pesca exclusivos</Text></View>
            <View style={styles.benefitItem}><Ionicons name="checkmark-circle" size={22} color="#22C55E" /><Text style={styles.benefitText}>Alertas inteligentes em tempo real</Text></View>
            <View style={styles.benefitItem}><Ionicons name="checkmark-circle" size={22} color="#22C55E" /><Text style={styles.benefitText}>Estatísticas detalhadas</Text></View>
          </View>

          <View style={styles.priceCard}>
            <Text style={styles.priceValue}>R$ 19,90 <Text style={styles.pricePeriod}>/ mês</Text></Text>
            <Text style={styles.pricePromo}>ou R$ 199,90 / ano (2 meses grátis)</Text>
            <TouchableOpacity style={styles.subscribeButton}><Text style={styles.subscribeButtonText}>Testar grátis por 7 dias</Text></TouchableOpacity>
            <Text style={styles.cancelText}>Cancele quando quiser. Sem compromisso.</Text>
          </View>
        </View>
        <View style={{ height: 40 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#0F172A' },
  container: { flex: 1 },
  heroImage: { width: '100%', height: 300, justifyContent: 'space-between' },
  backButton: { marginTop: 20, marginLeft: 20, width: 40, height: 40, borderRadius: 20, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', alignItems: 'center' },
  heroContent: { padding: 20, paddingBottom: 40, backgroundColor: 'rgba(15, 23, 42, 0.4)' },
  heroTitle: { color: '#FFF', fontSize: 32, fontWeight: 'bold', marginTop: 10 },
  content: { paddingHorizontal: 20, marginTop: -30, backgroundColor: '#0F172A', borderTopLeftRadius: 30, borderTopRightRadius: 30, paddingTop: 30 },
  mainTitle: { color: '#FFF', fontSize: 24, fontWeight: 'bold', marginBottom: 10 },
  mainDescription: { color: '#94A3B8', fontSize: 16, lineHeight: 24, marginBottom: 30 },
  benefitsList: { marginBottom: 35 },
  benefitItem: { flexDirection: 'row', alignItems: 'center', marginBottom: 15 },
  benefitText: { color: '#D1FAE5', fontSize: 15, marginLeft: 12 },
  priceCard: { backgroundColor: '#1E293B', borderRadius: 25, padding: 25, alignItems: 'center', borderWidth: 1, borderColor: '#334155' },
  priceValue: { color: '#FFF', fontSize: 28, fontWeight: 'bold' },
  pricePeriod: { fontSize: 16, color: '#94A3B8', fontWeight: 'normal' },
  pricePromo: { color: '#22C55E', fontSize: 14, fontWeight: '600', marginTop: 5, marginBottom: 25 },
  subscribeButton: { backgroundColor: '#22C55E', width: '100%', paddingVertical: 18, borderRadius: 15, alignItems: 'center' },
  subscribeButtonText: { color: '#FFF', fontSize: 18, fontWeight: 'bold' },
  cancelText: { color: '#64748B', fontSize: 12, marginTop: 15 },
});