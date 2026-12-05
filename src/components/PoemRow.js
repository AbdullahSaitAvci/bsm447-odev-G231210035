// Listede tek bir şiir satırı: başlık, satır sayısı ve Kısa/Uzun rozeti.
// Kullanan: PoemListScreen (ve 10 Aralık'ta SavedScreen)
import { Pressable, StyleSheet, Text, View } from 'react-native';
import LengthBadge from './LengthBadge';
import { colors, fonts, spacing } from '../theme';

export default function PoemRow({ poem, onPress }) {
  return (
    // Satıra dokununca ne olacağına satır değil, onu kullanan ekran karar verir (onPress)
    <Pressable style={styles.row} onPress={onPress}>
      <View style={styles.texts}>
        <Text style={styles.title}>{poem.title}</Text>
        <Text style={styles.detail}>{poem.linecount} satır</Text>
      </View>
      <LengthBadge linecount={poem.linecount} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.l,
    paddingVertical: spacing.m + spacing.s,
    backgroundColor: colors.card,
  },
  texts: { flex: 1 }, // başlık alanı genişler, rozet sağda kalır
  title: { fontSize: fonts.title, color: colors.text, fontFamily: fonts.serif },
  detail: { fontSize: fonts.small, color: colors.muted, marginTop: spacing.s / 2 },
});
