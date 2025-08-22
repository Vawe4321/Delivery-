import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  StyleSheet,
  StatusBar,
  Dimensions,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Alert,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { useNavigation, useRoute } from '@react-navigation/native';
import { Text, Button, Card } from '../../components/ui';
import { theme } from '../../theme';
import { VALIDATION, TIME_CONSTANTS } from '../../constants';
import { useVerifyOTPMutation } from '../../store/api';
import { useAppDispatch } from '../../store';
import { loginSuccess } from '../../store/slices/authSlice';

const { width, height } = Dimensions.get('window');

const OTPVerificationScreen: React.FC = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const { phoneNumber } = route.params as { phoneNumber: string };
  const dispatch = useAppDispatch();
  const [verifyOTP, { isLoading: isVerifying }] = useVerifyOTPMutation();
  
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [resendTimer, setResendTimer] = useState(TIME_CONSTANTS.OTP_RESEND_TIMEOUT);
  const [canResend, setCanResend] = useState(false);
  
  const otpInputs = useRef<TextInput[]>([]);

  // Hardcoded values for demo/testing
  const DEMO_PHONE = '+919876543210';
  const DEMO_OTP = '123456';

  useEffect(() => {
    const timer = setInterval(() => {
      setResendTimer((prev) => {
        if (prev <= 1) {
          setCanResend(true);
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const handleOtpChange = (value: string, index: number) => {
    if (value.length > 1) return;
    
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);
    setError('');

    // Auto-focus next input
    if (value && index < 5) {
      otpInputs.current[index + 1]?.focus();
    }

    // Auto-verify when all digits are entered
    if (newOtp.every(digit => digit !== '') && newOtp.join('').length === 6) {
      handleVerifyOTP(newOtp.join(''));
    }
  };

  const handleKeyPress = (key: string, index: number) => {
    if (key === 'Backspace' && !otp[index] && index > 0) {
      otpInputs.current[index - 1]?.focus();
    }
  };

  const handleVerifyOTP = async (otpCode?: string) => {
    const otpToVerify = otpCode || otp.join('');
    
    if (otpToVerify.length !== VALIDATION.OTP_LENGTH) {
      setError('Please enter the complete 6-digit OTP');
      return;
    }

    setIsLoading(true);
    setError('');

    // Debug logging
    console.log('Debug OTP Verification:', {
      phoneNumber,
      DEMO_PHONE,
      otpToVerify,
      DEMO_OTP,
      phoneMatch: phoneNumber === DEMO_PHONE,
      otpMatch: otpToVerify === DEMO_OTP
    });

    try {
      // For demo purposes, check hardcoded values first
      if (phoneNumber === DEMO_PHONE && otpToVerify === DEMO_OTP) {
        // Simulate loading delay
        await new Promise(resolve => setTimeout(resolve, 1000));
        
                 // Create mock user data for demo
         const mockUser = {
           id: '1',
           firstName: 'Demo',
           lastName: 'User',
           email: 'demo@example.com',
           phone: '+919876543210',
          dateOfBirth: '1990-01-01',
          gender: 'male' as const,
          profilePhoto: '',
          address: {
            street: '123 Demo Street',
            city: 'Demo City',
            state: 'Demo State',
            pinCode: '123456',
            latitude: 0,
            longitude: 0
          },
          emergencyContact: {
            name: 'Emergency Contact',
            phone: '9999999999',
            relationship: 'Friend'
          },
          isVerified: true,
          rating: 4.5,
          status: 'active' as const,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString()
        };

        // Dispatch login success action with mock data
        dispatch(loginSuccess({
          user: mockUser,
          token: 'demo_access_token_123',
          refreshToken: 'demo_refresh_token_456'
        }));
        
        // Navigate to language selection screen
        navigation.reset({
          index: 0,
          routes: [{ name: 'AppLanguage' as never }],
        });
        return;
      }

      // Check for demo phone with wrong OTP
      if (phoneNumber === DEMO_PHONE && otpToVerify !== DEMO_OTP) {
        setError(`Demo Mode: Expected OTP ${DEMO_OTP}, got ${otpToVerify}`);
        setIsLoading(false);
        // Clear OTP on error
        setOtp(['', '', '', '', '', '']);
        otpInputs.current[0]?.focus();
        return;
      }

      // Check for wrong phone number
      if (phoneNumber !== DEMO_PHONE) {
        setError(`Demo Mode: Expected phone ${DEMO_PHONE}, got ${phoneNumber}`);
        setIsLoading(false);
        return;
      }

      // Original API call (kept for reference)
      const result = await verifyOTP({
        phoneNumber,
        otp: otpToVerify
      }).unwrap();
      
      // If verification is successful and we have user data, log them in
      if (result.data.user) {
        // Dispatch login success action
        dispatch(loginSuccess({
          user: result.data.user,
          token: result.data.token,
          refreshToken: result.data.refreshToken
        }));
        
        // Navigate to language selection screen
        navigation.reset({
          index: 0,
          routes: [{ name: 'AppLanguage' as never }],
        });
      } else {
        // If no user data, navigate to Registration screen
        navigation.navigate('Registration' as never);
      }
    } catch (err: any) {
      setError(err?.data?.message || 'Invalid OTP. Please try again.');
      // Clear OTP on error
      setOtp(['', '', '', '', '', '']);
      otpInputs.current[0]?.focus();
    } finally {
      setIsLoading(false);
    }
  };

  const handleResendOTP = async () => {
    if (!canResend) return;

    setIsLoading(true);
    setError('');

    try {
      // For demo purposes, show the hardcoded OTP
      if (phoneNumber === DEMO_PHONE) {
        Alert.alert('Demo Mode', `Your OTP is: ${DEMO_OTP}`);
      }
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Reset timer
      setResendTimer(TIME_CONSTANTS.OTP_RESEND_TIMEOUT);
      setCanResend(false);
      
      // Clear current OTP
      setOtp(['', '', '', '', '', '']);
      otpInputs.current[0]?.focus();
    } catch (err) {
      setError('Failed to resend OTP. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleBack = () => {
    navigation.goBack();
  };

  const handleEditPhoneNumber = () => {
    navigation.goBack();
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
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
              Verify Your Number
            </Text>
            
            <Text
              variant="body"
              color="WHITE"
              align="center"
              style={styles.subtitle}
            >
              We've sent a 6-digit code to
            </Text>
            
            <View style={styles.phoneContainer}>
              <Text
                variant="title"
                weight="bold"
                color="WHITE"
                align="center"
              >
                {phoneNumber}
              </Text>
              <TouchableOpacity onPress={handleEditPhoneNumber} style={styles.editButton}>
                <Text variant="body" weight="medium" color="LOGO_GOLD">
                  Edit
                </Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* OTP Input Card */}
          <Card
            variant="default"
            padding="large"
            style={styles.otpCard}
          >
            <View style={styles.otpContent}>
              <Text
                variant="body"
                color="TEXT_PRIMARY"
                align="center"
                weight="medium"
                style={styles.otpLabel}
              >
                Enter verification code
              </Text>

              {/* OTP Input Fields */}
              <View style={styles.otpInputContainer}>
                {otp.map((digit, index) => (
                  <TextInput
                    key={index}
                    ref={(ref) => {
                      if (ref) otpInputs.current[index] = ref;
                    }}
                    style={[
                      styles.otpInput,
                      digit && styles.otpInputFilled,
                      error && styles.otpInputError,
                    ]}
                    value={digit}
                    onChangeText={(value) => handleOtpChange(value, index)}
                    onKeyPress={({ nativeEvent }) => handleKeyPress(nativeEvent.key, index)}
                    keyboardType="numeric"
                    maxLength={1}
                    selectTextOnFocus
                    autoFocus={index === 0}
                  />
                ))}
              </View>

              {error && (
                <Text variant="body" color="ERROR" align="center" style={styles.errorText}>
                  {error}
                </Text>
              )}

              {/* Verify Button */}
              <Button
                title="Verify OTP"
                onPress={() => handleVerifyOTP()}
                variant="primary"
                size="large"
                fullWidth
                loading={isLoading || isVerifying}
                disabled={isLoading || isVerifying || otp.join('').length !== 6}
                gradient
                style={styles.verifyButton}
              />

              {/* Resend Section */}
              <View style={styles.resendContainer}>
                {!canResend ? (
                  <Text variant="body" color="TEXT_GRAY" align="center">
                    Resend code in {formatTime(resendTimer)}
                  </Text>
                ) : (
                  <TouchableOpacity onPress={handleResendOTP} disabled={isLoading}>
                    <Text variant="body" weight="medium" color="ACCENT_MINT" align="center">
                      Resend OTP
                    </Text>
                  </TouchableOpacity>
                )}
              </View>
            </View>
          </Card>

          {/* Alternative Login */}
          <TouchableOpacity
            onPress={() => navigation.navigate('Login' as never)}
            style={styles.alternativeLoginButton}
          >
            <Text variant="body" color="LOGO_GOLD" weight="medium" align="center">
              Already have an account? Sign in
            </Text>
          </TouchableOpacity>
          
          {/* Help Section */}
          <View style={styles.helpContainer}>
            <Text variant="caption" color="WHITE" align="center" style={styles.helpText}>
              Didn't receive the code? Check your SMS or try resending
            </Text>
            <TouchableOpacity style={styles.supportButton}>
              <Text variant="caption" weight="medium" color="LOGO_GOLD">
                Contact Support
              </Text>
            </TouchableOpacity>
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
    marginBottom: theme.spacing.SMALL,
  },
  phoneContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: theme.spacing.SMALL,
  },
  editButton: {
    marginLeft: theme.spacing.MEDIUM,
    padding: theme.spacing.SMALL,
  },
  otpCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.98)',
    borderRadius: theme.borderRadius.EXTRA_LARGE,
    marginBottom: theme.spacing.LARGE,
    ...theme.shadows.large,
  },
  otpContent: {
    alignItems: 'center',
  },
  otpLabel: {
    marginBottom: theme.spacing.LARGE,
  },
  otpInputContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    marginBottom: theme.spacing.LARGE,
  },
  otpInput: {
    width: 45,
    height: 55,
    borderWidth: 2,
    borderColor: theme.colors.CARD_SHADOW,
    borderRadius: theme.borderRadius.MEDIUM,
    textAlign: 'center',
    fontSize: theme.fontSizes.HEADING,
    fontWeight: 'bold',
    color: theme.colors.TEXT_PRIMARY,
    backgroundColor: theme.colors.WHITE,
    ...theme.shadows.small,
  },
  otpInputFilled: {
    borderColor: theme.colors.ACCENT_MINT,
    backgroundColor: theme.colors.SUCCESS_LIGHT,
  },
  otpInputError: {
    borderColor: theme.colors.ERROR,
  },
  errorText: {
    marginBottom: theme.spacing.MEDIUM,
  },
  verifyButton: {
    marginBottom: theme.spacing.LARGE,
    ...theme.shadows.medium,
  },
  resendContainer: {
    alignItems: 'center',
  },
  helpContainer: {
    alignItems: 'center',
    paddingHorizontal: theme.spacing.MEDIUM,
  },
  helpText: {
    opacity: 0.8,
    lineHeight: 18,
    marginBottom: theme.spacing.SMALL,
  },
  supportButton: {
    padding: theme.spacing.SMALL,
  },
  alternativeLoginButton: {
    marginVertical: theme.spacing.MEDIUM,
    padding: theme.spacing.SMALL,
  },
});

export default OTPVerificationScreen;