# Mimari ve tasarım kararları

Bu belge Kuzgun uygulamasının nasıl kurulduğunu ve neden böyle kurulduğunu anlatır. Amaç, her parçanın ne işe yaradığını tek yerde toplamak. Kod yazıldıkça güncellenir.

## 1. Kapsam

| Ekran | Görevi | Kullanılanlar |
| --- | --- | --- |
| Liste | PoetryDB'den Poe şiirlerini çeker, arar, sayar ve listeler | `fetch` + `useEffect`, `FlatList`, `TextInput` |
| Detay | Seçilen şiiri satır satır gösterir; Kaydet / Kaydedilenlerden çıkar | Native Stack, `route.params` |
| Kaydedilenler | Kaydedilen şiirleri listeler; uygulama kapatılıp açılınca yerinde durur | AsyncStorage |

Ödeve özel kurallar:

- **Konu kartı (K06-c):** Listede `title` ve `linecount`, Detay'da `lines`. Satır sayısına göre "Kısa" (≤ 14) / "Uzun" rozeti. Listenin üstünde "Rastgele şiir" düğmesi.
- **Ek kural 3:** Listenin üstünde "N kayıt" yazar, aramayla güncellenir; sonuç yoksa "Sonuç bulunamadı".

## 2. Navigasyon

Liste ve Kaydedilenler alt sekmelerde durur; Detay, Stack Navigator ile bu sekmelerin üstünde açılır. Bunun için sekmeler, Stack'in ilk ekranı olarak yerleştirilir:

```
NavigationContainer
└── Stack.Navigator
    ├── "Sekmeler" ──► Tab.Navigator         (Stack başlığı gizli)
    │                  ├── "Liste"         ──► PoemListScreen
    │                  └── "Kaydedilenler" ──► SavedScreen
    └── "Detay"    ──► PoemDetailScreen      (sekmelerin üstünde, geri tuşuyla)
```

- Liste'den Detay'a geçiş: `navigation.navigate('Detay', { poem })`. Detay bir üst navigatörde olduğu için çağrı oraya iletilir.
- Detay açıkken sekme çubuğu görünmez; geri tuşu kullanıcıyı geldiği sekmeye döndürür.
- Seçilen şiir Detay'a **yalnızca `route.params` ile** gider; global değişken kullanılmaz.

## 3. Veri kaynağı: PoetryDB

İstek: `GET https://poetrydb.org/author/Edgar%20Allan%20Poe`

Yanıt bir dizidir (50 şiir). Her öğe şu biçimdedir:

```json
{
  "title": "The Raven",
  "author": "Edgar Allan Poe",
  "lines": ["Once upon a midnight dreary, while I pondered, weak and weary,", "..."],
  "linecount": "113"
}
```

Dikkat edilecekler:

- `linecount` **metin** olarak gelir (`"113"`); karşılaştırmadan önce sayıya çevrilir.
- Kimlik alanı yoktur ve üç başlık iki kez geçer: *To Helen*, *To Marie Louise (Shew)*, *To----*. Bu yüzden anahtar, başlık tekse `title`, tekrar ediyorsa `title-index` olur (konu kartındaki öneri).
- `lines` içindeki boş dizeler (`""`) kıta aralarıdır; bazı satırlar boşlukla başlar (girinti).
- Yazar bulunamazsa PoetryDB dizi yerine `{ "status": 404, "reason": "Not found" }` döner; kod, yanıtın dizi olduğunu kontrol eder.
- Liste her açılışta ağdan çekilir; projede JSON kopyası tutulmaz.
- Satırlarda düz yazı işaretleri vardır: vurgu için `_sözcük_` ve Poe'nun uzun tiresi için `--` (örn. `They wave:--from`). `poetryApi.js` içindeki `cleanLine`, veri çekilirken her satırda `_` işaretini siler ve `--` işaretini boşluklu uzun tireye (` — `) çevirir. Başlıklara, girintilere ve gerçek noktalamaya (`:` `;` gibi) dokunmaz.

## 4. Veri akışı

