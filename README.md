# Kuzgun · Edgar Allan Poe Şiir Antolojisi

BSM447 Mobil Uygulama Geliştirme dersi (2026–2027 Güz) dönem ödevi. React Native ve Expo ile yazılan, üç ekranlı (Liste → Detay → Kaydedilenler) bir şiir antolojisi uygulaması. Şiirler, uygulama çalışırken PoetryDB'den çekilir.

>> **Durum:** Uygulama çalışıyor, APK derlendi. Teslim hazırlığı sürüyor. İlerleme commit geçmişinde görülebilir.

## Ödev bilgileri

| Alan | Bilgi |
| --- | --- |
| Öğrenci no | G231210035 |
| Hazırlayan | Abdullah Sait Avcı |
| Konu ve varyant | K06 Şiir Antolojisi · c) Edgar Allan Poe |
| Ek kural | 3 · Kayıt sayısı ve "Sonuç bulunamadı" |
| Kalıcı veri yöntemi | AsyncStorage (`@react-native-async-storage/async-storage`) |
| Veri kaynağı | [PoetryDB](https://poetrydb.org) · `https://poetrydb.org/author/Edgar%20Allan%20Poe` |

| Liste | Detay | Kaydedilenler |
| --- | --- | --- |
| ![Liste](docs/screenshots/liste.jpeg) | ![Detay](docs/screenshots/detay.jpeg) | ![Kaydedilenler](docs/screenshots/kaydedilenler.jpeg) |

## Bağlantılar

- **APK:** _(eklenecek — GitHub Releases)_
- **Ekran kaydı (en fazla 1 dakika):** _(eklenecek)_

## Uygulama ne yapıyor?

**Liste**

- Edgar Allan Poe'nun şiirlerini PoetryDB'den çeker ve `FlatList` ile listeler.
- Üstteki arama kutusu listeyi şiir adına göre süzer; arama büyük/küçük harfe duyarsızdır.
- Listenin üstünde "N kayıt" yazar ve aramayla güncellenir; sonuç yoksa "Sonuç bulunamadı" görünür (ek kural 3).
- Her satırda, satır sayısına göre "Kısa" (≤ 14 satır) ya da "Uzun" rozeti bulunur.
- "Rastgele şiir" düğmesi rastgele bir şiirin detayını açar.

**Detay**

- Seçilen şiiri navigasyon parametresiyle (`route.params`) alır ve satır satır gösterir.
- "Kaydet / Kaydedilenlerden çıkar" düğmesi bu ekrandadır.

**Kaydedilenler**

- Kaydedilen şiirleri listeler; uygulama kapatılıp açılınca kayıtlar yerinde durur.

## Çalıştırma

Gerekenler: Node.js 22.13 ya da üzeri; telefonda, projenin Expo SDK sürümüyle uyumlu Expo Go.

```bash
git clone <bu deponun adresi>
cd bsm447-odev-G231210035
npm install
npx expo start
```

Terminaldeki QR kodu Expo Go ile okutun. Telefon ve bilgisayar aynı ağda değilse `npx expo start --tunnel` kullanın.

Android için APK üretmek:

```bash
eas build -p android --profile preview
```

## Proje yapısı

```
App.js            Uygulamanın girişi: sağlayıcılar ve navigasyon
src/
  navigation/     Alt sekmeler (Liste, Kaydedilenler) + Detay için Stack
  screens/        Liste, Detay ve Kaydedilenler ekranları
  components/     Ortak parçalar (şiir satırı, Kısa/Uzun rozeti)
  api/            PoetryDB isteği ve verinin hazırlanması
  context/        Kaydedilenlerin ekranlar arasında paylaşılması
  storage/        AsyncStorage okuma/yazma
  utils/          Arama için metin normalleştirme
    theme.js        Renkler, yazı tipi ve boşluklar
docs/
  MIMARI.md       Mimari kararlar ve veri akışı
```

Ayrıntılar için: [docs/MIMARI.md](docs/MIMARI.md)

## Kullanılan teknolojiler

- React Native + Expo (JavaScript)
- React Navigation: Bottom Tab Navigator + Native Stack Navigator
- AsyncStorage (kalıcı veri)
- PoetryDB (açık şiir API'si)

## Not

Şiir metinleri PoetryDB üzerinden gelir; Edgar Allan Poe'nun şiirleri kamu malıdır (public domain).
