import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { SafeAreaView, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function Notificacoes() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="#FFF" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Notificações</Text>
        <TouchableOpacity><Text style={styles.clearText}>Limpar</Text></TouchableOpacity>
      </View>

      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        
        <Text style={styles.sectionDate}>HOJE</Text>

        {/* Notificação de Atividade */}
        <View style={styles.notifCardActive}>
          <View style={styles.iconCircleGreen}><Ionicons name="fish" size={20} color="#FFF" /></View>
          <View style={styles.notifContent}>
            <Text style={styles.notifTitle}>Alta atividade detectada!</Text>
            <Text style={styles.notifDesc}>As condições em <Text style={styles.bold}>Praia Brava</Text> estão perfeitas para o Robalo agora.</Text>
            <Text style={styles.notifTime}>Há 10 min</Text>
          </View>
          <View style={styles.unreadDot} />
        </View>

        {/* Notificação Social */}
        <View style={styles.notifCardActive}>
          <View style={styles.iconCircleBlue}><Ionicons name="trophy" size={20} color="#FFF" /></View>
          <View style={styles.notifContent}>
            <Text style={styles.notifTitle}>Novo recorde!</Text>
            <Text style={styles.notifDesc}><Text style={styles.bold}>João P.</Text> acabou de capturar uma Corvina de 4.2kg.</Text>
            <Text style={styles.notifTime}>Há 1 hora</Text>
          </View>
          <View style={styles.unreadDot} />
        </View>

        <Text style={styles.sectionDate}>ONTEM</Text>

        {/* Notificação de Clima */}
        <View style={styles.notifCard}>
          <View style={styles.iconCircleOrange}><Ionicons name="warning" size={20} color="#FFF" /></View>
          <View style={styles.notifContent}>
            <Text style={styles.notifTitle}>Alerta de Vento</Text>
            <Text style={styles.notifDesc}>Ventos acima de 30km/h previstos para amanhã cedo.</Text>
            <Text style={styles.notifTime}>Ontem, 18:30</Text>
          </View>
        </View>

        {/* Notificação de Sistema */}
        <View style={styles.notifCard}>
          <View style={styles.iconCircleGray}><Ionicons name="star" size={20} color="#FFF" /></View>
          <View style={styles.notifContent}>
            <Text style={styles.notifTitle}>Sua conta Premium expirou</Text>
            <Text style={styles.notifDesc}>Renove agora para não perder os pontos secretos.</Text>
            <Text style={styles.notifTime}>Ontem, 09:15</Text>
          </View>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#0F172A' },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 20, backgroundColor: '#1E293B' },
  headerTitle: { color: '#FFF', fontSize: 18, fontWeight: 'bold' },
  clearText: { color: '#22C55E', fontWeight: '600' },
  container: { flex: 1, padding: 20 },
  sectionDate: { color: '#64748B', fontSize: 12, fontWeight: 'bold', marginBottom: 15, letterSpacing: 1 },
  notifCardActive: { flexDirection: 'row', backgroundColor: '#1E293B', padding: 15, borderRadius: 15, marginBottom: 12, borderWidth: 1, borderColor: '#334155', position: 'relative' },
  notifCard: { flexDirection: 'row', padding: 15, borderRadius: 15, marginBottom: 12, opacity: 0.7 },
  iconCircleGreen: { width: 40, height: 40, borderRadius: 20, backgroundColor: '#064E3B', justifyContent: 'center', alignItems: 'center' },
  iconCircleBlue: { width: 40, height: 40, borderRadius: 20, backgroundColor: '#0C4A6E', justifyContent: 'center', alignItems: 'center' },
  iconCircleOrange: { width: 40, height: 40, borderRadius: 20, backgroundColor: '#78350F', justifyContent: 'center', alignItems: 'center' },
  iconCircleGray: { width: 40, height: 40, borderRadius: 20, backgroundColor: '#334155', justifyContent: 'center', alignItems: 'center' },
  notifContent: { flex: 1, marginLeft: 15 },
  notifTitle: { color: '#FFF', fontSize: 15, fontWeight: 'bold' },
  notifDesc: { color: '#94A3B8', fontSize: 14, marginTop: 4, lineHeight: 20 },
  notifTime: { color: '#475569', fontSize: 12, marginTop: 8 },
  unreadDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: '#22C55E', position: 'absolute', right: 15, top: 15 },
  bold: { color: '#FFF', fontWeight: 'bold' },
});