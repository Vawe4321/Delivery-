import React, { useEffect } from 'react';
import {
  View,
  StyleSheet,
  StatusBar,
  Platform,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import LinearGradient from 'react-native-linear-gradient';
import { useNavigation } from '@react-navigation/native';
import { Text, LoadingSpinner } from '../../components/ui';
import { theme } from '../../theme';
import { APP_NAME } from '../../constants';

const { width, height } = Dimensions.get('window');

const SplashScreen: React.FC = () => {
  const navigation = useNavigation();

  useEffect(() => {
    // Simulate app initialization
    const timer = setTimeout(() => {
      // Navigate to appropriate screen based on auth state (root decides next)
      navigation.reset({
        index: 0,
        routes: [{ name: 'Auth' as never }],
      });
    }, 1500);

    return () => clearTimeout(timer);
  }, [navigation]);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="transparent" translucent />
      <LinearGradient
        colors={theme.gradients.primary.colors}
        start={theme.gradients.primary.start}
        end={theme.gradients.primary.end}
        style={styles.gradient}
      >
        <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
          <View style={styles.content}>
          {/* Logo Section */}
          <View style={styles.logoContainer}>
            <View style={styles.logoWrapper}>
              {/* Hexagonal Logo Background */}
              <View style={styles.hexagon}>
                <LinearGradient
                  colors={[theme.colors.LOGO_GREEN, theme.colors.ACCENT_MINT]}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={styles.hexagonGradient}
                >
                  <Text
                    variant="display"
                    weight="bold"
                    style={styles.logoText}
                  >
                    G
                  </Text>
                </LinearGradient>
              </View>
              
              {/* Golden Ring */}
              <View style={styles.goldRing} />
            </View>
            
            <Text
              variant="heading"
              weight="bold"
              color="WHITE"
              style={styles.appName}
            >
              {APP_NAME}
            </Text>
            
            <Text
              variant="body"
              color="WHITE"
              align="center"
              style={styles.tagline}
            >
              Deliver with Pride, Earn with Confidence
            </Text>
          </View>

          {/* Loading Section */}
          <View style={styles.loadingContainer}>
            <LoadingSpinner
              size="large"
              color={theme.colors.WHITE}
              text="Initializing..."
            />
          </View>

          {/* Version Info */}
          <View style={styles.footer}>
            <Text
              variant="caption"
              color="WHITE"
              align="center"
              style={styles.version}
            >
              Version 1.0.0
            </Text>
          </View>
          </View>
        </SafeAreaView>
      </LinearGradient>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  gradient: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
    width: '100%',
  },
  content: {
    flex: 1,
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: theme.spacing.HUGE,
    paddingHorizontal: theme.spacing.LARGE,
  },
  logoContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoWrapper: {
    position: 'relative',
    marginBottom: theme.spacing.EXTRA_LARGE,
  },
  hexagon: {
    width: 120,
    height: 120,
    backgroundColor: theme.colors.LOGO_GREEN,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    transform: [{ rotate: '15deg' }],
    ...theme.shadows.large,
  },
  hexagonGradient: {
    width: '100%',
    height: '100%',
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoText: {
    color: theme.colors.WHITE,
    fontSize: 48,
    transform: [{ rotate: '-15deg' }],
  },
  goldRing: {
    position: 'absolute',
    top: -8,
    left: -8,
    right: -8,
    bottom: -8,
    borderRadius: 28,
    borderWidth: 3,
    borderColor: theme.colors.LOGO_GOLD,
    transform: [{ rotate: '15deg' }],
  },
  appName: {
    marginBottom: theme.spacing.SMALL,
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },
  tagline: {
    opacity: 0.9,
    maxWidth: width * 0.8,
    textShadowColor: 'rgba(0, 0, 0, 0.2)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
  loadingContainer: {
    width: '100%',
    paddingTop: theme.spacing.LARGE,
    paddingBottom: theme.spacing.LARGE,
    alignItems: 'center',
  },
  footer: {
    alignItems: 'center',
    paddingBottom: Platform.select({ ios: theme.spacing.MEDIUM, android: theme.spacing.SMALL }),
  },
  version: {
    opacity: 0.7,
  },
});

export default SplashScreen;