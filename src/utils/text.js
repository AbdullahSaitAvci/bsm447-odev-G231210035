// Arama için metni karşılaştırılabilir hâle getirir.
// Hem şiir başlığı hem aranan metin bu fonksiyondan geçer; böylece ikisi aynı biçimde karşılaştırılır.
// Kullanan: PoemListScreen (arama)
export function normalizeText(text) {
  return text
    .toLowerCase()            // "RAVEN" → "raven"
    .replace(/ı/g, 'i')       // Türkçe klavyedeki noktasız ı → i ("ısrafel" → "israfel")
    .replace(/\u0307/g, '')   // "İ" küçülünce "i" + birleşik nokta (U+0307) olur; noktayı sil
    .trim();                  // baştaki ve sondaki boşlukları at
}
// Not: toLocaleLowerCase('tr-TR') kullanılmadı; Türkçe kurallarla "Israfel" → "ısrafel" olur
// ve "isr" araması bu şiiri bulamaz. Başlıklar İngilizce olduğu için dilden bağımsız küçültme seçildi.
