// PoetryDB ile konuşan katman. Ekranlar veriyi yalnızca buradan alır.
// Veri her açılışta ağdan çekilir; projede JSON kopyası tutulmaz.

export const AUTHOR = 'Edgar Allan Poe';
// encodeURIComponent boşlukları %20 yapar: .../author/Edgar%20Allan%20Poe
export const API_URL = `https://poetrydb.org/author/${encodeURIComponent(AUTHOR)}`;

// Kaynak metindeki düz yazı işaretlerini temizler (yalnızca gösterim için, anlam değişmez):
// - _vurgu_  : alt çizgiler italik işaretidir, ekranda italik olmadığı için silinir
// - --       : Poe'nun uzun tire (—) işareti kaynakta iki tire olarak yazılmış;
//              iki kelimenin arasında birer boşlukla " — " olarak gösterilir
// İki noktalama (: ; , ...) gerçek noktalama olduğu için dokunulmaz.
function cleanLine(line) {
  return line
    .replace(/_/g, '')
    .replace(/\s*-{2,}\s*/g, ' — ') // iki (ya da daha çok) tire → boşluklu uzun tire
    .trimEnd();                     // satır sonundaki tireden kalan fazla boşluğu at (girinti korunur)
}

// Ham API kayıtlarını uygulamanın kullandığı biçime çevirir:
// - linecount metin gelir ("113") → sayıya çevrilir (Kısa/Uzun karşılaştırması için)
// - lines: her satır cleanLine'dan geçer (başlık değişmez)
// - key: FlatList'in keyExtractor'ı için benzersiz anahtar
export function normalizePoems(raw) {
  // Her başlığın kaç kez geçtiğini say: Poe'da "To Helen", "To Marie Louise (Shew)"
  // ve "To----" ikişer kez geçiyor, yalnızca başlık anahtar olarak yetmez
  const counts = {};
  raw.forEach((poem) => {
    counts[poem.title] = (counts[poem.title] || 0) + 1;
  });

  return raw.map((poem, index) => ({
    ...poem,
    linecount: Number(poem.linecount),
    lines: poem.lines.map(cleanLine),
    // Başlık tekse kendisi, tekrar ediyorsa sonuna sıra numarası eklenir (ör. "To Helen-7")
    key: counts[poem.title] > 1 ? `${poem.title}-${index}` : poem.title,
  }));
}

// Poe'nun şiirlerini PoetryDB'den çeker. Hata olursa fırlatır;
// hatayı yakalayıp ekranda göstermek çağıranın (PoemListScreen.loadPoems) işi.
export async function fetchPoems() {
  const response = await fetch(API_URL);
  if (!response.ok) {
    throw new Error(`Sunucu hatası: ${response.status}`);
  }
  const json = await response.json();

  // PoetryDB yazarı bulamazsa dizi yerine { status: 404, reason: "Not found" } döner
  if (!Array.isArray(json)) {
    throw new Error(`Beklenmeyen yanıt: ${json.reason ?? 'dizi değil'}`);
  }
  return normalizePoems(json);
}