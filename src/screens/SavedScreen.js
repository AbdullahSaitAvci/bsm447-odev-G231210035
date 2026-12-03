// YER TUTUCU: Kaydedilenler ekranı 10 Aralık'ta doldurulacak
// (kayıtlar 9 Aralık'ta AsyncStorage ile kalıcı hale gelecek).
import { StyleSheet, Text, View } from 'react-native';

export default function SavedScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Kaydedilenler ekranı (yer tutucu)</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  text: { fontSize: 16 },
});