```
PoetryDB ──fetch──► poetryApi.fetchPoems()
                    (linecount → sayı, anahtar üretimi)
                         │
                         ▼
         PoemListScreen: poems, loading, error, query
                         │  filteredPoems = poems + query'den türetilir
                         ▼
                      FlatList ──(dokunma / Rastgele şiir)──► navigate('Detay', { poem })
                                                                     │
                                                                     ▼
                                                      PoemDetailScreen (route.params)
                                                                     │ Kaydet / Çıkar
                                                                     ▼
              SavedScreen ◄── SavedContext (saved) ◄──► savedStorage ◄──► AsyncStorage
```

## 5. Durum (state) yönetimi

| Durum | Nerede | Neden orada |
| --- | --- | --- |
| `poems`, `loading`, `error` | `PoemListScreen` | Yalnızca Liste ekranı kullanır |
| `query` | `PoemListScreen` | Arama kutusunun değeri |
| `filteredPoems` | `PoemListScreen` (state değil, her çizimde hesaplanır) | `poems` ve `query`'den türediği için ayrıca saklanmaz; iki kopya birbirini tutmaz hâle gelemez |
| `saved` | `SavedContext` | Hem Detay (düğme) hem Kaydedilenler (liste) kullanır |
| Seçili şiir | `route.params.poem` | Ödev kuralı: Detay kaydı navigasyon parametresiyle alır |

Kaydedilenler için Context seçildi, çünkü aynı listeyi iki ekran okuyup değiştiriyor. Context yalnızca kaydedilenleri tutar; hangi şiirin açıldığı her zaman `route.params` ile gelir.

## 6. Kalıcı veri

- **Yöntem:** AsyncStorage; tek anahtar: `@kuzgun/kaydedilenler`.
- **Değer:** Kaydedilen şiirlerin JSON dizisi. Şiirin tamamı (`lines` dahil) saklanır; böylece kaydedilen bir şiir internet olmadan da açılabilir.
- **Akış:** Uygulama açılınca `loadSaved()` diziyi okuyup Context'e yükler; her değişiklikte `persistSaved()` diziyi yeniden yazar.
- **Sıralama:** Yeni kaydedilen şiir listenin sonuna eklenir; Kaydedilenler ekranı listeyi tersine çevirerek (`[...saved].reverse()`) en son kaydedileni en üstte gösterir.
- **Hata durumu:** Okuma ya da yazma hatası uygulamayı çökertmez; hata konsola yazılır, liste boş başlar.

Örnek değer:

```json
[{ "key": "The Raven", "title": "The Raven", "author": "Edgar Allan Poe", "linecount": 113, "lines": ["..."] }]
```

## 7. Özelliklerin tasarımı

### Arama (büyük/küçük harfe duyarsız)

Hem şiir adı hem aranan metin aynı fonksiyondan geçer:

```js
// İngilizce başlıkları Türkçe klavyeyle de arayabilmek için
const normalizeText = (text) =>
  text
    .toLowerCase()            // "RAVEN" → "raven"
    .replace(/ı/g, 'i')       // Türkçe noktasız ı → i
    .replace(/̇/g, '')   // "İ" küçülünce kalabilen birleşik noktayı sil
    .trim();
```

`toLocaleLowerCase('tr-TR')` kullanılmadı: Türkçe kurallarla "Israfel" → "ısrafel" olur ve "isr" araması bu şiiri bulamaz. Başlıklar İngilizce olduğu için dilden bağımsız küçültme seçildi.

### Kayıt sayısı ve "Sonuç bulunamadı" (ek kural 3)

| Durum | Listenin üstünde | Liste alanında |
| --- | --- | --- |
| Veri yükleniyor | (sayaç yok) | Dönen gösterge |
| Hata | (sayaç yok) | Hata mesajı + "Tekrar dene" |
| N > 0 sonuç | "N kayıt" | Şiirler |
| 0 sonuç | "Sonuç bulunamadı" | Kısa ipucu (aramayı değiştirin) |

Sayı `filteredPoems.length` değerinden gelir; arama metni her değiştiğinde kendiliğinden güncellenir.

### Kısa / Uzun rozeti

`linecount <= 14` ise "Kısa", değilse "Uzun" (14, bir sonenin satır sayısı). Mevcut veride 10 kısa, 40 uzun şiir var.

