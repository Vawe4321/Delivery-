import React, { useState } from 'react';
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
import { useNavigation } from '@react-navigation/native';
import { Text, Button } from '../../components/ui';
import { theme } from '../../theme';

const { width, height } = Dimensions.get('window');

const AadharOTPVerificationScreen: React.FC = () => {
  const navigation = useNavigation();
  const [otp, setOtp] = useState<string>('');

  const handleContinue = () => {
    if (!otp) {
      Alert.alert('Error', 'Please enter the OTP');
      return;
    }
    
    // Proceed to PAN details after OTP
    navigation.navigate('PanDetails' as never);
  };

  const handleBack = () => {
    navigation.goBack();
  };

  const handleHelp = () => {
    // Navigate to help/support screen
    console.log('Help pressed');
  };

  const handleMenu = () => {
    // Show menu options
    console.log('Menu pressed');
  };

  const handleResendOTP = () => {
    Alert.alert('Success', 'OTP has been resent to your registered mobile number');
  };

  const handleSubmitPhoto = () => {
    // Navigate back to Aadhar verification screen
    navigation.navigate('AadharVerification' as never);
  };

  const handleDoLater = () => {
    Alert.alert(
      'Skip Verification',
      'You can complete Aadhar verification later. Continue to main app?',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Continue',
          onPress: () => {
            navigation.reset({
              index: 0,
              routes: [{ name: 'Main' as never }],
            });
          },
        },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <StatusBar
        barStyle="dark-content"
        backgroundColor="#FFFFFF"
        translucent
      />
      
      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={handleBack} style={styles.backButton}>
            <Text style={styles.backIcon}>←</Text>
          </TouchableOpacity>
          
          <View style={styles.headerRight}>
            <TouchableOpacity onPress={handleHelp} style={styles.helpButton}>
              <Text style={styles.helpIcon}>🎧</Text>
              <Text style={styles.helpText}>Help</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={handleMenu} style={styles.menuButton}>
              <Text style={styles.menuIcon}>⋮</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Content */}
        <View style={styles.content}>
          {/* Title Section */}
          <View style={styles.titleSection}>
            <Text style={styles.mainTitle}>
              Enter OTP shared on your registered mobile number
            </Text>
          </View>

          {/* OTP Input */}
          <View style={styles.otpSection}>
            <View style={styles.inputContainer}>
              <TextInput
                style={styles.input}
                placeholder="Aadhar OTP"
                placeholderTextColor="#999"
                value={otp}
                onChangeText={setOtp}
                keyboardType="numeric"
                maxLength={6}
              />
            </View>
          </View>

          {/* Resend OTP */}
          <View style={styles.resendSection}>
            <Text style={styles.resendText}>Did not get OTP?</Text>
            <TouchableOpacity onPress={handleResendOTP}>
              <Text style={styles.resendLink}>Resend OTP</Text>
            </TouchableOpacity>
          </View>

          {/* Separator */}
          <View style={styles.separator}>
            <Text style={styles.separatorText}>or</Text>
          </View>

          {/* Submit Photo Option */}
          <View style={styles.photoSection}>
            <TouchableOpacity
              style={styles.photoButton}
              onPress={handleSubmitPhoto}
            >
              <Text style={styles.photoIcon}>↑</Text>
              <Text style={styles.photoText}>Submit Aadhar photo</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>

      {/* Bottom Buttons */}
      <View style={styles.bottomContainer}>
        <Button
          title="Continue"
          onPress={handleContinue}
          variant="primary"
          size="large"
          fullWidth
          disabled={!otp}
          style={[
            styles.continueButton,
            !otp && styles.continueButtonDisabled
          ]}
        />
        
        <TouchableOpacity
          style={styles.doLaterButton}
          onPress={handleDoLater}
        >
          <Text style={styles.doLaterText}>I will do it later</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 20,
    paddingTop: 60,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 40,
    paddingTop: 10,
  },
  backButton: {
    padding: 10,
    marginLeft: -10,
  },
  backIcon: {
    fontSize: 24,
    color: '#333',
    fontWeight: 'bold',
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  helpButton: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 15,
  },
  helpIcon: {
    fontSize: 16,
    marginRight: 4,
  },
  helpText: {
    fontSize: 16,
    color: '#333',
  },
  menuButton: {
    padding: 5,
  },
  menuIcon: {
    fontSize: 20,
    color: '#333',
  },
  content: {
    flex: 1,
  },
  titleSection: {
    marginBottom: 30,
  },
  mainTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    lineHeight: 24,
  },
  otpSection: {
    marginBottom: 20,
  },
  inputContainer: {
    marginBottom: 16,
  },
  input: {
    backgroundColor: '#F5F5F5',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 16,
    fontSize: 16,
    color: '#333',
    borderWidth: 1,
    borderColor: '#4CAF50',
  },
  resendSection: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 30,
  },
  resendText: {
    fontSize: 16,
    color: '#333',
    marginRight: 8,
  },
  resendLink: {
    fontSize: 16,
    color: '#4CAF50',
    fontWeight: '500',
  },
  separator: {
    alignItems: 'center',
    marginVertical: 30,
  },
  separatorText: {
    fontSize: 16,
    color: '#666',
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 20,
  },
  photoSection: {
    alignItems: 'center',
  },
  photoButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
  },
  photoIcon: {
    fontSize: 20,
    color: '#4CAF50',
    marginRight: 8,
  },
  photoText: {
    fontSize: 16,
    color: '#4CAF50',
    fontWeight: '500',
  },
  bottomContainer: {
    paddingHorizontal: 20,
    paddingVertical: 20,
    paddingBottom: 40,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#F0F0F0',
  },
  continueButton: {
    backgroundColor: '#4CAF50',
    borderRadius: 12,
    height: 56,
    marginBottom: 16,
  },
  continueButtonDisabled: {
    backgroundColor: '#E0E0E0',
  },
  doLaterButton: {
    alignItems: 'center',
    paddingVertical: 12,
  },
  doLaterText: {
    fontSize: 16,
    color: '#4CAF50',
    fontWeight: '500',
  },
});

export default AadharOTPVerificationScreen;
