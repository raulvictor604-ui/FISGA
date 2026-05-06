import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { SafeAreaView, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function AdicionarPonto() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="close" size={28} color="#FFF" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Novo Ponto de Pesca</Text>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={styles.saveText}>Salvar</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        
        <View style={styles.mapPreview}>
          <Ionicons name="location" size={40} color="#22C55E" />
          <Text style={styles.mapLabel}>Localização selecionada no mapa</Text>
        </View>

        <View style={styles.form}>
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Nome do Ponto</Text>
            <TextInput 
              style={styles.input} 
              placeholder="Ex: Laje da Jagua, Canto do Morcego..." 
              placeholderTextColor="#64748B" 
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Tipo de Pesca</Text>
            <View style={styles.typeContainer}>
              <TouchableOpacity style={styles.typeChipActive}><Text style={styles.typeChipTextActive}>Costeira</Text></TouchableOpacity>
              <TouchableOpacity style={styles.typeChip}><Text style={styles.typeChipText}>Embarcada</Text></TouchableOpacity>
              <TouchableOpacity style={styles.typeChip}><Text style={styles.typeChipText}>Rio/Lago</Text></TouchableOpacity>
            </View>
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Peixes Comuns</Text>
            <TextInput 
              style={styles.input} 
              placeholder="Ex: Robalo, Sororoca, Anchova..." 
              placeholderTextColor="#64748B" 
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Acesso ao Local</Text>
            <View style={styles.accessRow}>
              <TouchableOpacity style={styles.accessButton}><Ionicons name="walk" size={20} color="#94A3B8" /><Text style={styles.accessButtonText}>Fácil</Text></TouchableOpacity>
              <TouchableOpacity style={[styles.accessButton, styles.accessButtonActive]}><Ionicons name="boat" size={20} color="#22C55E" /><Text style={[styles.accessButtonText, {color: '#22C55E'}]}>Só Barco</Text></TouchableOpacity>
            </View>
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Privacidade</Text>
            <View style={styles.privacyCard}>
               <View style={{flex: 1}}>
                  <Text style={styles.privacyTitle}>Ponto Secreto</Text>
                  <Text style={styles.privacyDesc}>Apenas você poderá ver este ponto no mapa.</Text>
               </View>
               <Ionicons name="lock-closed" size={24} color="#22C55E" />
            </View>
          </View>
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
  saveText: { color: '#22C55E', fontSize: 16, fontWeight: 'bold' },
  container: { flex: 1, padding: 20 },
  mapPreview: { height: 150, backgroundColor: '#1E293B', borderRadius: 20, justifyContent: 'center', alignItems: 'center', marginBottom: 25, borderWidth: 1, borderColor: '#334155', borderStyle: 'dashed' },
  mapLabel: { color: '#94A3B8', fontSize: 12, marginTop: 10 },
  form: { gap: 20 },
  inputGroup: { gap: 10 },
  label: { color: '#FFF', fontSize: 15, fontWeight: '600' },
  input: { backgroundColor: '#1E293B', borderRadius: 12, padding: 15, color: '#FFF', borderWidth: 1, borderColor: '#334155' },
  typeContainer: { flexDirection: 'row', gap: 10 },
  typeChip: { paddingHorizontal: 15, paddingVertical: 8, borderRadius: 20, backgroundColor: '#1E293B', borderWidth: 1, borderColor: '#334155' },
  typeChipActive: { paddingHorizontal: 15, paddingVertical: 8, borderRadius: 20, backgroundColor: '#064E3B', borderWidth: 1, borderColor: '#22C55E' },
  typeChipText: { color: '#94A3B8', fontSize: 13 },
  typeChipTextActive: { color: '#22C55E', fontSize: 13, fontWeight: 'bold' },
  accessRow: { flexDirection: 'row', gap: 12 },
  accessButton: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, backgroundColor: '#1E293B', padding: 15, borderRadius: 12, borderWidth: 1, borderColor: '#334155' },
  accessButtonActive: { borderColor: '#22C55E', backgroundColor: 'rgba(34, 197, 94, 0.05)' },
  accessButtonText: { color: '#94A3B8', fontWeight: '600' },
  privacyCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#1E293B', padding: 20, borderRadius: 15, borderWidth: 1, borderColor: '#334155' },
  privacyTitle: { color: '#FFF', fontSize: 16, fontWeight: 'bold' },
  privacyDesc: { color: '#94A3B8', fontSize: 12, marginTop: 4 }
}); 