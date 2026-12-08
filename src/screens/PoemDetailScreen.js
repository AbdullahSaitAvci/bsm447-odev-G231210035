// Detay ekranı: seçilen şiiri satır satır gösterir.
// Şiir yalnızca route.params ile gelir (global değişken yok); Liste ekranı navigate('Detay', { poem }) ile gönderir.
// Kullandığı: LengthBadge (Kısa/Uzun rozeti), SavedContext (Kaydet düğmesi), theme.js
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import LengthBadge from '../components/LengthBadge';
import { useSaved } from '../context/SavedContext';
import { colors, fonts, spacing } from '../theme';

export default function PoemDetailScreen({ route }) {
  // Navigasyon bu ekrana şiiri parametre olarak verir
  const { poem } = route.params;
  // Kayıt durumu Context'te tutulur: bu şiir kayıtlı mı, ve kaydet / çıkar işlevi
  const { isSaved, toggleSaved } = useSaved();
  const saved = isSaved(poem.key);
  // Telefonun alt çubuğunun (gezinme tuşları) altında kalmamak için güvenli alan payı
  const insets = useSafeAreaInsets();

  // Başlık bloğu: şiir adı, satır sayısı, rozet ve Kaydet düğmesi.
  // ListHeaderComponent olarak verildiği için liste ile birlikte kayar; uzun şiirlerde ekran tek parça akar.
  const header = (
    <View style={styles.header}>
      <Text style={styles.title}>{poem.title}</Text>
      <View style={styles.meta}>
        <Text style={styles.metaText}>{poem.linecount} satır</Text>
        <LengthBadge linecount={poem.linecount} />
      </View>
      {/* Kayıtlıysa "Kaydedilenlerden çıkar", değilse "Kaydet"; basınca durum tersine döner */}
      <Pressable
        style={[styles.saveButton, saved && styles.saveButtonOn]}
        onPress={() => toggleSaved(poem)}
      >
        <Text style={[styles.saveText, saved && styles.saveTextOn]}>
          {saved ? 'Kaydedilenlerden çıkar' : 'Kaydet'}
        </Text>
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
      contentContainerStyle={[styles.content, { paddingBottom: insets.bottom + spacing.l * 2 }]}
    />
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  content: { padding: spacing.l },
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
  // Kayıtlıyken düğme dolu bordodan çerçeveli görünüme geçer
  saveButtonOn: { backgroundColor: 'transparent', borderWidth: 1, borderColor: colors.accent },
  saveText: { color: colors.onAccent, fontSize: fonts.body },
  saveTextOn: { color: colors.accent },
  line: { fontSize: 17, lineHeight: 26, color: colors.text, fontFamily: fonts.serif },
  stanzaGap: { height: spacing.l },
});
