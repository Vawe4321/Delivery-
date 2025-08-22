import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  StatusBar,
  Dimensions,
  ScrollView,
  TouchableOpacity,
  Image,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Text, Button } from '../../components/ui';
import { theme } from '../../theme';

const { width, height } = Dimensions.get('window');

interface LanguageOption {
  id: string;
  name: string;
  nativeName: string;
  code: string;
}

const languages: LanguageOption[] = [
  { id: '1', name: 'English', nativeName: 'English', code: 'en' },
  { id: '2', name: 'हिन्दी', nativeName: 'Hindi', code: 'hi' },
  { id: '3', name: 'मराठी', nativeName: 'Marathi', code: 'mr' },
  { id: '4', name: 'ಕನ್ನಡ', nativeName: 'Kannada', code: 'kn' },
  { id: '5', name: 'தமிழ்', nativeName: 'Tamil', code: 'ta' },
  { id: '6', name: 'తెలుగు', nativeName: 'Telugu', code: 'te' },
  { id: '7', name: 'മലയാളം', nativeName: 'Malayalam', code: 'ml' },
  { id: '8', name: 'বাংলা', nativeName: 'Bengali', code: 'bn' },
];

const AppLanguageScreen: React.FC = () => {
  const navigation = useNavigation();
  const [selectedLanguage, setSelectedLanguage] = useState('en');

  const handleLanguageSelect = (languageCode: string) => {
    setSelectedLanguage(languageCode);
  };

  const handleConfirm = () => {
    // Here you would typically save the language preference
    // Navigate to onboarding screen
    navigation.reset({
      index: 0,
      routes: [{ name: 'Onboarding' as never }],
    });
  };

  return (
    <View style={styles.container}>
      <StatusBar
        barStyle="light-content"
        backgroundColor="#2C2C2C"
        translucent
      />
      
      {/* Top Section - Dark Grey with Welcome Message */}
      <View style={styles.topSection}>
        <View style={styles.welcomeContainer}>
          <Text style={styles.welcomeText}>
            हॅलो पार्टनर!
          </Text>
          <Text style={styles.subtitleText}>
            स्विगीमध्ये आपले स्वागत
          </Text>
        </View>
        
        {/* Helmet Image */}
        <View style={styles.imageContainer}>
          <View style={styles.helmetPlaceholder}>
            <Text style={styles.helmetText}>🪖</Text>
          </View>
        </View>
      </View>

      {/* Bottom Section - White Card with Language Options */}
      <View style={styles.bottomSection}>
        <ScrollView 
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <Text style={styles.languageTitle}>
            Select a language to continue
          </Text>

          {/* Language Grid */}
          <View style={styles.languageGrid}>
            {languages.map((language) => (
              <TouchableOpacity
                key={language.id}
                style={[
                  styles.languageOption,
                  selectedLanguage === language.code && styles.selectedLanguage
                ]}
                onPress={() => handleLanguageSelect(language.code)}
              >
                <View style={styles.languageContent}>
                  <Text style={styles.languageName}>
                    {language.name}
                  </Text>
                  <Text style={styles.languageNative}>
                    {language.nativeName}
                  </Text>
                </View>
                <View style={[
                  styles.radioButton,
                  selectedLanguage === language.code && styles.radioButtonSelected
                ]}>
                  {selectedLanguage === language.code && (
                    <View style={styles.radioButtonInner} />
                  )}
                </View>
              </TouchableOpacity>
            ))}
          </View>

          {/* Background Script Characters */}
          <View style={styles.backgroundScripts}>
            <Text style={styles.scriptText}>Aa</Text>
            <Text style={styles.scriptText}>अआ</Text>
            <Text style={styles.scriptText}>అఆ</Text>
            <Text style={styles.scriptText}>அஆ</Text>
            <Text style={styles.scriptText}>ಕಖ</Text>
            <Text style={styles.scriptText}>মঙ</Text>
          </View>

          {/* Confirm Button */}
          <Button
            title="Confirm"
            onPress={handleConfirm}
            variant="primary"
            size="large"
            fullWidth
            style={styles.confirmButton}
          />
        </ScrollView>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#2C2C2C',
  },
  topSection: {
    flex: 1,
    backgroundColor: '#2C2C2C',
    justifyContent: 'space-between',
    paddingTop: 60,
    paddingHorizontal: 24,
  },
  welcomeContainer: {
    alignItems: 'center',
    marginTop: 40,
  },
  welcomeText: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 8,
  },
  subtitleText: {
    fontSize: 18,
    color: '#FFFFFF',
    textAlign: 'center',
    opacity: 0.9,
  },
  imageContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
  },
  helmetPlaceholder: {
    width: 120,
    height: 120,
    backgroundColor: '#FF6B35',
    borderRadius: 60,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 4,
    borderColor: '#FFFFFF',
  },
  helmetText: {
    fontSize: 60,
  },
  bottomSection: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    paddingTop: 30,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 24,
    paddingBottom: 40,
  },
  languageTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#000000',
    textAlign: 'center',
    marginBottom: 30,
  },
  languageGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 30,
  },
  languageOption: {
    width: '48%',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: '#E0E0E0',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  selectedLanguage: {
    borderColor: '#FF6B35',
    backgroundColor: '#FFF5F2',
  },
  languageContent: {
    flex: 1,
  },
  languageName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000000',
    marginBottom: 4,
  },
  languageNative: {
    fontSize: 14,
    color: '#666666',
  },
  radioButton: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#E0E0E0',
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioButtonSelected: {
    borderColor: '#FF6B35',
  },
  radioButtonInner: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#FF6B35',
  },
  backgroundScripts: {
    position: 'absolute',
    top: 100,
    left: 0,
    right: 0,
    bottom: 0,
    opacity: 0.1,
    zIndex: -1,
  },
  scriptText: {
    fontSize: 80,
    color: '#000000',
    textAlign: 'center',
    marginVertical: 20,
  },
  confirmButton: {
    backgroundColor: '#FF6B35',
    borderRadius: 12,
    marginTop: 20,
  },
});

export default AppLanguageScreen;
