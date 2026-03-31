import { HapticTab } from '@/components/haptic-tab';
import { Colors } from '@/constants/theme';
import { Tabs, useSegments } from "expo-router";
import { Calendar, Home, Search, User } from 'lucide-react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function TabLayout() {
  const insets = useSafeAreaInsets();
  const segments = useSegments();
  const segmentPath = segments.join("/");
  const isVetView =
    segmentPath.includes("vet") || segmentPath.includes("profile-vet");

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: Colors.orangeMedium,
        tabBarInactiveTintColor: "#9ca3af",
        tabBarShowLabel: true,
        tabBarLabelPosition: "below-icon",
        tabBarStyle: {
          backgroundColor: "#fff",
          borderTopColor: "#e5e7eb",
          borderTopWidth: 1,
          height: 62 + insets.bottom,
          paddingHorizontal: 10,
        },
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: "600",
          marginBottom: 0,
        },
        tabBarItemStyle: {
          borderRadius: 14,
          marginHorizontal: 4,
          paddingVertical: 4,
        },
        tabBarIconStyle: {
          marginBottom: 1,
        },
        tabBarActiveBackgroundColor: "#fde9de",
        tabBarButton: HapticTab,
      }}
    >
      {/* Tutor */}
      <Tabs.Screen
        name="tutor"
        options={{
          href: isVetView ? null : "/tutor",
          title: "Início",
          tabBarIcon: ({ color, focused }) => (
            <Home size={22} color={color} strokeWidth={focused ? 2.5 : 2} />
          ),
        }}
      />
      <Tabs.Screen
        name="search"
        options={{
          href: isVetView ? null : "/search",
          title: "Buscar",
          tabBarIcon: ({ color, focused }) => (
            <Search size={22} color={color} strokeWidth={focused ? 2.5 : 2} />
          ),
        }}
      />
      <Tabs.Screen
        name="calendario"
        options={{
          href: isVetView ? null : "/calendario",
          title: "Calendário",
          tabBarIcon: ({ color, focused }) => (
            <Calendar size={22} color={color} strokeWidth={focused ? 2.5 : 2} />
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          href: isVetView ? null : "/profile",
          title: "Perfil",
          tabBarIcon: ({ color, focused }) => (
            <User size={22} color={color} strokeWidth={focused ? 2.5 : 2} />
          ),
        }}
      />
      <Tabs.Screen
        name="vaccines"
        options={{
          href: null,
          title: "Vacinas",
        }}
      />
      <Tabs.Screen
        name="share-profile"
        options={{
          href: null,
          title: "Compartilhamento",
        }}
      />
      <Tabs.Screen
        name="treatments"
        options={{
          href: null,
          title: "Tratamentos",
        }}
      />
      <Tabs.Screen
        name="add-treatment"
        options={{
          href: null,
          title: "Adicionar Tratamento",
        }}
      />
      <Tabs.Screen
        name="tutor/pet/[id]"
        options={{
          href: null,
          title: "Perfil do Pet",
        }}
      />
      <Tabs.Screen
        name="vet/pet/[id]"
        options={{
          href: null,
          title: "Perfil do Paciente",
        }}
      />
      {/* Vet */}
      <Tabs.Screen
        name="vet/index"
        options={{
          href: isVetView ? "/vet" : null,
          title: "Início",
          tabBarIcon: ({ color, focused }) => (
            <Home size={22} color={color} strokeWidth={focused ? 2.5 : 2} />
          ),
        }}
      />
      <Tabs.Screen
        name="vet/profile"
        options={{
          href: isVetView ? "/vet/profile" : null,
          title: "Perfil",
          tabBarIcon: ({ color, focused }) => (
            <User size={22} color={color} strokeWidth={focused ? 2.5 : 2} />
          ),
        }}
      />
    </Tabs>
  );
}
