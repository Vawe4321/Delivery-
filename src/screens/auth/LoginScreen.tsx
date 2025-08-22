import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StatusBar,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { useSendOTPMutation } from '../../store/api';
import { useAppDispatch } from '../../store';
import { setRegistrationStep } from '../../store/slices/authSlice';
import { Text } from '../../components/ui';
import { COLORS, FONTS, FONT_SIZES, SPACING, BORDER_RADIUS } from '../../constants';
import { RootStackParamList } from '../../types';

type LoginScreenNavigationProp = StackNavigationProp<RootStackParamList, 'Login'>;

const LoginScreen: React.FC = () => {
  const navigation = useNavigation<LoginScreenNavigationProp>();
  const dispatch = useAppDispatch();
  const [sendOTP, { isLoading }] = useSendOTPMutation();
  
  // Hardcoded values for demo/testing
  const DEMO_PHONE = '9876543210';
  const DEMO_PASSWORD = '123456';

  const [phoneNumber, setPhoneNumber] = useState(DEMO_PHONE);
  const [password, setPassword] = useState(DEMO_PASSWORD);

  const validatePhoneNumber = (): boolean => {
    if (!phoneNumber.trim()) {
      Alert.alert('Error', 'Please enter your phone number');
      return false;
    }
    
    if (phoneNumber.length !== 10) {
      Alert.alert('Error', 'Please enter a valid 10-digit phone number');
      return false;
    }
    
    // Check if phone number matches hardcoded demo phone
    if (phoneNumber !== DEMO_PHONE) {
      Alert.alert('Demo Mode', `Please use demo phone number: ${DEMO_PHONE}`);
      return false;
    }
    
    // In demo mode also check password matches
    if (password !== DEMO_PASSWORD) {
      Alert.alert('Demo Mode', `Please use demo password: ${DEMO_PASSWORD}`);
      return false;
    }

    return true;
  };

  const handleSendOTP = async () => {
    if (!validatePhoneNumber()) return;

    try {
      // For demo purposes, simulate successful OTP send without API call
      if (phoneNumber === DEMO_PHONE) {
        // Simulate loading delay
        await new Promise(resolve => setTimeout(resolve, 1000));
        navigation.navigate('OTPVerification', { phoneNumber });
        return;
      }

      // Original API call (kept for reference)
      const result = await sendOTP({ phoneNumber }).unwrap();
      
      if (result.success) {
        navigation.navigate('OTPVerification', { phoneNumber });
      }
    } catch (error: any) {
      Alert.alert(
        'Failed to send OTP',
        error?.data?.message || 'Failed to send OTP. Please try again.'
      );
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar backgroundColor={COLORS.WHITE} barStyle="dark-content" />
      
      <ScrollView 
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* Header */}
        <View style={styles.header}>
          <Text variant="heading" color="TEXT_PRIMARY" weight="bold">Welcome Back</Text>
          <Text variant="body" color="TEXT_SECONDARY" align="center">
            Please enter your phone number to login to your account
          </Text>
        </View>

        {/* Phone Number Input */
        }
        <View style={styles.inputGroup}>
          <Text variant="body" color="TEXT_PRIMARY" weight="medium">Phone Number</Text>
          <TextInput
            style={styles.textInput}
            value={phoneNumber}
            onChangeText={setPhoneNumber}
            placeholder="Enter your phone number"
            placeholderTextColor={COLORS.TEXT_GRAY}
            keyboardType="phone-pad"
            maxLength={10}
          />
        </View>

        {/* Password Input (Demo) */}
        <View style={styles.inputGroup}>
          <Text variant="body" color="TEXT_PRIMARY" weight="medium">Password</Text>
          <TextInput
            style={styles.textInput}
            value={password}
            onChangeText={setPassword}
            placeholder="Enter your password"
            placeholderTextColor={COLORS.TEXT_GRAY}
            secureTextEntry
          />
        </View>

        {/* Send OTP Button */}
        <TouchableOpacity
          style={[styles.sendOTPButton, isLoading && styles.sendOTPButtonDisabled]}
          onPress={handleSendOTP}
          disabled={isLoading}
          activeOpacity={0.8}
        >
          {isLoading ? (
            <ActivityIndicator size="small" color={COLORS.WHITE} />
          ) : (
            <Text color="WHITE" weight="medium">Send OTP</Text>
          )}
        </TouchableOpacity>

        {/* Alternative Login */}
        <TouchableOpacity
          onPress={() => navigation.navigate('Registration' as never)}
          style={styles.alternativeLoginButton}
        >
          <Text variant="body" color="ACCENT_MINT" weight="medium" align="center">
            Don't have an account? Register
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.WHITE,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: SPACING.LARGE,
    paddingTop: SPACING.LARGE,
    paddingBottom: SPACING.EXTRA_LARGE,
  },
  header: {
    alignItems: 'center',
    marginBottom: SPACING.EXTRA_LARGE,
  },
  inputGroup: {
    marginBottom: SPACING.EXTRA_LARGE,
  },
  textInput: {
    borderWidth: 1,
    borderColor: COLORS.CARD_SHADOW,
    borderRadius: BORDER_RADIUS.MEDIUM,
    paddingHorizontal: SPACING.MEDIUM,
    paddingVertical: SPACING.MEDIUM,
    fontSize: FONT_SIZES.MEDIUM,
    fontFamily: FONTS.REGULAR,
    color: COLORS.TEXT_PRIMARY,
    backgroundColor: COLORS.WHITE,
  },
  sendOTPButton: {
    backgroundColor: COLORS.ACCENT_MINT,
    paddingVertical: SPACING.MEDIUM,
    borderRadius: BORDER_RADIUS.MEDIUM,
    alignItems: 'center',
    marginTop: SPACING.LARGE,
    shadowColor: COLORS.ACCENT_MINT,
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  sendOTPButtonDisabled: {
    backgroundColor: COLORS.CARD_SHADOW,
    shadowOpacity: 0,
    elevation: 0,
  },
  alternativeLoginButton: {
    marginVertical: SPACING.MEDIUM,
    padding: SPACING.SMALL,
  },
});

export default LoginScreen;