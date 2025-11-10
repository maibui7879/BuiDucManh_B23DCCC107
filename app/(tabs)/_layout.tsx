import { Tabs } from 'expo-router';
import { FontAwesome } from '@expo/vector-icons';

export default function Layout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: true,
        tabBarActiveTintColor: '#007AFF',
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Danh Thiếp',
          tabBarIcon: ({ color, size }) => <FontAwesome name="id-card" size={size} color={color} />,
        }}
      />
      <Tabs.Screen
        name="two"
        options={{
          title: 'Tính Điểm',
          tabBarIcon: ({ color, size }) => <FontAwesome name="calculator" size={size} color={color} />,
        }}
      />
      <Tabs.Screen
        name="three"
        options={{
          title: 'Đổi Màu',
          tabBarIcon: ({ color, size }) => <FontAwesome name="paint-brush" size={size} color={color} />,
        }}
      />
      <Tabs.Screen
        name="four"
        options={{
          title: 'Công Việc',
          tabBarIcon: ({ color, size }) => <FontAwesome name="tasks" size={size} color={color} />,
        }}
      />
      <Tabs.Screen
        name="weather"
        options={{
          title: 'Thời tiết',
          tabBarIcon: ({ color, size }) => <FontAwesome name="sun-o" size={size} color={color} />,
        }}
      />

    </Tabs>
  );
}
