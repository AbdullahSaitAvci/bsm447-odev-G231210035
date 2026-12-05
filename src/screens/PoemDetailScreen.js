// YER TUTUCU: gerçek Detay ekranı (satır satır FlatList) 8 Aralık'ta yazılacak.
// Şimdilik tek amaç: şiirin route.params ile gerçekten geldiğini görmek.
import { StyleSheet, Text, View } from 'react-native';
import { colors, fonts, spacing } from '../theme';

export default function PoemDetailScreen({ route }) {
  // Navigasyon bu ekrana şiiri parametre olarak verir; global değişken kullanılmaz
  const { poem } = route.params;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{poem.title}</Text>
      <Text style={styles.text}>{poem.linecount} satır</Text>
      <Text style={styles.text}>Detay ekranı (yer tutucu)</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.m,
    backgroundColor: colors.background,
  },
  title: { fontSize: 22, fontWeight: 'bold', color: colors.text, fontFamily: fonts.serif },
  text: { fontSize: fonts.body, color: colors.muted },
});
