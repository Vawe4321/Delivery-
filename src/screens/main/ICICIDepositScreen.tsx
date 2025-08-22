import React, { useState } from 'react';
import { View, StyleSheet, StatusBar, ScrollView, TextInput, TouchableOpacity, Alert } from 'react-native';
import { Text } from '../../components/ui';
import { COLORS, SPACING, BORDER_RADIUS } from '../../constants';
import Icon from 'react-native-vector-icons/MaterialIcons';

interface ICICIDepositScreenProps {
  navigation: any;
}

const ICICIDepositScreen: React.FC<ICICIDepositScreenProps> = ({ navigation }) => {
  const [accountNumber, setAccountNumber] = useState('');

  const handleCopyAccountNumber = () => {
    if (accountNumber) {
      // In a real app, this would copy to clipboard
      Alert.alert('Copied!', 'Account number copied to clipboard');
    }
  };

  const handleSubmit = () => {
    if (!accountNumber.trim()) {
      Alert.alert('Error', 'Please enter your account number');
      return;
    }
    if (accountNumber.length < 10) {
      Alert.alert('Error', 'Please enter a valid account number');
      return;
    }
    Alert.alert('Success', 'Account number saved successfully!');
  };

  return (
    <View style={styles.container}>
      <StatusBar backgroundColor={COLORS.WHITE} barStyle="dark-content" />
      
      {/* Header */}
      <View style={styles.header}>
        <Text variant="heading" weight="bold" color="TEXT_PRIMARY">Deposit Cash</Text>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Bank Branding Banner */}
        <View style={styles.brandBanner}>
          <Text style={styles.bankName}>ICICI Bank</Text>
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
              Visit the nearest ICICI ATM/Bank facility with CDM facility
            </Text>
          </View>

          {/* Step 2 */}
          <View style={styles.stepContainer}>
            <View style={styles.stepNumber}>
              <Text style={styles.stepNumberText}>2</Text>
            </View>
            <Text variant="body" color="TEXT_PRIMARY" style={styles.stepText}>
              Click on 'Cardless Cash Deposit' Button
            </Text>
          </View>

          {/* Step 3 - Account Number Input */}
          <View style={styles.stepContainer}>
            <View style={styles.stepNumber}>
              <Text style={styles.stepNumberText}>3</Text>
            </View>
            <View style={styles.accountInputContainer}>
              <Text variant="body" color="TEXT_PRIMARY" style={styles.stepText}>
                Use the below account number for depositing Float cash into the CDM
              </Text>
              
              <View style={styles.inputContainer}>
                <TextInput
                  style={styles.accountInput}
                  placeholder="Enter your account number"
                  value={accountNumber}
                  onChangeText={setAccountNumber}
                  keyboardType="numeric"
                  maxLength={20}
                />
                {accountNumber.length > 0 && (
                  <TouchableOpacity style={styles.copyButton} onPress={handleCopyAccountNumber}>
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
              Follow on-screen instructions & complete cash deposit
            </Text>
          </View>

          {/* Step 5 */}
          <View style={styles.stepContainer}>
            <View style={styles.stepNumber}>
              <Text style={styles.stepNumberText}>5</Text>
            </View>
            <Text variant="body" color="TEXT_PRIMARY" style={styles.stepText}>
              Collect receipt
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
              Below account number is unique for you. Do not share with anyone
            </Text>
          </View>
          
          <View style={styles.bulletPoint}>
            <Text style={styles.bullet}>•</Text>
            <Text variant="body" color="TEXT_PRIMARY" style={styles.bulletText}>
              Minimum deposit amount Rs 100
            </Text>
          </View>
          
          <View style={styles.bulletPoint}>
            <Text style={styles.bullet}>•</Text>
            <Text variant="body" color="TEXT_PRIMARY" style={styles.bulletText}>
              Only 100, 500 & 2000 notes accepted
            </Text>
          </View>
        </View>

        {/* Submit Button */}
        <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
          <Text variant="body" color="WHITE" weight="bold" align="center">
            Save Account Number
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
    backgroundColor: '#FF6600',
    paddingVertical: SPACING.LARGE,
    paddingHorizontal: SPACING.LARGE,
    marginHorizontal: SPACING.LARGE,
    marginTop: SPACING.LARGE,
    borderRadius: BORDER_RADIUS.MEDIUM,
  },
  bankName: {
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
  accountInputContainer: {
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
  accountInput: {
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

export default ICICIDepositScreen; 