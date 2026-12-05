// Kaydedilen şiirleri iki ekranın (Detay ve Kaydedilenler) ortak kullanması için Context.
// Hangi şiirin açıldığı burada DEĞİL, route.params ile taşınır.
import { createContext, useContext, useEffect, useState } from 'react';
import { loadSaved, persistSaved } from '../storage/savedStorage';

const SavedContext = createContext(null);

export function SavedProvider({ children }) {
  const [saved, setSaved] = useState([]);

  // Uygulama açılınca kayıtlı listeyi bir kez oku
  useEffect(() => {
    loadSaved().then(setSaved);
  }, []);

  // Bu şiir kayıtlı mı? (Detay'daki düğmenin yazısı buna göre değişecek)
  const isSaved = (key) => saved.some((poem) => poem.key === key);

  // Kayıtlıysa çıkar, değilse ekle; yeni listeyi depoya da yaz
  const toggleSaved = (poem) => {
    const next = isSaved(poem.key)
      ? saved.filter((p) => p.key !== poem.key)
      : [...saved, poem];
    setSaved(next);
    persistSaved(next);
  };

  return (
    <SavedContext.Provider value={{ saved, isSaved, toggleSaved }}>
      {children}
    </SavedContext.Provider>
  );
}

// Ekranlar Context'e bu kısa yoldan ulaşır: const { saved } = useSaved();
export function useSaved() {
  return useContext(SavedContext);
}
