import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  StatusBar,
  Dimensions,
  ScrollView,
  TouchableOpacity,
  TextInput,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Text, Button } from '../../components/ui';
import { theme } from '../../theme';

const { width, height } = Dimensions.get('window');

const BankDetailsScreen: React.FC = () => {
  const navigation = useNavigation();
  const [accountNumber, setAccountNumber] = useState<string>('');
  const [reAccountNumber, setReAccountNumber] = useState<string>('');
  const [bankName, setBankName] = useState<string>('');
  const [ifscCode, setIfscCode] = useState<string>('');

  const handleVerifyBankDetails = () => {
    if (!accountNumber || !reAccountNumber || !bankName || !ifscCode) return;
    
    // Navigate to Aadhar verification screen
    navigation.navigate('AadharVerification' as never);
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
          
          <Text style={styles.headerTitle}>Create your profile</Text>
          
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

        {/* Progress Bar */}
        <View style={styles.progressContainer}>
          <View style={styles.progressBar}>
            <View style={styles.progressFill} />
          </View>
        </View>

        {/* Content */}
        <View style={styles.content}>
          {/* Title Section */}
          <View style={styles.titleSection}>
            <Text style={styles.mainTitle}>Provide your bank details</Text>
            <Text style={styles.subtitle}>
              Your earnings will be transferred to this bank account every week
            </Text>
          </View>

          {/* Input Fields */}
          <View style={styles.inputSection}>
            <View style={styles.inputContainer}>
              <TextInput
                style={styles.input}
                placeholder="Account number"
                placeholderTextColor="#999"
                value={accountNumber}
                onChangeText={setAccountNumber}
                keyboardType="numeric"
              />
            </View>
            
            <View style={styles.inputContainer}>
              <TextInput
                style={styles.input}
                placeholder="Re-enter account number"
                placeholderTextColor="#999"
                value={reAccountNumber}
                onChangeText={setReAccountNumber}
                keyboardType="numeric"
              />
            </View>
            
            <View style={styles.inputContainer}>
              <View style={styles.bankInputContainer}>
                <TextInput
                  style={styles.bankInput}
                  placeholder="Bank name"
                  placeholderTextColor="#999"
                  value={bankName}
                  onChangeText={setBankName}
                />
                <Text style={styles.dropdownIcon}>▼</Text>
              </View>
            </View>
            
            <View style={styles.inputContainer}>
              <TextInput
                style={styles.input}
                placeholder="IFSC code"
                placeholderTextColor="#999"
                value={ifscCode}
                onChangeText={setIfscCode}
                autoCapitalize="characters"
              />
            </View>
          </View>

          {/* Hint Box */}
          <View style={styles.hintContainer}>
            <Text style={styles.hintText}>
              Ex: HDFC0001234. You can find it on your passbook or chequebook
            </Text>
          </View>
        </View>
      </ScrollView>

      {/* Bottom Verify Button */}
      <View style={styles.bottomContainer}>
        <Button
          title="Verify bank details"
          onPress={handleVerifyBankDetails}
          variant="primary"
          size="large"
          fullWidth
          disabled={!accountNumber || !reAccountNumber || !bankName || !ifscCode}
          style={[
            styles.verifyButton,
            (!accountNumber || !reAccountNumber || !bankName || !ifscCode) && styles.verifyButtonDisabled
          ]}
        />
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
    marginBottom: 20,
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
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    flex: 1,
    textAlign: 'center',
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
  progressContainer: {
    marginBottom: 30,
  },
  progressBar: {
    height: 4,
    backgroundColor: '#E0E0E0',
    borderRadius: 2,
  },
  progressFill: {
    height: 4,
    backgroundColor: '#4CAF50',
    borderRadius: 2,
    width: '33%',
  },
  content: {
    flex: 1,
  },
  titleSection: {
    marginBottom: 30,
  },
  mainTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
    lineHeight: 32,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    lineHeight: 24,
  },
  inputSection: {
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
    borderColor: '#E0E0E0',
  },
  bankInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F5F5F5',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  bankInput: {
    flex: 1,
    paddingHorizontal: 16,
    paddingVertical: 16,
    fontSize: 16,
    color: '#333',
  },
  dropdownIcon: {
    fontSize: 12,
    color: '#666',
    marginRight: 16,
  },
  hintContainer: {
    backgroundColor: '#F5F5F5',
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
  },
  hintText: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
  },
  bottomContainer: {
    paddingHorizontal: 20,
    paddingVertical: 20,
    paddingBottom: 40,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#F0F0F0',
  },
  verifyButton: {
    backgroundColor: '#4CAF50',
    borderRadius: 12,
    height: 56,
  },
  verifyButtonDisabled: {
    backgroundColor: '#E0E0E0',
  },
});

export default BankDetailsScreen;