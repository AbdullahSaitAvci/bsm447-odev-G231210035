// Gezinme yapısı (ayrıntı: docs/MIMARI.md):
//
//   Stack
//   ├── "Sekmeler"  → Bottom Tab
//   │     ├── "Liste"          (PoemListScreen)
//   │     └── "Kaydedilenler"  (SavedScreen)
//   └── "Detay"     (PoemDetailScreen)  ← sekmelerin ÜSTÜNE açılır
//
// "Detay" sekmelerle aynı seviyede değil, onları saran Stack'te durur.
// Bu yüzden Detay açılınca alt sekme çubuğu gizlenir ve geri tuşu sekmelere döner.
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

import PoemListScreen from '../screens/PoemListScreen';
import SavedScreen from '../screens/SavedScreen';
import PoemDetailScreen from '../screens/PoemDetailScreen';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

// Her sekmenin simgesi: seçiliyken dolu, değilken çerçeveli
const TAB_ICONS = {
  Liste: { active: 'book', inactive: 'book-outline' },
  Kaydedilenler: { active: 'bookmark', inactive: 'bookmark-outline' },
};

function Sekmeler() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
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
        options={{ title: 'Poe Şiirleri' }}
      />
      <Tab.Screen name="Kaydedilenler" component={SavedScreen} />
    </Tab.Navigator>
  );
}

export default function AppNavigator() {
  return (
    <Stack.Navigator>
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
