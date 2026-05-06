import { Ionicons } from '@expo/vector-icons';
import { Image, SafeAreaView, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function Captura() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        
        {/* CABEÇALHO */}
        <View style={styles.header}>
          <TouchableOpacity><Ionicons name="arrow-back" size={24} color="#FFF" /></TouchableOpacity>
          <Text style={styles.headerTitle}>Nova captura</Text>
          <View style={{ width: 24 }} />
        </View>

        {/* FOTO */}
        <TouchableOpacity style={styles.photoContainer}>
          <Image source={{ uri: 'https://picsum.photos/id/16/400/250' }} style={styles.photo} />
          <View style={styles.cameraIconContainer}><Ionicons name="camera" size={24} color="#FFF" /></View>
          <View style={styles.photoCountBadge}><Text style={styles.photoCountText}>1/3</Text></View>
        </TouchableOpacity>

        <View style={styles.formContainer}>
          
          {/* SEÇÃO DE ESPÉCIE COM BUSCA */}
          <View style={styles.searchSection}>
            <Text style={styles.label}>Espécie</Text>
            <View style={styles.searchBar}>
              <Ionicons name="search" size={20} color="#94A3B8" style={{ marginRight: 10 }} />
              <TextInput 
                style={styles.searchInput} 
                placeholder="Pesquisar peixe (ex: Robalo...)" 
                placeholderTextColor="#94A3B8"
              />
            </View>
            
            {/* Sugestões Rápidas (O Claude fará isso aparecer/sumir conforme digita) */}
            <View style={styles.suggestionsRow}>
              <TouchableOpacity style={styles.chipActive}><Text style={styles.chipTextActive}>Robalo</Text></TouchableOpacity>
              <TouchableOpacity style={styles.chip}><Text style={styles.chipText}>Corvina</Text></TouchableOpacity>
              <TouchableOpacity style={styles.chip}><Text style={styles.chipText}>Tainha</Text></TouchableOpacity>
              <TouchableOpacity style={styles.chip}><Text style={styles.chipText}>Pampo</Text></TouchableOpacity>
            </View>
          </View>

          <View style={styles.divider} />

          {/* PESO E TAMANHO */}
          <View style={styles.inputRow}>
            <Text style={styles.label}>Peso</Text>
            <View style={styles.inputGroup}>
              <TextInput style={styles.textInput} placeholder="3.2" placeholderTextColor="#94A3B8" keyboardType="numeric" />
              <Text style={styles.unitText}>kg</Text>
            </View>
          </View>
          <View style={styles.divider} />

          <View style={styles.inputRow}>
            <Text style={styles.label}>Tamanho</Text>
            <View style={styles.inputGroup}>
              <TextInput style={styles.textInput} placeholder="62" placeholderTextColor="#94A3B8" keyboardType="numeric" />
              <Text style={styles.unitText}>cm</Text>
            </View>
          </View>
          <View style={styles.divider} />

          {/* LOCALIZAÇÃO */}
          <View style={styles.inputRowLocation}>
            <View>
              <Text style={styles.label}>Localização</Text>
              <Text style={styles.locationValueText}>Praia Brava, Itajaí - SC</Text>
            </View>
            <Ionicons name="location-outline" size={24} color="#94A3B8" />
          </View>
          <View style={styles.divider} />

          {/* OBSERVAÇÕES */}
          <View style={styles.obsContainer}>
            <Text style={styles.label}>Observações</Text>
            <TextInput 
              style={styles.obsInput} 
              multiline={true} 
              placeholder="Ex: Maré enchente, isca artificial..." 
              placeholderTextColor="#94A3B8" 
            />
          </View>
        </View>

        <TouchableOpacity style={styles.saveButton}>
          <Text style={styles.saveButtonText}>Salvar captura</Text>
        </TouchableOpacity>

        <View style={{ height: 40 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#0F172A' },
  container: { flex: 1, paddingHorizontal: 20 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 20, marginBottom: 20 },
  headerTitle: { color: '#FFF', fontSize: 18, fontWeight: 'bold' },
  photoContainer: { position: 'relative', borderRadius: 15, overflow: 'hidden', height: 220, marginBottom: 25 },
  photo: { width: '100%', height: '100%' },
  cameraIconContainer: { position: 'absolute', bottom: 15, left: 15, backgroundColor: 'rgba(0,0,0,0.5)', padding: 10, borderRadius: 50 },
  photoCountBadge: { position: 'absolute', bottom: 15, right: 15, backgroundColor: 'rgba(0,0,0,0.6)', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 15 },
  photoCountText: { color: '#FFF', fontSize: 12, fontWeight: 'bold' },
  formContainer: { backgroundColor: '#1E293B', borderRadius: 20, padding: 20, marginBottom: 25 },
  
  // Estilos da Busca
  searchSection: { marginBottom: 10 },
  searchBar: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#0F172A', borderRadius: 12, paddingHorizontal: 15, height: 45, marginTop: 10 },
  searchInput: { color: '#FFF', flex: 1, fontSize: 14 },
  suggestionsRow: { flexDirection: 'row', flexWrap: 'wrap', marginTop: 12 },
  chip: { backgroundColor: '#334155', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20, marginRight: 8, marginBottom: 8 },
  chipActive: { backgroundColor: '#064E3B', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20, marginRight: 8, marginBottom: 8, borderWidth: 1, borderColor: '#22C55E' },
  chipText: { color: '#94A3B8', fontSize: 12 },
  chipTextActive: { color: '#22C55E', fontSize: 12, fontWeight: 'bold' },

  inputRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 12 },
  label: { color: '#94A3B8', fontSize: 16 },
  inputGroup: { flexDirection: 'row', alignItems: 'center' },
  textInput: { color: '#FFF', fontSize: 16, textAlign: 'right', minWidth: 40 },
  unitText: { color: '#94A3B8', fontSize: 16, marginLeft: 5 },
  divider: { height: 1, backgroundColor: '#334155', marginVertical: 5 },
  inputRowLocation: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 12 },
  locationValueText: { color: '#FFF', fontSize: 15, marginTop: 5 },
  obsContainer: { paddingTop: 12 },
  obsInput: { color: '#FFF', fontSize: 16, marginTop: 10, minHeight: 60, textAlignVertical: 'top' },
  saveButton: { backgroundColor: '#22C55E', borderRadius: 15, paddingVertical: 16, alignItems: 'center' },
  saveButtonText: { color: '#FFF', fontSize: 18, fontWeight: 'bold' },
});