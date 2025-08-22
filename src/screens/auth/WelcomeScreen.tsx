import React from 'react';
import {
  View,
  StyleSheet,
  StatusBar,
  Dimensions,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { useNavigation } from '@react-navigation/native';
import { Text, Button, Card } from '../../components/ui';
import { theme } from '../../theme';

const { width, height } = Dimensions.get('window');

const WelcomeScreen: React.FC = () => {
  const navigation = useNavigation();

  const handleGetStarted = () => {
    navigation.navigate('PhoneEntry' as never);
  };

  const features = [
    {
      icon: '🚀',
      title: 'Start Earning Today',
      description: 'Begin your delivery journey and start earning immediately with flexible working hours.',
    },
    {
      icon: '📱',
      title: 'Easy to Use App',
      description: 'Intuitive interface designed specifically for delivery partners with all essential features.',
    },
    {
      icon: '💰',
      title: 'Transparent Earnings',
      description: 'Track your earnings in real-time with detailed breakdowns and instant payouts.',
    },
    {
      icon: '🛡️',
      title: 'Safe & Secure',
      description: 'Your safety is our priority with 24/7 support and comprehensive insurance coverage.',
    },
  ];

  return (
    <View style={styles.container}>
      <StatusBar
        barStyle="light-content"
        backgroundColor="transparent"
        translucent
      />
      
      <LinearGradient
        colors={theme.gradients.primary.colors}
        start={theme.gradients.primary.start}
        end={theme.gradients.primary.end}
        style={styles.gradient}
      >
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* Header Section */}
          <View style={styles.header}>
            <View style={styles.logoContainer}>
              <View style={styles.miniLogo}>
                <Text variant="heading" weight="bold" style={styles.logoText}>
                  G
                </Text>
              </View>
            </View>
            
            <Text
              variant="display"
              weight="bold"
              color="WHITE"
              align="center"
              style={styles.welcomeTitle}
            >
              Welcome to{'\n'}Delivery Partner
            </Text>
            
            <Text
              variant="body"
              color="WHITE"
              align="center"
              style={styles.welcomeSubtitle}
            >
              Join thousands of delivery partners earning with flexibility and freedom
            </Text>
          </View>

          {/* Features Section */}
          <View style={styles.featuresContainer}>
            {features.map((feature, index) => (
              <Card
                key={index}
                variant="default"
                padding="large"
                margin="small"
                style={styles.featureCard}
              >
                <View style={styles.featureContent}>
                  <Text variant="display" style={styles.featureIcon}>
                    {feature.icon}
                  </Text>
                  <View style={styles.featureText}>
                    <Text
                      variant="title"
                      weight="bold"
                      color="TEXT_PRIMARY"
                      style={styles.featureTitle}
                    >
                      {feature.title}
                    </Text>
                    <Text
                      variant="body"
                      color="TEXT_SECONDARY"
                      style={styles.featureDescription}
                    >
                      {feature.description}
                    </Text>
                  </View>
                </View>
              </Card>
            ))}
          </View>

          {/* Action Buttons */}
          <View style={styles.actionContainer}>
            <Button
              title="Get Started"
              onPress={handleGetStarted}
              variant="primary"
              size="large"
              fullWidth
              gradient
              style={styles.primaryButton}
            />
            
            <TouchableOpacity onPress={() => navigation.navigate('Login' as never)}>
              <Text
                variant="body"
                color="LOGO_GOLD"
                align="center"
                weight="medium"
                style={styles.loginLink}
              >
                Already have an account? Sign in
              </Text>
            </TouchableOpacity>
            
            <Text
              variant="caption"
              color="WHITE"
              align="center"
              style={styles.termsText}
            >
              By continuing, you agree to our{' '}
              <Text variant="caption" weight="medium" style={styles.linkText}>
                Terms of Service
              </Text>
              {' '}and{' '}
              <Text variant="caption" weight="medium" style={styles.linkText}>
                Privacy Policy
              </Text>
            </Text>
          </View>
        </ScrollView>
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
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: theme.spacing.LARGE,
    paddingTop: theme.spacing.HUGE + 20,
    paddingBottom: theme.spacing.LARGE,
  },
  header: {
    alignItems: 'center',
    marginBottom: theme.spacing.EXTRA_LARGE,
  },
  logoContainer: {
    marginBottom: theme.spacing.LARGE,
  },
  miniLogo: {
    width: 60,
    height: 60,
    backgroundColor: theme.colors.LOGO_GREEN,
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: theme.colors.LOGO_GOLD,
    ...theme.shadows.medium,
  },
  logoText: {
    color: theme.colors.WHITE,
    fontSize: 28,
  },
  welcomeTitle: {
    marginBottom: theme.spacing.MEDIUM,
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },
  welcomeSubtitle: {
    opacity: 0.9,
    maxWidth: width * 0.85,
    lineHeight: 24,
    textShadowColor: 'rgba(0, 0, 0, 0.2)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
  featuresContainer: {
    flex: 1,
    marginBottom: theme.spacing.EXTRA_LARGE,
  },
  featureCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    borderRadius: theme.borderRadius.LARGE,
    marginVertical: theme.spacing.SMALL,
  },
  featureContent: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  featureIcon: {
    fontSize: 32,
    marginRight: theme.spacing.MEDIUM,
    marginTop: theme.spacing.EXTRA_SMALL,
  },
  featureText: {
    flex: 1,
  },
  featureTitle: {
    marginBottom: theme.spacing.SMALL,
  },
  featureDescription: {
    lineHeight: 20,
  },
  actionContainer: {
    alignItems: 'center',
  },
  primaryButton: {
    marginBottom: theme.spacing.LARGE,
    ...theme.shadows.medium,
  },
  termsText: {
    opacity: 0.8,
    maxWidth: width * 0.8,
    lineHeight: 18,
  },
  linkText: {
    color: theme.colors.LOGO_GOLD,
    textDecorationLine: 'underline',
  },
  loginLink: {
    marginVertical: theme.spacing.MEDIUM,
    textDecorationLine: 'underline',
  },
});

export default WelcomeScreen;