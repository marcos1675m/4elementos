import Ionicons from '@expo/vector-icons/Ionicons';
import { Drawer } from 'expo-router/drawer';

export default function Layout() {
  return (
    <Drawer
      screenOptions={{
        drawerActiveTintColor: '#075985',
        drawerInactiveTintColor: '#64748B',
        drawerActiveBackgroundColor: '#E0F2FE',
        drawerStyle: {
          backgroundColor: '#F8FAFC',
          width: 280,
        },
        drawerItemStyle: {
          borderRadius: 12,
          marginHorizontal: 12,
          marginVertical: 4,
        },
        drawerLabelStyle: {
          fontSize: 15,
          fontWeight: '600',
        },
        headerStyle: {
          backgroundColor: '#075985',
        },
        headerTintColor: '#FFFFFF',
        headerTitleStyle: {
          fontWeight: '700',
        },
      }}
    >
      <Drawer.Screen
        name="index"
        options={{
          drawerLabel: 'Home',
          title: 'Home',
          drawerIcon: ({ color, size }) => (
            <Ionicons name="water-outline" size={size} color={color} />
          ),
        }}
      />

      <Drawer.Screen
        name="água"
        options={{
          drawerLabel: 'Água',
          title: 'Água',
          drawerIcon: ({ color, size }) => (
            <Ionicons name="water-outline" size={size} color={color} />
          ),
        }}
      />

      <Drawer.Screen
        name="pedra"
        options={{
          drawerLabel: 'Pedra',
          title: 'Pedra',
          drawerIcon: ({ color, size }) => (
            <Ionicons name="diamond-outline" size={size} color={color} />
          ),
        }}
      />

      <Drawer.Screen
        name="ar"
        options={{
          drawerLabel: 'Ar',
          title: 'Ar',
          drawerIcon: ({ color, size }) => (
            <Ionicons name="cloud-outline" size={size} color={color} />
          ),
        }}
      />

      <Drawer.Screen
        name="user/[id]"
        options={{
          drawerLabel: 'User',
          title: 'Overview',
          drawerIcon: ({ color, size }) => (
            <Ionicons name="person-outline" size={size} color={color} />
          ),
        }}
      />
    </Drawer>
  );
}

