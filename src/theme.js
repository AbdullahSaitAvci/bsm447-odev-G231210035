// Ortak tema: renkler, yazı tipleri ve boşluklar tek yerde durur.
// Renk fikri: eski bir şiir kitabı (parşömen sayfa, koyu mürekkep, bordo cilt).
import { Platform } from 'react-native';

export const colors = {
  background: '#F5EFE2', // ekran zemini: parşömen
  card: '#FBF8F1',       // başlık çubuğu, sekme çubuğu ve liste satırları: açık kâğıt
  text: '#2B2A28',       // ana yazı: koyu mürekkep
  muted: '#7D7468',      // ikincil yazı (ör. "12 satır"): soluk mürekkep
  accent: '#7A1F2B',     // vurgu (seçili sekme, düğme, "Uzun" rozeti): bordo
  border: '#E2D8C3',     // satır ayırıcı ve çizgiler
  onAccent: '#FFFFFF',   // bordo zemin üstündeki yazı
};

export const fonts = {
  // Serif (tırnaklı) yazı tipi kitap havası verir.
  // Ek paket gerekmez: Android'in "serif" ve iOS'un "Georgia" yazı tipi telefonda hazır.
  serif: Platform.select({ android: 'serif', ios: 'Georgia', default: 'serif' }),
  title: 18, // şiir başlığı boyutu
  body: 15,  // normal yazı boyutu
  small: 12, // rozet ve küçük yazılar
};

export const spacing = {
  s: 4,
  m: 8,
  l: 16,
};
