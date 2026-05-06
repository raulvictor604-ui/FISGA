import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { SafeAreaView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import MapView, { Marker } from 'react-native-maps';

export default function Mapa() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        
        <MapView
          style={styles.map}
          initialRegion={{
            latitude: -26.915,
            longitude: -48.657,
            latitudeDelta: 0.05,
            longitudeDelta: 0.05,
          }}
          userInterfaceStyle="dark"
        >
          {/* Marcador de Exemplo */}
          <Marker coordinate={{ latitude: -26.912, longitude: -48.648 }} onPress={() => router.push('/detalhes-ponto')}>
            <View style={styles.markerPin}><Ionicons name="fish" size={16} color="#FFF" /></View>
          </Marker>
        </MapView>

        {/* BUSCA NO TOPO */}
        <View style={styles.searchBar}>
          <Ionicons name="search" size={20} color="#94A3B8" />
          <Text style={styles.searchText}>Buscar pontos de pesca...</Text>
        </View>

        {/* BOTÃO ADICIONAR PONTO (NOVO) */}
        <TouchableOpacity 
          style={styles.addButton} 
          onPress={() => router.push('/adicionar-ponto')}
        >
          <Ionicons name="add" size={32} color="#FFF" />
        </TouchableOpacity>

        {/* BOTÃO LOCALIZAÇÃO */}
        <TouchableOpacity style={styles.myLocationButton}>
          <Ionicons name="locate" size={26} color="#38BDF8" />
        </TouchableOpacity>

      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#0F172A' },
  container: { flex: 1 },
  map: { width: '100%', height: '100%' },
  searchBar: { position: 'absolute', top: 50, left: 20, right: 20, backgroundColor: '#1E293B', height: 55, borderRadius: 15, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 15, borderWidth: 1, borderColor: '#334155' },
  searchText: { color: '#94A3B8', marginLeft: 10 },
  markerPin: { backgroundColor: '#22C55E', padding: 8, borderRadius: 15, borderWidth: 2, borderColor: '#FFF' },
  
  // Botão flutuante de adicionar
  addButton: { position: 'absolute', bottom: 100, right: 20, backgroundColor: '#22C55E', width: 60, height: 60, borderRadius: 30, justifyContent: 'center', alignItems: 'center', elevation: 5, shadowColor: '#000', shadowOpacity: 0.3, shadowRadius: 5 },
  
  myLocationButton: { position: 'absolute', bottom: 30, right: 20, backgroundColor: '#1E293B', width: 56, height: 56, borderRadius: 28, justifyContent: 'center', alignItems: 'center', borderWidth: 1, borderColor: '#334155' }
});