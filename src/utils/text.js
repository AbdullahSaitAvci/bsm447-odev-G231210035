// Arama için metni karşılaştırılabilir hâle getirir.
// İSKELET: şimdilik yalnızca küçük harfe çeviriyor.
// 6 Aralık'ta ı → i dönüşümü ve birleşik nokta (U+0307) silme eklenecek.
export function normalizeText(text) {
  return text.toLowerCase();
}
