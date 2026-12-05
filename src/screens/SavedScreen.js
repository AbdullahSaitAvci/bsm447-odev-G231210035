// YER TUTUCU: Kaydedilenler ekranı 10 Aralık'ta doldurulacak.
// Şimdilik tek amaç: SavedContext'e bağlandığını görmek (kayıt sayısını yazar).
import { StyleSheet, Text, View } from 'react-native';
import { useSaved } from '../context/SavedContext';
import { colors, fonts } from '../theme';

export default function SavedScreen() {
  const { saved } = useSaved();

  return (
    <View style={styles.container}>
      <Text style={styles.text}>{saved.length} kayıtlı şiir</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.background },
  text: { fontSize: fonts.body, color: colors.muted },
});
