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
import { useRegisterMutation } from '../../store/api';
import { useAppDispatch } from '../../store';
import { setRegistrationStep } from '../../store/slices/authSlice';
import { Text } from '../../components/ui';
import { COLORS, FONTS, FONT_SIZES, SPACING, BORDER_RADIUS } from '../../constants';
import { RootStackParamList, RegistrationFormData } from '../../types';

type RegistrationScreenNavigationProp = StackNavigationProp<RootStackParamList, 'Registration'>;

const RegistrationScreen: React.FC = () => {
  const navigation = useNavigation<RegistrationScreenNavigationProp>();
  const dispatch = useAppDispatch();
  const [register, { isLoading }] = useRegisterMutation();

  const [formData, setFormData] = useState<RegistrationFormData>({
    firstName: '',
    lastName: '',
    email: '',
    dateOfBirth: '',
    gender: 'male',
    address: {
      street: '',
      city: '',
      state: '',
      pinCode: '',
      latitude: 0,
      longitude: 0,
    },
    emergencyContact: {
      name: '',
      phone: '',
      relationship: '',
    },
  });

  const handleInputChange = (field: string, value: string) => {
    if (field.includes('.')) {
      const [parent, child] = field.split('.');
      setFormData(prev => ({
        ...prev,
        [parent]: {
          ...(prev[parent as keyof RegistrationFormData] as any),
          [child]: value,
        },
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [field]: value,
      }));
    }
  };

  const validateForm = (): boolean => {
    if (!formData.firstName.trim()) {
      Alert.alert('Error', 'Please enter your first name');
      return false;
    }
    if (!formData.lastName.trim()) {
      Alert.alert('Error', 'Please enter your last name');
      return false;
    }
    if (!formData.email.trim()) {
      Alert.alert('Error', 'Please enter your email address');
      return false;
    }
    if (!formData.address.street.trim()) {
      Alert.alert('Error', 'Please enter your address');
      return false;
    }
    if (!formData.address.city.trim()) {
      Alert.alert('Error', 'Please enter your city');
      return false;
    }
    if (!formData.emergencyContact.name.trim()) {
      Alert.alert('Error', 'Please enter emergency contact name');
      return false;
    }
    if (!formData.emergencyContact.phone.trim()) {
      Alert.alert('Error', 'Please enter emergency contact phone');
      return false;
    }
    return true;
  };

  const handleSubmit = async () => {
    if (!validateForm()) return;

    try {
      const formDataToSend = new FormData();
      formDataToSend.append('firstName', formData.firstName);
      formDataToSend.append('lastName', formData.lastName);
      formDataToSend.append('email', formData.email);
      formDataToSend.append('dateOfBirth', formData.dateOfBirth);
      formDataToSend.append('gender', formData.gender);
      formDataToSend.append('address', JSON.stringify(formData.address));
      formDataToSend.append('emergencyContact', JSON.stringify(formData.emergencyContact));

      const result = await register(formDataToSend).unwrap();
      
      if (result.success) {
        dispatch(setRegistrationStep(1));
        navigation.navigate('VehicleInfo');
      }
    } catch (error: any) {
      Alert.alert(
        'Registration Failed',
        error?.data?.message || 'Failed to register. Please try again.'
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
          <Text variant="heading" color="TEXT_PRIMARY" weight="bold">Personal Information</Text>
          <Text variant="body" color="TEXT_SECONDARY" align="center">
            Please provide your details to create your delivery partner account
          </Text>
        </View>

        {/* Personal Details Section */}
        <View style={styles.section}>
          <Text variant="title" color="TEXT_PRIMARY" weight="medium">Personal Details</Text>
          
          <View style={styles.row}>
            <View style={styles.halfInput}>
              <Text variant="body" color="TEXT_PRIMARY" weight="medium">First Name *</Text>
              <TextInput
                style={styles.textInput}
                value={formData.firstName}
                onChangeText={(value) => handleInputChange('firstName', value)}
                placeholder="Enter first name"
                placeholderTextColor={COLORS.TEXT_GRAY}
              />
            </View>
            
            <View style={styles.halfInput}>
              <Text variant="body" color="TEXT_PRIMARY" weight="medium">Last Name *</Text>
              <TextInput
                style={styles.textInput}
                value={formData.lastName}
                onChangeText={(value) => handleInputChange('lastName', value)}
                placeholder="Enter last name"
                placeholderTextColor={COLORS.TEXT_GRAY}
              />
            </View>
          </View>

          <View style={styles.inputGroup}>
            <Text variant="body" color="TEXT_PRIMARY" weight="medium">Email Address *</Text>
            <TextInput
              style={styles.textInput}
              value={formData.email}
              onChangeText={(value) => handleInputChange('email', value)}
              placeholder="Enter email address"
              placeholderTextColor={COLORS.TEXT_GRAY}
              keyboardType="email-address"
              autoCapitalize="none"
            />
          </View>

          <View style={styles.row}>
            <View style={styles.halfInput}>
              <Text variant="body" color="TEXT_PRIMARY" weight="medium">Date of Birth</Text>
              <TextInput
                style={styles.textInput}
                value={formData.dateOfBirth}
                onChangeText={(value) => handleInputChange('dateOfBirth', value)}
                placeholder="DD/MM/YYYY"
                placeholderTextColor={COLORS.TEXT_GRAY}
              />
            </View>
            
            <View style={styles.halfInput}>
              <Text variant="body" color="TEXT_PRIMARY" weight="medium">Gender</Text>
              <View style={styles.genderContainer}>
                {['male', 'female', 'other'].map((gender) => (
                  <TouchableOpacity
                    key={gender}
                    style={[
                      styles.genderOption,
                      formData.gender === gender && styles.genderOptionSelected,
                    ]}
                    onPress={() => handleInputChange('gender', gender)}
                  >
                    <Text
                      color={formData.gender === gender ? 'WHITE' : 'TEXT_PRIMARY'}
                      style={styles.genderText}
                    >
                      {gender.charAt(0).toUpperCase() + gender.slice(1)}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          </View>
        </View>

        {/* Address Section */}
        <View style={styles.section}>
          <Text variant="title" color="TEXT_PRIMARY" weight="medium">Address Information</Text>
          
          <View style={styles.inputGroup}>
            <Text variant="body" color="TEXT_PRIMARY" weight="medium">Street Address *</Text>
            <TextInput
              style={styles.textInput}
              value={formData.address.street}
              onChangeText={(value) => handleInputChange('address.street', value)}
              placeholder="Enter your address"
              placeholderTextColor={COLORS.TEXT_GRAY}
              multiline
            />
          </View>

          <View style={styles.row}>
            <View style={styles.halfInput}>
              <Text variant="body" color="TEXT_PRIMARY" weight="medium">City *</Text>
              <TextInput
                style={styles.textInput}
                value={formData.address.city}
                onChangeText={(value) => handleInputChange('address.city', value)}
                placeholder="Enter city"
                placeholderTextColor={COLORS.TEXT_GRAY}
              />
            </View>
            
            <View style={styles.halfInput}>
              <Text variant="body" color="TEXT_PRIMARY" weight="medium">State</Text>
              <TextInput
                style={styles.textInput}
                value={formData.address.state}
                onChangeText={(value) => handleInputChange('address.state', value)}
                placeholder="Enter state"
                placeholderTextColor={COLORS.TEXT_GRAY}
              />
            </View>
          </View>

          <View style={styles.inputGroup}>
            <Text variant="body" color="TEXT_PRIMARY" weight="medium">PIN Code</Text>
            <TextInput
              style={styles.textInput}
              value={formData.address.pinCode}
              onChangeText={(value) => handleInputChange('address.pinCode', value)}
              placeholder="Enter PIN code"
              placeholderTextColor={COLORS.TEXT_GRAY}
              keyboardType="numeric"
              maxLength={6}
            />
          </View>
        </View>

        {/* Emergency Contact Section */}
        <View style={styles.section}>
          <Text variant="title" color="TEXT_PRIMARY" weight="medium">Emergency Contact</Text>
          
          <View style={styles.inputGroup}>
            <Text variant="body" color="TEXT_PRIMARY" weight="medium">Contact Name *</Text>
            <TextInput
              style={styles.textInput}
              value={formData.emergencyContact.name}
              onChangeText={(value) => handleInputChange('emergencyContact.name', value)}
              placeholder="Enter contact name"
              placeholderTextColor={COLORS.TEXT_GRAY}
            />
          </View>

          <View style={styles.row}>
            <View style={styles.halfInput}>
              <Text variant="body" color="TEXT_PRIMARY" weight="medium">Phone Number *</Text>
              <TextInput
                style={styles.textInput}
                value={formData.emergencyContact.phone}
                onChangeText={(value) => handleInputChange('emergencyContact.phone', value)}
                placeholder="Enter phone number"
                placeholderTextColor={COLORS.TEXT_GRAY}
                keyboardType="phone-pad"
              />
            </View>
            
            <View style={styles.halfInput}>
              <Text variant="body" color="TEXT_PRIMARY" weight="medium">Relationship</Text>
              <TextInput
                style={styles.textInput}
                value={formData.emergencyContact.relationship}
                onChangeText={(value) => handleInputChange('emergencyContact.relationship', value)}
                placeholder="e.g., Father, Mother"
                placeholderTextColor={COLORS.TEXT_GRAY}
              />
            </View>
          </View>
        </View>

        {/* Alternative Login */}
        <TouchableOpacity
          onPress={() => navigation.navigate('Login' as never)}
          style={styles.alternativeLoginButton}
        >
          <Text variant="body" color="ACCENT_MINT" weight="medium" align="center">
            Already have an account? Sign in
          </Text>
        </TouchableOpacity>
        
        {/* Continue Button */}
        <TouchableOpacity
          style={[styles.continueButton, isLoading && styles.continueButtonDisabled]}
          onPress={handleSubmit}
          disabled={isLoading}
          activeOpacity={0.8}
        >
          {isLoading ? (
            <ActivityIndicator size="small" color={COLORS.WHITE} />
          ) : (
            <Text color="WHITE" weight="medium">{`Continue`}</Text>
          )}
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
  title: {
    fontSize: FONT_SIZES.HEADING,
    fontFamily: FONTS.BOLD,
    color: COLORS.TEXT_PRIMARY,
    marginBottom: SPACING.SMALL,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: FONT_SIZES.MEDIUM,
    fontFamily: FONTS.REGULAR,
    color: COLORS.TEXT_SECONDARY,
    textAlign: 'center',
    lineHeight: 22,
    paddingHorizontal: SPACING.MEDIUM,
  },
  section: {
    marginBottom: SPACING.EXTRA_LARGE,
  },
  sectionTitle: {
    fontSize: FONT_SIZES.LARGE,
    fontFamily: FONTS.MEDIUM,
    color: COLORS.TEXT_PRIMARY,
    marginBottom: SPACING.MEDIUM,
  },
  inputGroup: {
    marginBottom: SPACING.MEDIUM,
  },
  inputLabel: {
    fontSize: FONT_SIZES.MEDIUM,
    fontFamily: FONTS.MEDIUM,
    color: COLORS.TEXT_PRIMARY,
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
    color: COLORS.TEXT_PRIMARY,
    backgroundColor: COLORS.WHITE,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: SPACING.MEDIUM,
  },
  halfInput: {
    flex: 0.48,
  },
  genderContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  genderOption: {
    flex: 1,
    paddingVertical: SPACING.SMALL,
    paddingHorizontal: SPACING.SMALL,
    borderWidth: 1,
    borderColor: COLORS.CARD_SHADOW,
    borderRadius: BORDER_RADIUS.SMALL,
    alignItems: 'center',
    marginHorizontal: 2,
  },
  genderOptionSelected: {
    backgroundColor: COLORS.ACCENT_MINT,
    borderColor: COLORS.ACCENT_MINT,
  },
  genderText: {
    fontSize: FONT_SIZES.SMALL,
    fontFamily: FONTS.REGULAR,
    color: COLORS.TEXT_PRIMARY,
  },
  genderTextSelected: {
    color: COLORS.WHITE,
  },
  continueButton: {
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
  continueButtonDisabled: {
    backgroundColor: COLORS.CARD_SHADOW,
    shadowOpacity: 0,
    elevation: 0,
  },
  continueButtonText: {
    fontSize: FONT_SIZES.LARGE,
    fontFamily: FONTS.MEDIUM,
    color: COLORS.WHITE,
  },
  alternativeLoginButton: {
    marginVertical: SPACING.MEDIUM,
    padding: SPACING.SMALL,
  },
});

export default RegistrationScreen;