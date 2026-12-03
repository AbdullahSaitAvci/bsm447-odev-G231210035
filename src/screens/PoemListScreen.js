// YER TUTUCU: 5 Aralık'ta PoetryDB'den gelen gerçek liste burada olacak.
// Şimdilik tek işi, Detay ekranına route.params ile bir şiir nesnesi göndermeyi denemek.
import { Pressable, StyleSheet, Text, View } from 'react-native';

// Geçici örnek veri. Gerçek kayıtla aynı alanlara sahip:
// key (benzersiz anahtar), title, linecount (SAYI), lines (satır dizisi)
const ORNEK_SIIR = {
  key: 'ornek-siir',
  title: 'Örnek Şiir',
  linecount: 4,
  lines: ['Birinci satır', 'İkinci satır', '', 'Üçüncü satır'],
};

export default function PoemListScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Liste ekranı (yer tutucu)</Text>

      {/* GEÇİCİ düğme: 5 Aralık'ta listedeki satırlara dokunma ile değişecek */}
      <Pressable
        style={styles.button}
        // Şiir, global değişkenle değil route.params ile taşınır (ödev şartı)
        onPress={() => navigation.navigate('Detay', { poem: ORNEK_SIIR })}
      >
        <Text style={styles.buttonText}>Örnek şiiri Detay'da aç</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 16 },
  text: { fontSize: 16 },
  button: {
    backgroundColor: '#2f2f2f',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 8,
  },
  buttonText: { color: '#fff', fontSize: 15 },
});
