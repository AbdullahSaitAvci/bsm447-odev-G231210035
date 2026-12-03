// Uygulamanın giriş noktası: yalnızca navigasyon kapsayıcısını kurar.
// Ekranlar ve gezinme yapısı src/navigation/AppNavigator.js içinde.
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import AppNavigator from './src/navigation/AppNavigator';

export default function App() {
  return (
    // NavigationContainer, tüm gezinme durumunu (hangi ekran açık, geri yığını) tutar
    <NavigationContainer>
      <AppNavigator />
      <StatusBar style="auto" />
    </NavigationContainer>
  );
}
