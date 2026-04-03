import { Tabs } from 'expo-router';
import { TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarStyle: {
          position: 'absolute',
          bottom: 10,
          left: 10,
          right: 10,
          height: 70,
          borderRadius: 20,
          backgroundColor: '#fff',
          elevation: 5,
        },
        tabBarShowLabel: false,
      }}
    >
      {/* Home */}
      <Tabs.Screen
        name="index"
        options={{
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="home-outline" size={size} color={color} />
          ),
        }}
      />

      {/* 🔥 Floating Middle Button */}
      <Tabs.Screen
        name="cart"
        options={{
          tabBarButton: (props) => {
            const { onPress, accessibilityState } = props;
          
            return (
              <TouchableOpacity
                onPress={onPress}
                className="items-center justify-center -mt-8"
                activeOpacity={0.8}
              >
                <View className="w-16 h-16 rounded-full bg-black items-center justify-center shadow-lg border-4 border-white">
                  <Ionicons name="cart" size={28} color="white" />
                </View>
              </TouchableOpacity>
            );
          }
        }}
      />

      {/* Profile */}
      <Tabs.Screen
        name="profile"
        options={{
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="person-outline" size={size} color={color} />
          ),
        }}
      />
    </Tabs>
  );
}