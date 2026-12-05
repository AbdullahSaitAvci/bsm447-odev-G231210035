// Uygulamanın giriş noktası: kayıt Context'ini ve navigasyon kapsayıcısını kurar.
// Ekranlar ve gezinme yapısı src/navigation/AppNavigator.js içinde.
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import AppNavigator from './src/navigation/AppNavigator';
import { SavedProvider } from './src/context/SavedContext';

export default function App() {
  return (
    // SavedProvider en dışta: içindeki her ekran useSaved() ile kayıtlara ulaşabilir
    <SavedProvider>
      {/* NavigationContainer, tüm gezinme durumunu (hangi ekran açık, geri yığını) tutar */}
      <NavigationContainer>
        <AppNavigator />
        <StatusBar style="auto" />
      </NavigationContainer>
    </SavedProvider>
  );
}
