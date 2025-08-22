import React, { useState } from 'react';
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
import { Text, Button, Card, Input } from '../../components/ui';
import { theme } from '../../theme';
import { VALIDATION } from '../../constants';

const { width, height } = Dimensions.get('window');

const PhoneEntryScreen: React.FC = () => {
  const navigation = useNavigation();
  const [phoneNumber, setPhoneNumber] = useState('');
  const [countryCode, setCountryCode] = useState('+91');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [termsAccepted, setTermsAccepted] = useState(false);

  const validatePhoneNumber = (phone: string) => {
    const phoneRegex = /^[6-9]\d{9}$/;
    return phoneRegex.test(phone);
  };

  const handleSendOTP = async () => {
    setError('');
    
    if (!phoneNumber) {
      setError('Please enter your phone number');
      return;
    }
    
    if (!validatePhoneNumber(phoneNumber)) {
      setError('Please enter a valid 10-digit phone number');
      return;
    }
    
    if (!termsAccepted) {
      setError('Please accept the terms and conditions');
      return;
    }

    setIsLoading(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Navigate to OTP screen
      navigation.navigate('OTPVerification', {
        phoneNumber: `${countryCode}${phoneNumber}`,
      });
    } catch (err) {
      setError('Failed to send OTP. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleBack = () => {
    navigation.goBack();
  };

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
          keyboardShouldPersistTaps="handled"
        >
          {/* Header */}
          <View style={styles.header}>
            <TouchableOpacity onPress={handleBack} style={styles.backButton}>
              <Text variant="heading" color="WHITE">←</Text>
            </TouchableOpacity>
            
            <Text
              variant="heading"
              weight="bold"
              color="WHITE"
              align="center"
              style={styles.title}
            >
              Enter Your Phone Number
            </Text>
            
            <Text
              variant="body"
              color="WHITE"
              align="center"
              style={styles.subtitle}
            >
              We'll send you a verification code to confirm your number
            </Text>
          </View>

          {/* Form Card */}
          <Card
            variant="default"
            padding="large"
            style={styles.formCard}
          >
            <View style={styles.formContent}>
              {/* Country Code and Phone Input */}
              <View style={styles.phoneInputContainer}>
                <View style={styles.countryCodeContainer}>
                  <TouchableOpacity style={styles.countryCodeButton}>
                    <Text variant="body" weight="medium" color="TEXT_PRIMARY">
                      🇮🇳 {countryCode}
                    </Text>
                  </TouchableOpacity>
                </View>
                
                <View style={styles.phoneInputWrapper}>
                  <Input
                    value={phoneNumber}
                    onChangeText={setPhoneNumber}
                    placeholder="Enter phone number"
                    keyboardType="phone-pad"
                    maxLength={VALIDATION.PHONE_NUMBER_LENGTH}
                    error={error}
                    style={styles.phoneInput}
                  />
                </View>
              </View>

              {/* Terms and Conditions */}
              <TouchableOpacity
                style={styles.termsContainer}
                onPress={() => setTermsAccepted(!termsAccepted)}
              >
                <View style={[
                  styles.checkbox,
                  termsAccepted && styles.checkboxChecked
                ]}>
                  {termsAccepted && (
                    <Text variant="caption" color="WHITE" weight="bold">✓</Text>
                  )}
                </View>
                <Text variant="body" color="TEXT_SECONDARY" style={styles.termsText}>
                  I agree to the{' '}
                  <Text variant="body" weight="medium" color="ACCENT_MINT">
                    Terms of Service
                  </Text>
                  {' '}and{' '}
                  <Text variant="body" weight="medium" color="ACCENT_MINT">
                    Privacy Policy
                  </Text>
                </Text>
              </TouchableOpacity>

              {/* Send OTP Button */}
              <Button
                title="Send OTP"
                onPress={handleSendOTP}
                variant="primary"
                size="large"
                fullWidth
                loading={isLoading}
                disabled={isLoading}
                gradient
                style={styles.sendButton}
              />

              {/* Alternative Login */}
              <TouchableOpacity
                onPress={() => navigation.navigate('Login' as never)}
                style={styles.alternativeLoginButton}
              >
                <Text variant="body" color="ACCENT_MINT" weight="medium">
                  Already have an account? Sign in
                </Text>
              </TouchableOpacity>
              
              {/* Support Info */}
              <View style={styles.supportContainer}>
                <Text variant="caption" color="TEXT_GRAY" align="center">
                  Having trouble? Contact our support team
                </Text>
                <TouchableOpacity style={styles.supportButton}>
                  <Text variant="caption" weight="medium" color="ACCENT_MINT">
                    Get Help
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          </Card>

          {/* Security Info */}
          <View style={styles.securityInfo}>
            <Text variant="caption" color="WHITE" align="center" style={styles.securityText}>
              🔒 Your phone number is secure and will only be used for verification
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
    marginBottom: theme.spacing.EXTRA_LARGE,
  },
  backButton: {
    alignSelf: 'flex-start',
    padding: theme.spacing.SMALL,
    marginBottom: theme.spacing.LARGE,
  },
  title: {
    marginBottom: theme.spacing.MEDIUM,
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },
  subtitle: {
    opacity: 0.9,
    maxWidth: width * 0.8,
    alignSelf: 'center',
    lineHeight: 22,
  },
  formCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.98)',
    borderRadius: theme.borderRadius.EXTRA_LARGE,
    marginBottom: theme.spacing.LARGE,
    ...theme.shadows.large,
  },
  formContent: {
    alignItems: 'center',
  },
  phoneInputContainer: {
    flexDirection: 'row',
    width: '100%',
    marginBottom: theme.spacing.LARGE,
  },
  countryCodeContainer: {
    marginRight: theme.spacing.MEDIUM,
  },
  countryCodeButton: {
    backgroundColor: theme.colors.BACKGROUND,
    borderWidth: 1,
    borderColor: theme.colors.CARD_SHADOW,
    borderRadius: theme.borderRadius.MEDIUM,
    paddingHorizontal: theme.spacing.MEDIUM,
    paddingVertical: theme.spacing.MEDIUM + 2,
    minHeight: 48,
    justifyContent: 'center',
    ...theme.shadows.small,
  },
  phoneInputWrapper: {
    flex: 1,
  },
  phoneInput: {
    marginBottom: 0,
  },
  termsContainer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    width: '100%',
    marginBottom: theme.spacing.LARGE,
  },
  checkbox: {
    width: 20,
    height: 20,
    borderWidth: 2,
    borderColor: theme.colors.CARD_SHADOW,
    borderRadius: 4,
    marginRight: theme.spacing.SMALL,
    marginTop: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxChecked: {
    backgroundColor: theme.colors.ACCENT_MINT,
    borderColor: theme.colors.ACCENT_MINT,
  },
  termsText: {
    flex: 1,
    lineHeight: 20,
  },
  sendButton: {
    marginBottom: theme.spacing.LARGE,
    ...theme.shadows.medium,
  },
  supportContainer: {
    alignItems: 'center',
  },
  supportButton: {
    marginTop: theme.spacing.SMALL,
    padding: theme.spacing.SMALL,
  },
  securityInfo: {
    alignItems: 'center',
    paddingHorizontal: theme.spacing.MEDIUM,
  },
  securityText: {
    opacity: 0.8,
    lineHeight: 18,
  },
  alternativeLoginButton: {
    marginVertical: theme.spacing.MEDIUM,
    padding: theme.spacing.SMALL,
  },
});

export default PhoneEntryScreen;