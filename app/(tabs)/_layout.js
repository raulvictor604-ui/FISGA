import { Ionicons } from '@expo/vector-icons';
import { Tabs } from 'expo-router';

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: { 
          backgroundColor: '#0F172A', // Cor de fundo escura do seu layout
          borderTopWidth: 0,
          elevation: 0,
        },
        tabBarActiveTintColor: '#22C55E', // Verde neon quando selecionado
        tabBarInactiveTintColor: '#94A3B8', // Cinza quando inativo
      }}
    >
      <Tabs.Screen 
        name="index" 
        options={{ title: 'Home', tabBarIcon: ({ color }) => <Ionicons name="home" size={24} color={color} /> }} 
      />
      <Tabs.Screen 
        name="mapa" 
        options={{ title: 'Mapa', tabBarIcon: ({ color }) => <Ionicons name="map" size={24} color={color} /> }} 
      />
      <Tabs.Screen 
        name="captura" 
        options={{ title: 'Captura', tabBarIcon: ({ color }) => <Ionicons name="add-circle" size={32} color={color} /> }} 
      />
      <Tabs.Screen 
        name="trofeus" 
        options={{ title: 'Troféus', tabBarIcon: ({ color }) => <Ionicons name="trophy" size={24} color={color} /> }} 
      />
      <Tabs.Screen 
        name="perfil" 
        options={{ title: 'Perfil', tabBarIcon: ({ color }) => <Ionicons name="person" size={24} color={color} /> }} 
      />
    </Tabs>
  );
}