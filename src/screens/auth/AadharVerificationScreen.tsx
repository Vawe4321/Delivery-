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
  Image,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Text, Button } from '../../components/ui';
import { theme } from '../../theme';
import { launchCamera, launchImageLibrary } from 'react-native-image-picker';

const { width, height } = Dimensions.get('window');

const AadharVerificationScreen: React.FC = () => {
  const navigation = useNavigation();
  const [aadharNumber, setAadharNumber] = useState<string>('');
  const [frontImage, setFrontImage] = useState<string>('');
  const [backImage, setBackImage] = useState<string>('');

  const handleContinue = () => {
    if (!aadharNumber) {
      Alert.alert('Error', 'Please enter your Aadhar number');
      return;
    }
    
    // Navigate to Aadhar OTP verification
    navigation.navigate('AadharOTPVerification' as never);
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

  const openCamera = (type: 'front' | 'back') => {
    const options = {
      mediaType: 'photo',
      quality: 0.8,
      includeBase64: false,
      saveToPhotos: false,
    };

    launchCamera(options, (response) => {
      if (response.didCancel) {
        console.log('User cancelled camera');
      } else if (response.errorCode) {
        Alert.alert('Error', 'Camera error: ' + response.errorMessage);
      } else if (response.assets && response.assets[0]) {
        const imageUri = response.assets[0].uri;
        if (type === 'front') {
          setFrontImage(imageUri);
        } else {
          setBackImage(imageUri);
        }
      }
    });
  };

  const openGallery = (type: 'front' | 'back') => {
    const options = {
      mediaType: 'photo',
      quality: 0.8,
      includeBase64: false,
    };

    launchImageLibrary(options, (response) => {
      if (response.didCancel) {
        console.log('User cancelled gallery');
      } else if (response.errorCode) {
        Alert.alert('Error', 'Gallery error: ' + response.errorMessage);
      } else if (response.assets && response.assets[0]) {
        const imageUri = response.assets[0].uri;
        if (type === 'front') {
          setFrontImage(imageUri);
        } else {
          setBackImage(imageUri);
        }
      }
    });
  };

  const showImagePicker = (type: 'front' | 'back') => {
    Alert.alert(
      'Select Image',
      'Choose how you want to add the image',
      [
        {
          text: 'Camera',
          onPress: () => openCamera(type),
        },
        {
          text: 'Gallery',
          onPress: () => openGallery(type),
        },
        {
          text: 'Cancel',
          style: 'cancel',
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
            <Text style={styles.mainTitle}>Verify your Aadhar card</Text>
            <Text style={styles.subtitle}>
              Choose how you want to verify your Aadhar card
            </Text>
          </View>

          {/* Aadhar Number Input */}
          <View style={styles.aadharSection}>
            <Text style={styles.sectionTitle}>Enter your Aadhar number</Text>
            
            <View style={styles.inputContainer}>
              <TextInput
                style={styles.input}
                placeholder="XXXX XXXX XXXX"
                placeholderTextColor="#999"
                value={aadharNumber}
                onChangeText={setAadharNumber}
                keyboardType="numeric"
                maxLength={14}
              />
            </View>
            
            <Text style={styles.hintText}>Enter your 12-digit Aadhar number</Text>
            
            <Button
              title="Continue"
              onPress={handleContinue}
              variant="primary"
              size="large"
              fullWidth
              disabled={!aadharNumber}
              style={[
                styles.continueButton,
                !aadharNumber && styles.continueButtonDisabled
              ]}
            />
          </View>

          {/* Separator */}
          <View style={styles.separator}>
            <Text style={styles.separatorText}>or</Text>
          </View>

          {/* Upload Aadhar Photo */}
          <View style={styles.uploadSection}>
            <TouchableOpacity
              style={styles.uploadContainer}
              onPress={() => showImagePicker('front')}
            >
              <View style={styles.cameraIconContainer}>
                <Text style={styles.cameraIcon}>📷</Text>
              </View>
              
              <Text style={styles.uploadTitle}>Upload Aadhar photo</Text>
              <Text style={styles.uploadSubtitle}>
                Take photos of your Aadhar card (front & back)
              </Text>
              
              {frontImage && (
                <View style={styles.imagePreviewContainer}>
                  <Image source={{ uri: frontImage }} style={styles.imagePreview} />
                  <Text style={styles.imageLabel}>Front Image</Text>
                </View>
              )}
            </TouchableOpacity>

            {frontImage && (
              <TouchableOpacity
                style={styles.uploadContainer}
                onPress={() => showImagePicker('back')}
              >
                <View style={styles.cameraIconContainer}>
                  <Text style={styles.cameraIcon}>📷</Text>
                </View>
                
                <Text style={styles.uploadTitle}>Upload Back Photo</Text>
                <Text style={styles.uploadSubtitle}>
                  Take photo of the back of your Aadhar card
                </Text>
                
                {backImage && (
                  <View style={styles.imagePreviewContainer}>
                    <Image source={{ uri: backImage }} style={styles.imagePreview} />
                    <Text style={styles.imageLabel}>Back Image</Text>
                  </View>
                )}
              </TouchableOpacity>
            )}
          </View>
        </View>
      </ScrollView>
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
  aadharSection: {
    marginBottom: 30,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 16,
  },
  inputContainer: {
    marginBottom: 8,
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
  hintText: {
    fontSize: 14,
    color: '#666',
    marginBottom: 20,
  },
  continueButton: {
    backgroundColor: '#4CAF50',
    borderRadius: 12,
    height: 56,
  },
  continueButtonDisabled: {
    backgroundColor: '#E0E0E0',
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
  uploadSection: {
    gap: 20,
  },
  uploadContainer: {
    borderWidth: 2,
    borderColor: '#E0E0E0',
    borderStyle: 'dashed',
    borderRadius: 12,
    padding: 24,
    alignItems: 'center',
    backgroundColor: '#F9F9F9',
  },
  cameraIconContainer: {
    marginBottom: 16,
  },
  cameraIcon: {
    fontSize: 48,
    color: '#4CAF50',
  },
  uploadTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  uploadSubtitle: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    lineHeight: 20,
  },
  imagePreviewContainer: {
    marginTop: 16,
    alignItems: 'center',
  },
  imagePreview: {
    width: 120,
    height: 80,
    borderRadius: 8,
    marginBottom: 8,
  },
  imageLabel: {
    fontSize: 12,
    color: '#4CAF50',
    fontWeight: '500',
  },
});

export default AadharVerificationScreen;
