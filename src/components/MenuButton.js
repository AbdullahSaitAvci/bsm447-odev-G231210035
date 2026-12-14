// Hamburger menü: sol üstteki ☰ simgesi + soldan kayarak açılan yan panel.
// Hocanın 10. hafta örneğindeki gibi: menü öğesine basınca navigate + menüyü kapat.
// Kayma animasyonu React Native'in kendi Animated API'siyle yapılır (ek paket gerekmez).
// Sekme ekranlarının başlığına headerLeft olarak konur (AppNavigator.js); bu yüzden navigation sekme navigatörüdür.
import { useRef, useState } from 'react';
import { Animated, Modal, Pressable, StyleSheet, Text, useWindowDimensions } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { colors, fonts, spacing } from '../theme';

// Menüdeki öğeler: etiket, simge ve gidilecek sekme ekranı (AppNavigator.js'teki Tab ekran adları).
// Hakkında alt çubukta görünmeyen gizli bir sekmedir; yalnızca bu menüden açılır.
const ITEMS = [
  { label: 'Liste', icon: 'book-outline', screen: 'Liste' },
  { label: 'Kaydedilenler', icon: 'bookmark-outline', screen: 'Kaydedilenler' },
  { label: 'Hakkında', icon: 'information-circle-outline', screen: 'Hakkında' },
];

const DURATION = 250; // animasyon süresi (milisaniye)

export default function MenuButton() {
  const [open, setOpen] = useState(false); // Modal ekranda mı
  const navigation = useNavigation();
  const insets = useSafeAreaInsets(); // panel durum çubuğunun altından başlasın
  const { width } = useWindowDimensions();
  const panelWidth = width * 0.75; // panel ekranın %75'i

  // 0 = menü kapalı, 1 = menü açık. Panelin konumu ve arka planın koyuluğu bu sayıdan hesaplanır.
  const progress = useRef(new Animated.Value(0)).current;

  // progress değerini verilen hedefe yumuşakça taşır
  const animateTo = (toValue, onEnd) => {
    Animated.timing(progress, {
      toValue,
      duration: DURATION,
      useNativeDriver: true, // animasyon telefonun yerel tarafında akar, takılmaz
    }).start(onEnd);
  };

  const openMenu = () => {
    setOpen(true);
    animateTo(1);
  };

  // Önce panel geri kayar, animasyon bitince Modal kapanır. Bir öğe verildiyse o ekrana gider.
  const closeMenu = (item) => {
    animateTo(0, () => {
      setOpen(false);
      if (item) navigation.navigate(item.screen); // kardeş sekmeye geçiş
    });
  };

  // Panel: kapalıyken ekranın solunda gizli (-panelWidth), açıkken 0 konumunda
  const translateX = progress.interpolate({
    inputRange: [0, 1],
    outputRange: [-panelWidth, 0],
  });

  return (
    <>
      <Pressable onPress={openMenu} style={styles.button} hitSlop={8}>
        <Ionicons name="menu" size={24} color={colors.text} />
      </Pressable>

      {/* animationType="none": hareketi Modal değil, yukarıdaki Animated yapar.
          onRequestClose: Android geri tuşu menüyü kapatır */}
      <Modal visible={open} transparent animationType="none" onRequestClose={() => closeMenu()}>
        {/* Karartılmış arka plan: menüyle birlikte koyulaşır, dokununca menü kapanır */}
        <Animated.View style={[StyleSheet.absoluteFill, styles.backdrop, { opacity: progress }]}>
          <Pressable style={StyleSheet.absoluteFill} onPress={() => closeMenu()} />
        </Animated.View>

        <Animated.View
          style={[
            styles.panel,
            { width: panelWidth, paddingTop: insets.top + spacing.l, transform: [{ translateX }] },
          ]}
        >
          <Text style={styles.title}>Kuzgun</Text>
          {ITEMS.map((item) => (
            <Pressable key={item.label} style={styles.item} onPress={() => closeMenu(item)}>
              <Ionicons name={item.icon} size={22} color={colors.text} />
              <Text style={styles.itemText}>{item.label}</Text>
            </Pressable>
          ))}
        </Animated.View>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  button: { marginLeft: spacing.l },
  backdrop: { backgroundColor: 'rgba(0,0,0,0.4)' },
  panel: {
    position: 'absolute', // arka planın üstünde, sol kenara yapışık
    top: 0,
    bottom: 0,
    left: 0,
    backgroundColor: colors.background,
    paddingHorizontal: spacing.l,
    gap: spacing.s,
  },
  title: { fontSize: 24, color: colors.accent, fontFamily: fonts.serif, marginBottom: spacing.l },
  item: { flexDirection: 'row', alignItems: 'center', gap: spacing.m + spacing.s, paddingVertical: spacing.m + spacing.s },
  itemText: { fontSize: fonts.title, color: colors.text, fontFamily: fonts.serif },
});
