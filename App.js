// Uygulamanın giriş noktası: kayıt Context'ini ve navigasyon kapsayıcısını kurar.
// Ekranlar ve gezinme yapısı src/navigation/AppNavigator.js içinde.
import { StatusBar } from 'expo-status-bar';
import { DefaultTheme, NavigationContainer } from '@react-navigation/native';
import AppNavigator from './src/navigation/AppNavigator';
import { SavedProvider } from './src/context/SavedContext';
import { colors } from './src/theme';

// React Navigation'ın hazır temasını kendi renklerimizle değiştiriyoruz.
// Başlık çubuğu, sekme çubuğu ve ekran zeminleri bu renkleri kendiliğinden kullanır.
const navTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    primary: colors.accent,         // seçili sekme ve geri oku rengi
    background: colors.background,  // ekran zemini
    card: colors.card,              // başlık ve sekme çubuğu zemini
    text: colors.text,              // başlık yazısı
    border: colors.border,          // çubukların kenar çizgisi
  },
};

export default function App() {
  return (
    // SavedProvider en dışta: içindeki her ekran useSaved() ile kayıtlara ulaşabilir
    <SavedProvider>
      {/* NavigationContainer, tüm gezinme durumunu (hangi ekran açık, geri yığını) tutar */}
      <NavigationContainer theme={navTheme}>
        <AppNavigator />
        <StatusBar style="dark" />
      </NavigationContainer>
    </SavedProvider>
  );
}
