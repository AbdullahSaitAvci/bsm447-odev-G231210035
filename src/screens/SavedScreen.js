// Kaydedilenler ekranı: kaydedilen şiirleri listeler; dokununca Detay açılır.
// Liste, Liste ekranındaki aynı PoemRow bileşenini kullanır.
// Kayıtlar SavedContext'ten gelir; Detay'da "Kaydedilenlerden çıkar"a basınca liste anında güncellenir.
import { FlatList, StyleSheet, Text, View } from 'react-native';
import PoemRow from '../components/PoemRow';
import { useSaved } from '../context/SavedContext';
import { colors, fonts, spacing } from '../theme';

export default function SavedScreen({ navigation }) {
  const { saved } = useSaved();

  // Hiç kayıt yoksa listenin yerine kısa bir mesaj göster
  if (saved.length === 0) {
    return (
      <View style={styles.empty}>
        <Text style={styles.emptyText}>Henüz kaydedilmiş şiir yok</Text>
        <Text style={styles.emptyHint}>Bir şiirin sayfasında "Kaydet"e bas.</Text>
      </View>
    );
  }

  return (
    <FlatList
      style={styles.container}
      data={[...saved].reverse()} // en son kaydedilen en üstte; kopya alınır, saved'in kendisi değişmez
      keyExtractor={(item) => item.key}
      // Şiir, Liste'deki gibi route.params ile Detay'a gider (global değişken yok)
      renderItem={({ item }) => (
        <PoemRow poem={item} onPress={() => navigation.navigate('Detay', { poem: item })} />
      )}
      ItemSeparatorComponent={() => <View style={styles.separator} />}
    />
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  separator: { height: 1, backgroundColor: colors.border },
  empty: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.m,
    backgroundColor: colors.background,
  },
  emptyText: { fontSize: fonts.title, color: colors.text, fontFamily: fonts.serif },
  emptyHint: { fontSize: fonts.body, color: colors.muted },
});
