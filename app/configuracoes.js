import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Image, SafeAreaView, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function Configuracoes() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="#FFF" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Editar Perfil</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        
        {/* EDITAR FOTO */}
        <View style={styles.photoSection}>
          <View style={styles.avatarWrapper}>
            <Image source={{ uri: 'https://i.pravatar.cc/150?img=11' }} style={styles.avatar} />
            <TouchableOpacity style={styles.editPhotoButton}>
              <Ionicons name="camera" size={20} color="#FFF" />
            </TouchableOpacity>
          </View>
          <Text style={styles.changePhotoText}>Alterar foto de perfil</Text>
        </View>

        {/* FORMULÁRIO */}
        <View style={styles.form}>
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Nome Completo</Text>
            <TextInput style={styles.input} defaultValue="Raul Pescador" placeholderTextColor="#64748B" />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>E-mail</Text>
            <TextInput style={styles.input} defaultValue="raul@exemplo.com" keyboardType="email-address" placeholderTextColor="#64748B" />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Localização</Text>
            <TextInput style={styles.input} defaultValue="Itajaí, SC" placeholderTextColor="#64748B" />
          </View>

          <View style={styles.divider} />

          <Text style={styles.sectionTitle}>Segurança</Text>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Senha Atual</Text>
            <TextInput style={styles.input} secureTextEntry placeholder="••••••••" placeholderTextColor="#64748B" />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Nova Senha</Text>
            <TextInput style={styles.input} secureTextEntry placeholder="Digite a nova senha" placeholderTextColor="#64748B" />
          </View>
        </View>

        {/* BOTÃO SALVAR */}
        <TouchableOpacity style={styles.saveButton} onPress={() => router.back()}>
          <Text style={styles.saveButtonText}>Salvar Alterações</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.logoutButton}>
          <Text style={styles.logoutText}>Sair da conta</Text>
        </TouchableOpacity>

        <View style={{ height: 40 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#0F172A' },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 20, backgroundColor: '#1E293B' },
  headerTitle: { color: '#FFF', fontSize: 18, fontWeight: 'bold' },
  container: { flex: 1, padding: 20 },
  
  photoSection: { alignItems: 'center', marginVertical: 30 },
  avatarWrapper: { position: 'relative' },
  avatar: { width: 100, height: 100, borderRadius: 50, borderWidth: 3, borderColor: '#22C55E' },
  editPhotoButton: { position: 'absolute', bottom: 0, right: 0, backgroundColor: '#22C55E', width: 34, height: 34, borderRadius: 17, justifyContent: 'center', alignItems: 'center', borderWidth: 3, borderColor: '#0F172A' },
  changePhotoText: { color: '#22C55E', marginTop: 15, fontWeight: '600' },

  form: { marginTop: 10 },
  inputGroup: { marginBottom: 20 },
  label: { color: '#94A3B8', fontSize: 14, marginBottom: 8 },
  input: { backgroundColor: '#1E293B', color: '#FFF', borderRadius: 12, padding: 15, fontSize: 16, borderWidth: 1, borderColor: '#334155' },
  
  divider: { height: 1, backgroundColor: '#334155', marginVertical: 25 },
  sectionTitle: { color: '#FFF', fontSize: 18, fontWeight: 'bold', marginBottom: 20 },

  saveButton: { backgroundColor: '#22C55E', borderRadius: 15, padding: 18, alignItems: 'center', marginTop: 10 },
  saveButtonText: { color: '#FFF', fontSize: 16, fontWeight: 'bold' },
  
  logoutButton: { marginTop: 25, padding: 15, alignItems: 'center' },
  logoutText: { color: '#EF4444', fontWeight: 'bold' },
});