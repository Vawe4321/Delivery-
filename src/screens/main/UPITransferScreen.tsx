import React, { useState } from 'react';
import { View, StyleSheet, StatusBar, ScrollView, TextInput, TouchableOpacity, Alert } from 'react-native';
import { Text } from '../../components/ui';
import { COLORS, SPACING, BORDER_RADIUS } from '../../constants';
import Icon from 'react-native-vector-icons/MaterialIcons';

interface UPITransferScreenProps {
  navigation: any;
}

const UPITransferScreen: React.FC<UPITransferScreenProps> = ({ navigation }) => {
  const [upiId, setUpiId] = useState('');

  const handleCopyUpiId = () => {
    if (upiId) {
      Alert.alert('Copied!', 'UPI ID copied to clipboard');
    }
  };

  const handleSubmit = () => {
    if (!upiId.trim()) {
      Alert.alert('Error', 'Please enter your UPI ID');
      return;
    }
    if (!upiId.includes('@')) {
      Alert.alert('Error', 'Please enter a valid UPI ID (e.g., name@bank)');
      return;
    }
    Alert.alert('Success', 'UPI ID saved successfully!');
  };

  return (
    <View style={styles.container}>
      <StatusBar backgroundColor={COLORS.WHITE} barStyle="dark-content" />
      
      {/* Header */}
      <View style={styles.header}>
        <Text variant="heading" weight="bold" color="TEXT_PRIMARY">UPI Transfer</Text>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* UPI Branding Banner */}
        <View style={styles.brandBanner}>
          <Text style={styles.upiName}>UPI Transfer to Swiggy Account</Text>
        </View>

        {/* Instructions Section */}
        <View style={styles.instructionsSection}>
          <Text variant="heading" weight="bold" color="TEXT_PRIMARY" style={styles.sectionTitle}>
            Instructions
          </Text>

          {/* Step 1 */}
          <View style={styles.stepContainer}>
            <View style={styles.stepNumber}>
              <Text style={styles.stepNumberText}>1</Text>
            </View>
            <Text variant="body" color="TEXT_PRIMARY" style={styles.stepText}>
              Open your UPI payment app (Google Pay, PhonePe, Paytm, etc.)
            </Text>
          </View>

          {/* Step 2 */}
          <View style={styles.stepContainer}>
            <View style={styles.stepNumber}>
              <Text style={styles.stepNumberText}>2</Text>
            </View>
            <Text variant="body" color="TEXT_PRIMARY" style={styles.stepText}>
              Click on 'Send Money' or 'Pay' Button
            </Text>
          </View>

          {/* Step 3 - UPI ID Input */}
          <View style={styles.stepContainer}>
            <View style={styles.stepNumber}>
              <Text style={styles.stepNumberText}>3</Text>
            </View>
            <View style={styles.upiInputContainer}>
              <Text variant="body" color="TEXT_PRIMARY" style={styles.stepText}>
                Use the below UPI ID for transferring money to Swiggy account
              </Text>
              
              <View style={styles.inputContainer}>
                <TextInput
                  style={styles.upiInput}
                  placeholder="Enter your UPI ID (e.g., name@bank)"
                  value={upiId}
                  onChangeText={setUpiId}
                  autoCapitalize="none"
                  autoCorrect={false}
                  maxLength={50}
                />
                {upiId.length > 0 && (
                  <TouchableOpacity style={styles.copyButton} onPress={handleCopyUpiId}>
                    <Icon name="content-copy" size={20} color={COLORS.SWIGGY_ORANGE} />
                  </TouchableOpacity>
                )}
              </View>
            </View>
          </View>

          {/* Step 4 */}
          <View style={styles.stepContainer}>
            <View style={styles.stepNumber}>
              <Text style={styles.stepNumberText}>4</Text>
            </View>
            <Text variant="body" color="TEXT_PRIMARY" style={styles.stepText}>
              Enter the amount you want to transfer
            </Text>
          </View>

          {/* Step 5 */}
          <View style={styles.stepContainer}>
            <View style={styles.stepNumber}>
              <Text style={styles.stepNumberText}>5</Text>
            </View>
            <Text variant="body" color="TEXT_PRIMARY" style={styles.stepText}>
              Complete the payment using your UPI PIN
            </Text>
          </View>

          {/* Step 6 */}
          <View style={styles.stepContainer}>
            <View style={styles.stepNumber}>
              <Text style={styles.stepNumberText}>6</Text>
            </View>
            <Text variant="body" color="TEXT_PRIMARY" style={styles.stepText}>
              For any help please reach out to cash.helpdesk@swiggy.in
            </Text>
          </View>
        </View>

        {/* Important Instructions */}
        <View style={styles.importantSection}>
          <Text variant="heading" weight="bold" color="TEXT_PRIMARY" style={styles.sectionTitle}>
            Important Instructions
          </Text>
          
          <View style={styles.bulletPoint}>
            <Text style={styles.bullet}>•</Text>
            <Text variant="body" color="TEXT_PRIMARY" style={styles.bulletText}>
              Below UPI ID is unique for you. Do not share with anyone
            </Text>
          </View>
          
          <View style={styles.bulletPoint}>
            <Text style={styles.bullet}>•</Text>
            <Text variant="body" color="TEXT_PRIMARY" style={styles.bulletText}>
              Minimum transfer amount Rs 10
            </Text>
          </View>
          
          <View style={styles.bulletPoint}>
            <Text style={styles.bullet}>•</Text>
            <Text variant="body" color="TEXT_PRIMARY" style={styles.bulletText}>
              Maximum transfer amount Rs 1,00,000 per day
            </Text>
          </View>
          
          <View style={styles.bulletPoint}>
            <Text style={styles.bullet}>•</Text>
            <Text variant="body" color="TEXT_PRIMARY" style={styles.bulletText}>
              Transfer will be credited within 2-3 business days
            </Text>
          </View>
        </View>

        {/* Submit Button */}
        <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
          <Text variant="body" color="WHITE" weight="bold" align="center">
            Save UPI ID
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
  header: {
    paddingHorizontal: SPACING.LARGE,
    paddingTop: SPACING.LARGE,
    paddingBottom: SPACING.MEDIUM,
    backgroundColor: COLORS.WHITE,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.CARD_SHADOW,
  },
  scrollView: {
    flex: 1,
  },
  brandBanner: {
    backgroundColor: '#00A651',
    paddingVertical: SPACING.LARGE,
    paddingHorizontal: SPACING.LARGE,
    marginHorizontal: SPACING.LARGE,
    marginTop: SPACING.LARGE,
    borderRadius: BORDER_RADIUS.MEDIUM,
  },
  upiName: {
    color: COLORS.WHITE,
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  instructionsSection: {
    marginHorizontal: SPACING.LARGE,
    marginTop: SPACING.LARGE,
  },
  sectionTitle: {
    marginBottom: SPACING.MEDIUM,
  },
  stepContainer: {
    flexDirection: 'row',
    marginBottom: SPACING.MEDIUM,
    alignItems: 'flex-start',
  },
  stepNumber: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: COLORS.LOGO_GREEN,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: SPACING.MEDIUM,
    marginTop: 2,
  },
  stepNumberText: {
    color: COLORS.WHITE,
    fontSize: 12,
    fontWeight: 'bold',
  },
  stepText: {
    flex: 1,
    lineHeight: 22,
  },
  upiInputContainer: {
    flex: 1,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: SPACING.SMALL,
    borderWidth: 1,
    borderColor: COLORS.CARD_SHADOW,
    borderRadius: BORDER_RADIUS.MEDIUM,
    paddingHorizontal: SPACING.MEDIUM,
    backgroundColor: COLORS.WHITE,
  },
  upiInput: {
    flex: 1,
    paddingVertical: SPACING.MEDIUM,
    fontSize: 16,
    color: COLORS.TEXT_PRIMARY,
  },
  copyButton: {
    padding: SPACING.SMALL,
  },
  importantSection: {
    marginHorizontal: SPACING.LARGE,
    marginTop: SPACING.LARGE,
  },
  bulletPoint: {
    flexDirection: 'row',
    marginBottom: SPACING.SMALL,
    alignItems: 'flex-start',
  },
  bullet: {
    fontSize: 16,
    color: COLORS.SWIGGY_ORANGE,
    marginRight: SPACING.SMALL,
    marginTop: 2,
  },
  bulletText: {
    flex: 1,
    lineHeight: 22,
  },
  submitButton: {
    backgroundColor: COLORS.SWIGGY_ORANGE,
    marginHorizontal: SPACING.LARGE,
    marginTop: SPACING.LARGE,
    marginBottom: SPACING.LARGE,
    paddingVertical: SPACING.MEDIUM,
    borderRadius: BORDER_RADIUS.MEDIUM,
  },
});

export default UPITransferScreen; 