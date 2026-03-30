import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from 'expo-router';
import { useEffect } from 'react';


export default function RootLayout() {
  const router = useRouter();

  useEffect(() => {
    async function check() {
      const seen = await AsyncStorage.getItem('seenOnboarding');

      if (seen) {
        router.replace('/(tabs)');
      } else {
        router.replace('/onboarding');
      }
    }

    check();
  }, []);

  return null;
}