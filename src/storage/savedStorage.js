// Kaydedilen şiirleri cihazda saklayan katman (AsyncStorage).
// AsyncStorage yalnızca metin saklar; bu yüzden şiir listesi JSON metnine çevrilerek yazılır.
// Kullanan: SavedProvider (src/context/SavedContext.js)
import AsyncStorage from '@react-native-async-storage/async-storage';

// Depolama anahtarı tek yerde tanımlanır
export const SAVED_KEY = '@kuzgun/kaydedilenler';

// Kayıtlı listeyi okur. Kayıt yoksa ya da okunamazsa boş liste döner; uygulama çökmez.
export async function loadSaved() {
  try {
    const text = await AsyncStorage.getItem(SAVED_KEY); // kayıt yoksa null gelir
    if (text === null) return [];
    const list = JSON.parse(text);
    return Array.isArray(list) ? list : []; // beklenmeyen biçimde veri varsa yok say
  } catch (e) {
    console.log(e);
    return [];
  }
}

// Listenin tamamını yazar (her değişiklikte eskisinin üzerine). Hata olursa konsola yazılır.
export async function persistSaved(list) {
  try {
    await AsyncStorage.setItem(SAVED_KEY, JSON.stringify(list));
  } catch (e) {
    console.log(e);
  }
}
