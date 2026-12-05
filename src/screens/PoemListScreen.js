// Liste ekranı: şiirleri çeker ve FlatList ile gösterir.
// Veri çekme kalıbı Hafta 7 notundaki loadUsers ile aynı (state + async + useEffect).
// İSKELET: veri şimdilik sahte (poetryApi), arama 6 Aralık'ta, Rastgele şiir düğmesi 7 Aralık'ta.
import { useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { fetchPoems } from '../api/poetryApi';
import PoemRow from '../components/PoemRow';
import { colors, fonts, spacing } from '../theme';

export default function PoemListScreen({ navigation }) {
  // 1. DURUM (STATE)
  const [poems, setPoems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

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

  useEffect(() => {
    loadPoems();
  }, []);

  // Seçilen şiiri Detay'a route.params ile gönderir (global değişken yok)
  const openDetail = (poem) => {
    navigation.navigate('Detay', { poem });
  };

  // İSKELET: 7 Aralık'ta "Rastgele şiir" düğmesine bağlanacak
  const handleRandom = () => {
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
          {/* Ek kural 3: listenin üstünde kayıt sayısı. Liste kaydırılsa da sabit kalır.
              6 Aralık'ta aramayla birlikte filtrelenmiş sayıyı ve "Sonuç bulunamadı"yı gösterecek. */}
          <Text style={styles.count}>{poems.length} kayıt</Text>
          <FlatList
            data={poems}
            keyExtractor={(item) => item.key}
            renderItem={({ item }) => (
              <PoemRow poem={item} onPress={() => openDetail(item)} />
            )}
            ItemSeparatorComponent={() => <View style={styles.separator} />}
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
  count: {
    fontSize: fonts.small,
    color: colors.muted,
    paddingHorizontal: spacing.l,
    paddingVertical: spacing.m,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  separator: { height: 1, backgroundColor: colors.border },
});
