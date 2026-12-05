// PoetryDB ile konuşan katman. Ekranlar veriyi yalnızca buradan alır.
// İSKELET: fetchPoems şimdilik ağa çıkmıyor, sahte veri döndürüyor (Aşama 3'te gerçek fetch).

export const AUTHOR = 'Edgar Allan Poe';
// encodeURIComponent boşlukları %20 yapar: .../author/Edgar%20Allan%20Poe
export const API_URL = `https://poetrydb.org/author/${encodeURIComponent(AUTHOR)}`;

// Sahte veri, API'nin döndürdüğü biçimle aynı: linecount METİN olarak geliyor
const SAHTE_YANIT = [
  {
    title: 'Sahte Şiir Bir',
    author: AUTHOR,
    lines: ['Birinci satır', 'İkinci satır', '', 'Üçüncü satır'],
    linecount: '4',
  },
  {
    title: 'Sahte Şiir İki',
    author: AUTHOR,
    lines: ['Bir', 'İki', 'Üç', 'Dört', 'Beş', 'Altı', 'Yedi', 'Sekiz', 'Dokuz', 'On', 'On bir', 'On iki', 'On üç', 'On dört'],
    linecount: '14',
  },
  {
    title: 'Sahte Şiir Üç',
    author: AUTHOR,
    lines: ['Uzun bir şiirin ilk satırı'],
    linecount: '20', // sahte: rozetin "Uzun" yazdığını görmek için
  },
];

// Ham API kayıtlarını uygulamanın kullandığı biçime çevirir:
// linecount → sayı, key → benzersiz anahtar (FlatList keyExtractor için)
// İSKELET: tekrar eden başlık kuralı (title + index) Aşama 3'te eklenecek.
export function normalizePoems(raw) {
  return raw.map((poem) => ({
    ...poem,
    key: poem.title,
    linecount: Number(poem.linecount),
  }));
}

// Şiirleri getirir. async olduğu için çağıran taraf await ile bekler.
export async function fetchPoems() {
  // Ağ gecikmesini taklit et: ekranda yükleniyor göstergesi kısa süre görünsün
  await new Promise((resolve) => setTimeout(resolve, 500));
  return normalizePoems(SAHTE_YANIT);
}
