// Gezinme yapısı (ayrıntı: docs/MIMARI.md):
//
//   Stack
//   ├── "Sekmeler"  → Bottom Tab
//   │     ├── "Liste"          (PoemListScreen)
//   │     ├── "Kaydedilenler"  (SavedScreen)
//   │     └── "Hakkında"       (AboutScreen)  ← alt çubukta görünmez, yalnızca ☰ menüden açılır
//   └── "Detay"     (PoemDetailScreen)  ← sekmelerin ÜSTÜNE açılır
//
// Hamburger menü (☰) MenuButton bileşenidir; üç sekmenin başlığında solda durur.
// Menüdeki öğeler sekme adlarıdır, bu yüzden navigate('Kaydedilenler') doğrudan o sekmeye geçer.
// "Detay" sekmelerle aynı seviyede değil, onları saran Stack'te durur.
// Bu yüzden Detay açılınca alt sekme çubuğu gizlenir ve geri tuşu sekmelere döner.
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { colors, fonts } from '../theme';

import PoemListScreen from '../screens/PoemListScreen';
import SavedScreen from '../screens/SavedScreen';
import PoemDetailScreen from '../screens/PoemDetailScreen';
import AboutScreen from '../screens/AboutScreen';
import MenuButton from '../components/MenuButton';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

// Başlıklar şiir kitabı havası için serif yazı tipiyle yazılır (iki navigatörde ortak)
const headerTitleStyle = { fontFamily: fonts.serif };

// Her sekmenin simgesi: seçiliyken dolu, değilken çerçeveli
const TAB_ICONS = {
  Liste: { active: 'book', inactive: 'book-outline' },
  Kaydedilenler: { active: 'bookmark', inactive: 'bookmark-outline' },
  Hakkında: { active: 'information-circle', inactive: 'information-circle-outline' }, // gizli sekme; yine de tanımlı kalsın
};

function Sekmeler() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerTitleStyle,
        headerLeft: () => <MenuButton />, // sol üstte hamburger menü
        tabBarInactiveTintColor: colors.muted, // seçili olmayan sekme: soluk mürekkep
        tabBarIcon: ({ focused, color, size }) => {
          const icon = TAB_ICONS[route.name];
          return (
            <Ionicons
              name={focused ? icon.active : icon.inactive}
              size={size}
              color={color}
            />
          );
        },
      })}
    >
      <Tab.Screen
        name="Liste"
        component={PoemListScreen}
        // title: başlık çubuğundaki yazı · tabBarLabel: alt sekmedeki yazı
        options={{ title: 'Poe Şiirleri', tabBarLabel: 'Liste' }}
      />
      <Tab.Screen name="Kaydedilenler" component={SavedScreen} />
      {/* Hakkında: display 'none' ile alt çubukta yer kaplamaz; yalnızca ☰ menüden açılır */}
      <Tab.Screen
        name="Hakkında"
        component={AboutScreen}
        options={{ tabBarItemStyle: { display: 'none' } }} 
      />
    </Tab.Navigator>
  );
}

export default function AppNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerTitleStyle }}>
      {/* Sekmelerin kendi başlığı var; Stack başlığı çift görünmesin diye kapalı */}
      <Stack.Screen
        name="Sekmeler"
        component={Sekmeler}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="Detay"
        component={PoemDetailScreen}
        // Başlık, route.params ile gelen şiirin adı; veri yoksa "Şiir"
        options={({ route }) => ({
          title: route.params?.poem?.title ?? 'Şiir',
        })}
      />
    </Stack.Navigator>
  );
}
