// Hakkında ekranı: hamburger menüden açılır; uygulama ve ödev bilgilerini gösterir.
// Veri çekmez; yalnızca kaydedilen şiir sayısını SavedContext'ten okur.
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSaved } from '../context/SavedContext';
import { colors, fonts, spacing } from '../theme';

// Ekrandaki bilgi satırları: [etiket, değer]
const INFO = [
  ['Ders', 'BSM447 Mobil Uygulama Geliştirme'],
  ['Hazırlayan', 'Abdullah Sait Avcı · G231210035'],
  ['Konu', 'K06 Şiir Antolojisi · c) Edgar Allan Poe'],
  ['Veri kaynağı', 'PoetryDB (poetrydb.org)'],
  ['Kalıcı veri', 'AsyncStorage'],
];

export default function AboutScreen() {
  const { saved } = useSaved();

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Kuzgun</Text>
      <Text style={styles.text}>
        Edgar Allan Poe'nun şiirlerini listeleyen, aranabilen ve beğenilenleri saklayan bir şiir antolojisi.
      </Text>

      {INFO.map(([label, value]) => (
        <View key={label} style={styles.row}>
          <Text style={styles.label}>{label}</Text>
          <Text style={styles.text}>{value}</Text>
        </View>
      ))}

      {/* Context'ten gelir: Kaydet'e basınca bu sayı da değişir */}
      <View style={styles.row}>
        <Text style={styles.label}>Kaydedilen şiir</Text>
        <Text style={styles.text}>{saved.length}</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  content: { padding: spacing.l, gap: spacing.l },
  title: { fontSize: 28, color: colors.accent, fontFamily: fonts.serif },
  row: { gap: spacing.s, borderTopWidth: 1, borderTopColor: colors.border, paddingTop: spacing.m },
  label: { fontSize: fonts.small, color: colors.muted },
  text: { fontSize: fonts.body, color: colors.text, lineHeight: 22 },
});
