import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  StatusBar,
  Alert,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { useNavigation } from '@react-navigation/native';
import { COLORS, FONTS, FONT_SIZES, SPACING, BORDER_RADIUS } from '../../constants';

const BankDetailsScreen: React.FC = () => {
  const navigation = useNavigation();
  
  const [formData, setFormData] = useState({
    aadhaarNumber: '',
    panNumber: '',
    bankAccountNumber: '',
    ifscCode: '',
  });

  const handleSave = () => {
    // Validate form data
    if (!formData.aadhaarNumber || !formData.panNumber || !formData.bankAccountNumber || !formData.ifscCode) {
      Alert.alert('Error', 'Please fill all fields');
      return;
    }
    
    // Save logic here
    Alert.alert('Success', 'Bank details saved successfully', [
      { text: 'OK', onPress: () => navigation.goBack() }
    ]);
  };

  const FormField = ({ 
    label, 
    value, 
    onChangeText, 
    placeholder,
    keyboardType = 'default' 
  }: { 
    label: string; 
    value: string; 
    onChangeText: (text: string) => void;
    placeholder: string;
    keyboardType?: 'default' | 'numeric';
  }) => (
    <View style={styles.formField}>
      <Text style={styles.fieldLabel}>{label}</Text>
      <TextInput
        style={styles.textInput}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        keyboardType={keyboardType}
        placeholderTextColor={COLORS.TEXT_GRAY}
      />
    </View>
  );

  return (
    <View style={styles.container}>
      <StatusBar backgroundColor={COLORS.WHITE} barStyle="dark-content" />
      
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Icon name="arrow-back" size={24} color={COLORS.TEXT_PRIMARY} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Bank Details</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.formContainer}>
          <FormField
            label="Aadhaar Card Number"
            value={formData.aadhaarNumber}
            onChangeText={(text) => setFormData(prev => ({ ...prev, aadhaarNumber: text }))}
            placeholder="Enter 12-digit Aadhaar number"
            keyboardType="numeric"
          />
          
          <FormField
            label="PAN Card Number"
            value={formData.panNumber}
            onChangeText={(text) => setFormData(prev => ({ ...prev, panNumber: text.toUpperCase() }))}
            placeholder="Enter PAN number (e.g., ABCDE1234F)"
          />
          
          <FormField
            label="Bank Account Number"
            value={formData.bankAccountNumber}
            onChangeText={(text) => setFormData(prev => ({ ...prev, bankAccountNumber: text }))}
            placeholder="Enter bank account number"
            keyboardType="numeric"
          />
          
          <FormField
            label="IFSC Code"
            value={formData.ifscCode}
            onChangeText={(text) => setFormData(prev => ({ ...prev, ifscCode: text.toUpperCase() }))}
            placeholder="Enter IFSC code (e.g., SBIN0001234)"
          />
        </View>
      </ScrollView>

      {/* Save Button */}
      <View style={styles.buttonContainer}>
        <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
          <Text style={styles.saveButtonText}>Save</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.WHITE,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.MEDIUM,
    paddingVertical: SPACING.MEDIUM,
    paddingTop: SPACING.LARGE,
    backgroundColor: COLORS.WHITE,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.CARD_SHADOW,
  },
  headerTitle: {
    fontSize: FONT_SIZES.TITLE,
    fontFamily: FONTS.BOLD,
    color: COLORS.TEXT_PRIMARY,
  },
  content: {
    flex: 1,
  },
  formContainer: {
    padding: SPACING.MEDIUM,
  },
  formField: {
    marginBottom: SPACING.LARGE,
  },
  fieldLabel: {
    fontSize: FONT_SIZES.MEDIUM,
    fontFamily: FONTS.BOLD,
    color: COLORS.BLACK,
    marginBottom: SPACING.SMALL,
  },
  textInput: {
    borderWidth: 1,
    borderColor: COLORS.CARD_SHADOW,
    borderRadius: BORDER_RADIUS.MEDIUM,
    paddingHorizontal: SPACING.MEDIUM,
    paddingVertical: SPACING.MEDIUM,
    fontSize: FONT_SIZES.MEDIUM,
    fontFamily: FONTS.REGULAR,
    color: COLORS.BLACK,
    backgroundColor: COLORS.WHITE,
  },
  buttonContainer: {
    padding: SPACING.MEDIUM,
    backgroundColor: COLORS.WHITE,
    borderTopWidth: 1,
    borderTopColor: COLORS.CARD_SHADOW,
  },
  saveButton: {
    backgroundColor: COLORS.ACCENT_MINT,
    paddingVertical: SPACING.MEDIUM,
    borderRadius: BORDER_RADIUS.MEDIUM,
    alignItems: 'center',
    justifyContent: 'center',
  },
  saveButtonText: {
    fontSize: FONT_SIZES.MEDIUM,
    fontFamily: FONTS.BOLD,
    color: COLORS.WHITE,
  },
});

export default BankDetailsScreen;