import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from 'expo-router';
import { StyleSheet } from 'react-native';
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
      pages={onboardingData}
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
      imageContainerStyles={styles.imageContainer}
      titleStyles={styles.title}
      subTitleStyles={styles.subtitle}
    />
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
  },
  imageContainer: {
    marginBottom: 8,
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