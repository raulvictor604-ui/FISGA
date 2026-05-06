import { Redirect } from 'expo-router';

export default function Index() {
  // Isso avisa o app: "Assim que abrir, jogue o usuário para a pasta (tabs)"
  return <Redirect href="/(tabs)" />;
}