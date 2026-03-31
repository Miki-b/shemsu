import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from 'expo-router';
import { StyleSheet, Image } from 'react-native';
import Onboarding from 'react-native-onboarding-swiper';
import onboardingData from '../constants/onboarding-data';

export default function OnboardingScreen() {
  const router = useRouter();

  const finishOnboarding = async () => {
    await AsyncStorage.setItem('seenOnboarding', 'true');
    router.replace('/(tabs)');
  };

  return (
    <Onboarding
      pages={onboardingData.map((page) => ({
        backgroundColor: page.backgroundColor,
        title: page.title,
        subtitle: page.subtitle,
        image: <Image source={page.image} style={styles.image} />,
      }))}
      onDone={finishOnboarding}
      onSkip={finishOnboarding}
      showSkip
      showNext
      showDone
      showPagination
      skipLabel="Skip"
      nextLabel="Next"
      doneLabel="Get Started"
      transitionAnimationDuration={600}
      containerStyles={styles.container}
      titleStyles={styles.title}
      subTitleStyles={styles.subtitle}
    />
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'start',
  },
  image: {
    marginTop: 40,
    width: 500,
    height: 550,
    resizeMode: 'contain', // or 'cover'
  },
  title: {
    fontSize: 26,
    fontWeight: '700',
  },
  subtitle: {
    fontSize: 15,
    opacity: 0.8,
  },
});