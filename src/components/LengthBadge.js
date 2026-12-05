// Şiirin satır sayısına göre "Kısa" ya da "Uzun" rozeti.
// Kullanan: PoemRow (ve 8 Aralık'ta PoemDetailScreen)
import { StyleSheet, Text, View } from 'react-native';
import { colors, fonts, spacing } from '../theme';

// 14 satır bir sonenin uzunluğu; 14 ve altı "Kısa" sayılır
const KISA_SINIR = 14;

export default function LengthBadge({ linecount }) {
  const isShort = linecount <= KISA_SINIR;

  return (
    <View style={[styles.badge, isShort ? styles.short : styles.long]}>
      <Text style={styles.text}>{isShort ? 'Kısa' : 'Uzun'}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    paddingHorizontal: spacing.m,
    paddingVertical: spacing.s / 2,
    borderRadius: 10,
  },
  short: { backgroundColor: colors.muted },  // Kısa: soluk mürekkep
  long: { backgroundColor: colors.accent },  // Uzun: bordo
  text: { color: colors.onAccent, fontSize: fonts.small },
});