### Rastgele şiir

Listenin üstündeki düğme, yüklenen şiirler içinden `Math.floor(Math.random() * poems.length)` ile bir sıra numarası seçer ve Detay'ı o şiirle açar. Seçim aramadan bağımsızdır (filtrelenmiş liste değil, tüm şiirler). Veri yokken düğme pasiftir.

### Satır satır gösterim

Detay'da `lines` dizisi `FlatList` ile çizilir:

- Anahtar, dizideki sıradır (index); çünkü aynı dize birden çok kez geçebilir (The Raven'daki nakarat dizeleri gibi).
- Boş dize kıta arası boşluk olarak çizilir; satır başındaki boşluklar korunur.
- Başlık, satır sayısı ve rozet `ListHeaderComponent` içindedir; böylece uzun şiirlerde ekran tek parça kayar.
- Satırlar API'den geldiği gibi değil, `cleanLine` ile temizlenmiş hâliyle çizilir (bkz. bölüm 3).

## 8. Klasör yapısı

```
App.js                        SavedProvider + NavigationContainer (tema) + AppNavigator
eas.json                      EAS build profili: preview → APK
src/
  navigation/AppNavigator.js  Stack (Sekmeler + Detay) ve Tab (Liste + Kaydedilenler)
  screens/
    PoemListScreen.js         Veri çekme, arama, sayaç, Rastgele şiir, FlatList
    PoemDetailScreen.js       Şiir metni, Kaydet / Kaydedilenlerden çıkar
    SavedScreen.js            Kaydedilen şiirler, boş durum
  components/
    PoemRow.js                Listede bir şiir satırı (Liste ve Kaydedilenler ortak)
    LengthBadge.js            Kısa / Uzun rozeti
  api/poetryApi.js            AUTHOR, API_URL, fetchPoems(), normalizePoems(), cleanLine()
  context/SavedContext.js     saved, isSaved(), toggleSaved()
  storage/savedStorage.js     loadSaved(), persistSaved()
  utils/text.js               normalizeText()
  theme.js                    Renkler (parşömen, mürekkep, bordo), serif yazı tipi, boşluklar
docs/
  MIMARI.md                   Bu belge
  screenshots/                README'deki ekran görüntüleri
```

## 9. Paketler

Hepsi `npx expo install` ile kurulur. Bu komut, projenin SDK sürümüyle uyumlu sürümü seçer; `npm install` ise en yeni sürümü getirir ve Expo Go ile çakışabilir.

| Paket | Neden |
| --- | --- |
| `@react-navigation/native` | Navigasyonun temeli (`NavigationContainer`) |
| `@react-navigation/native-stack` | Detay ekranı için Stack |
| `@react-navigation/bottom-tabs` | Liste ve Kaydedilenler sekmeleri |
| `react-native-screens`, `react-native-safe-area-context` | React Navigation'ın ihtiyaç duyduğu yerel paketler |
| `@expo/vector-icons` | Sekme simgeleri (Ionicons) |
| `@react-native-async-storage/async-storage` | Kaydedilenlerin kalıcı saklanması |

## 10. Kod yazım kuralları

- JavaScript; fonksiyon bileşenler ve hook'lar (`useState`, `useEffect`, `useContext`).
- Her ekran tek dosya: önce import'lar, sonra bileşen, en sonda `StyleSheet.create`.
- Açıklama satırları Türkçe; yalnızca kodun kendisinden anlaşılmayan yerlerde.
- Sabitler (API adresi, depolama anahtarı) tek yerde tanımlanır.
- Düğmeler için `Pressable`, güvenli alan için `react-native-safe-area-context` kullanılır.

## 11. Bilinçli olarak yapılmayanlar

- **Expo Router kullanılmadı:** Ödev, React Navigation ile Bottom Tab + Stack istiyor.
- **TypeScript, Redux vb. yok:** Uygulama küçük; kodun sade ve her satırının açıklanabilir olması öncelikli.
- **Liste önbelleğe alınmıyor:** Şiirler her açılışta ağdan çekilir (ödev kuralı); cihazda yalnızca kaydedilen şiirler tutulur.
