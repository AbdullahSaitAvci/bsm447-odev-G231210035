// Liste ekranı: şiirleri çeker ve FlatList ile gösterir.
// Veri çekme kalıbı Hafta 7 notundaki loadUsers ile aynı (state + async + useEffect).
// Arama: büyük/küçük harfe duyarsız, telefonda indirilen dizi üzerinde yapılır (sunucuya yeni istek atmaz).
// "Rastgele şiir" düğmesi: yüklenen tüm şiirlerden birini seçip Detay'ı açar.
import { useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { fetchPoems } from '../api/poetryApi';
import PoemRow from '../components/PoemRow';
import { normalizeText } from '../utils/text';
import { colors, fonts, spacing } from '../theme';

export default function PoemListScreen({ navigation }) {
  // 1. DURUM (STATE)
  const [poems, setPoems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [query, setQuery] = useState(''); // arama kutusundaki metin
  const [refreshing, setRefreshing] = useState(false); // aşağı çekip yenileme sürüyor mu

  // Arama sonucu: state değil, her çizimde poems ve query'den yeniden hesaplanır.
  // Ayrıca saklanmadığı için poems ile birbirini tutmaz hâle gelemez.
  const filteredPoems = poems.filter((poem) =>
    normalizeText(poem.title).includes(normalizeText(query))
  );

  // 2. VERİYİ ÇEK
  const loadPoems = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchPoems();
      setPoems(data);
    } catch (e) {
      console.log(e);
      setError('Şiirler yüklenemedi. İnterneti kontrol edin.');
    } finally {
      setLoading(false);
    }
  };

  // Aşağı çekince yenile: loading'i açmaz, liste yerinde kalır.
  // Hata olursa eski liste ekranda durur.
  const handleRefresh = async () => {
    setRefreshing(true);
    try {
      const data = await fetchPoems();
      setPoems(data);
    } catch (e) {
      console.log(e);
    } finally {
      setRefreshing(false);
    }
  };

  useEffect(() => {
    loadPoems();
  }, []);

  // Seçilen şiiri Detay'a route.params ile gönderir (global değişken yok)
  const openDetail = (poem) => {
    navigation.navigate('Detay', { poem });
  };

  // Rastgele şiir: aramadan bağımsız olarak tüm şiirler arasından seçer.
  // Math.random() 0 ile 1 arasında sayı verir; şiir sayısıyla çarpıp aşağı yuvarlarsak
  // 0 ile poems.length - 1 arasında geçerli bir sıra numarası çıkar.
  const handleRandom = () => {
    if (poems.length === 0) return; // veri yokken yapılacak bir şey yok
    const index = Math.floor(Math.random() * poems.length);
    openDetail(poems[index]);
  };

  // 3. EKRAN
  return (
    <View style={styles.container}>
      {loading && <ActivityIndicator size="large" color={colors.accent} style={styles.loader} />}

      {error && (
        <View style={styles.errorBox}>
          <Text style={styles.errorText}>{error}</Text>
          <Pressable style={styles.retry} onPress={loadPoems}>
            <Text style={styles.retryText}>Tekrar dene</Text>
          </Pressable>
        </View>
      )}

      {!loading && !error && (
        <>
          <TextInput
            style={styles.search}
            value={query}
            onChangeText={setQuery}
            placeholder="Şiir adı ara…"
            placeholderTextColor={colors.muted}
            autoCorrect={false}      // klavye "Raven"i başka kelimeye çevirmesin
            autoCapitalize="none"
          />

          {/* Konu kartı: Rastgele şiir. Şiir yokken pasif ve soluk görünür. */}
          <Pressable
            style={[styles.random, poems.length === 0 && styles.randomDisabled]}
            onPress={handleRandom}
            disabled={poems.length === 0}
          >
            <Text style={styles.randomText}>Rastgele şiir</Text>
          </Pressable>

          {/* Ek kural 3: aramaya göre güncellenen kayıt sayısı; sonuç yoksa "Sonuç bulunamadı".
              Liste kaydırılsa da bu satır sabit kalır. */}
          <Text style={styles.count}>
            {filteredPoems.length > 0 ? `${filteredPoems.length} kayıt` : 'Sonuç bulunamadı'}
          </Text>

          <FlatList
            data={filteredPoems}
            keyExtractor={(item) => item.key}
            renderItem={({ item }) => (
              <PoemRow poem={item} onPress={() => openDetail(item)} />
            )}
            ItemSeparatorComponent={() => <View style={styles.separator} />}
            // Liste boşken (sonuç yok) gösterilen kısa ipucu
            ListEmptyComponent={<Text style={styles.empty}>Aramayı değiştirmeyi deneyin.</Text>}
            keyboardShouldPersistTaps="handled" // klavye açıkken de satıra tek dokunuşla geçilsin
            refreshing={refreshing}
            onRefresh={handleRefresh}
          />
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  loader: { marginTop: spacing.l * 2 },
  errorBox: { alignItems: 'center', padding: spacing.l, gap: spacing.m },
  errorText: { fontSize: fonts.body, color: colors.text, textAlign: 'center' },
  retry: {
    backgroundColor: colors.accent,
    paddingHorizontal: spacing.l,
    paddingVertical: spacing.m,
    borderRadius: 8,
  },
  retryText: { color: colors.onAccent, fontSize: fonts.body },
  search: {
    margin: spacing.l,
    marginBottom: spacing.s,
    paddingHorizontal: spacing.m + spacing.s,
    paddingVertical: spacing.m,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 8,
    fontSize: fonts.body,
    color: colors.text,
  },
  random: {
    marginHorizontal: spacing.l,
    marginBottom: spacing.m,
    paddingVertical: spacing.m,
    alignItems: 'center',
    backgroundColor: colors.accent,
    borderRadius: 8,
  },
  randomDisabled: { opacity: 0.4 },
  randomText: { color: colors.onAccent, fontSize: fonts.body, fontFamily: fonts.serif },
  count: {
    fontSize: fonts.small,
    color: colors.muted,
    paddingHorizontal: spacing.l,
    paddingVertical: spacing.m,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  separator: { height: 1, backgroundColor: colors.border },
  empty: { textAlign: 'center', color: colors.muted, fontSize: fonts.body, marginTop: spacing.l * 2 },
});
