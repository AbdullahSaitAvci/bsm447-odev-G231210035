// Kaydedilen şiirleri cihazda saklayan katman.
// İSKELET: AsyncStorage 9 Aralık'ta kurulacak; şimdilik hiçbir şey kalıcı değil.

// Depolama anahtarı tek yerde tanımlanır
export const SAVED_KEY = '@kuzgun/kaydedilenler';

// Kayıtlı listeyi okur. İSKELET: her açılışta boş liste döner.
export async function loadSaved() {
  return [];
}

// Listenin tamamını yazar. İSKELET: şimdilik hiçbir şey yapmaz.
export async function persistSaved(list) {
  // 9 Aralık: AsyncStorage.setItem(SAVED_KEY, JSON.stringify(list))
}
