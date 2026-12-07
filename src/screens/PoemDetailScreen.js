// Detay ekranı: seçilen şiiri satır satır gösterir.
// Şiir yalnızca route.params ile gelir (global değişken yok); Liste ekranı navigate('Detay', { poem }) ile gönderir.
// Kullandığı: LengthBadge (Kısa/Uzun rozeti), theme.js
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import LengthBadge from '../components/LengthBadge';
import { colors, fonts, spacing } from '../theme';

export default function PoemDetailScreen({ route }) {
  // Navigasyon bu ekrana şiiri parametre olarak verir
  const { poem } = route.params;

  // Başlık bloğu: şiir adı, satır sayısı, rozet ve Kaydet düğmesi.
  // ListHeaderComponent olarak verildiği için liste ile birlikte kayar; uzun şiirlerde ekran tek parça akar.
  const header = (
    <View style={styles.header}>
      <Text style={styles.title}>{poem.title}</Text>
      <View style={styles.meta}>
        <Text style={styles.metaText}>{poem.linecount} satır</Text>
        <LengthBadge linecount={poem.linecount} />
      </View>
      {/* YER TUTUCU: 9 Aralık'ta SavedContext'e (toggleSaved) bağlanacak */}
      <Pressable style={styles.saveButton} onPress={() => {}}>
        <Text style={styles.saveText}>Kaydet</Text>
      </Pressable>
    </View>
  );

  return (
    <FlatList
      style={styles.container}
      data={poem.lines}
      // Anahtar sıra numarası (index): aynı dize birden çok kez geçebilir (ör. "Nevermore" satırları)
      keyExtractor={(line, index) => String(index)}
      renderItem={({ item }) =>
        // Boş dize kıta arasıdır: Text boş olunca yükseklik vermez, bu yüzden sabit boşluk çizilir
        item === '' ? (
          <View style={styles.stanzaGap} />
        ) : (
          // Satır başındaki boşluklar (girinti) Text içinde olduğu gibi korunur
          <Text style={styles.line}>{item}</Text>
        )
      }
      ListHeaderComponent={header}
      contentContainerStyle={styles.content}
    />
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  content: { padding: spacing.l, paddingBottom: spacing.l * 3 },
  header: { marginBottom: spacing.l },
  // Uzun başlıklar (ör. "Hymn to Aristogeiton and Harmodius") alta kıvrılır, taşmaz
  title: { fontSize: 26, color: colors.text, fontFamily: fonts.serif, fontWeight: 'bold' },
  meta: { flexDirection: 'row', alignItems: 'center', gap: spacing.m, marginTop: spacing.m },
  metaText: { fontSize: fonts.body, color: colors.muted },
  saveButton: {
    alignSelf: 'flex-start',
    marginTop: spacing.l,
    paddingHorizontal: spacing.l,
    paddingVertical: spacing.m,
    backgroundColor: colors.accent,
    borderRadius: 8,
  },
  saveText: { color: colors.onAccent, fontSize: fonts.body },
  line: { fontSize: 17, lineHeight: 26, color: colors.text, fontFamily: fonts.serif },
  stanzaGap: { height: spacing.l },
});
