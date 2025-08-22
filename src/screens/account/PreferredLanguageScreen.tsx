import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { useNavigation } from '@react-navigation/native';
import { COLORS, FONTS, FONT_SIZES, SPACING, BORDER_RADIUS } from '../../constants';

const PreferredLanguageScreen: React.FC = () => {
  const navigation = useNavigation();
  const [selectedLanguage, setSelectedLanguage] = useState('English');

  const languages = [
    { code: 'en', name: 'English', nativeName: 'English' },
    { code: 'hi', name: 'Hindi', nativeName: 'हिंदी' },
    { code: 'te', name: 'Telugu', nativeName: 'తెలుగు' },
    { code: 'ta', name: 'Tamil', nativeName: 'தமிழ்' },
    { code: 'kn', name: 'Kannada', nativeName: 'ಕನ್ನಡ' },
    { code: 'ml', name: 'Malayalam', nativeName: 'മലയാളം' },
    { code: 'bn', name: 'Bengali', nativeName: 'বাংলা' },
    { code: 'gu', name: 'Gujarati', nativeName: 'ગુજરાતી' },
    { code: 'mr', name: 'Marathi', nativeName: 'मराठी' },
    { code: 'pa', name: 'Punjabi', nativeName: 'ਪੰਜਾਬੀ' },
  ];

  const handleLanguageSelect = (language: string) => {
    setSelectedLanguage(language);
    // Here you would typically save the language preference
    console.log('Selected preferred language:', language);
  };

  const LanguageOption = ({ 
    language 
  }: { 
    language: { code: string; name: string; nativeName: string } 
  }) => (
    <TouchableOpacity 
      style={[
        styles.languageOption,
        selectedLanguage === language.name && styles.selectedOption
      ]}
      onPress={() => handleLanguageSelect(language.name)}
    >
      <View style={styles.languageInfo}>
        <Text style={[
          styles.languageName,
          selectedLanguage === language.name && styles.selectedText
        ]}>
          {language.name}
        </Text>
        <Text style={[
          styles.nativeName,
          selectedLanguage === language.name && styles.selectedText
        ]}>
          {language.nativeName}
        </Text>
      </View>
      {selectedLanguage === language.name && (
        <Icon name="check-circle" size={24} color={COLORS.ACCENT_MINT} />
      )}
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Icon name="arrow-back" size={24} color={COLORS.TEXT_PRIMARY} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Preferred Language</Text>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.saveButton}>Save</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.description}>
          Choose your preferred language for customer communication and voice navigation
        </Text>

        <View style={styles.infoCard}>
          <Icon name="info" size={20} color={COLORS.INFO} />
          <Text style={styles.infoText}>
            This language will be used for voice navigation, customer calls, and support interactions.
          </Text>
        </View>

        <View style={styles.languageList}>
          {languages.map((language) => (
            <LanguageOption key={language.code} language={language} />
          ))}
        </View>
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
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.MEDIUM,
    paddingVertical: SPACING.MEDIUM,
    paddingTop: SPACING.LARGE,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.CARD_SHADOW,
  },
  headerTitle: {
    fontSize: FONT_SIZES.TITLE,
    fontFamily: FONTS.BOLD,
    color: COLORS.TEXT_PRIMARY,
  },
  saveButton: {
    fontSize: FONT_SIZES.MEDIUM,
    fontFamily: FONTS.MEDIUM,
    color: COLORS.ACCENT_MINT,
  },
  content: {
    flex: 1,
    padding: SPACING.MEDIUM,
  },
  description: {
    fontSize: FONT_SIZES.MEDIUM,
    fontFamily: FONTS.REGULAR,
    color: COLORS.TEXT_SECONDARY,
    marginBottom: SPACING.MEDIUM,
    textAlign: 'center',
  },
  infoCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: COLORS.INFO_LIGHT,
    padding: SPACING.MEDIUM,
    borderRadius: BORDER_RADIUS.MEDIUM,
    marginBottom: SPACING.LARGE,
  },
  infoText: {
    fontSize: FONT_SIZES.SMALL,
    fontFamily: FONTS.REGULAR,
    color: COLORS.INFO,
    marginLeft: SPACING.SMALL,
    flex: 1,
  },
  languageList: {
    flex: 1,
  },
  languageOption: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: COLORS.WHITE,
    padding: SPACING.MEDIUM,
    borderRadius: BORDER_RADIUS.MEDIUM,
    marginBottom: SPACING.SMALL,
    borderWidth: 1,
    borderColor: COLORS.CARD_SHADOW,
  },
  selectedOption: {
    borderColor: COLORS.ACCENT_MINT,
    backgroundColor: COLORS.SUCCESS_LIGHT,
  },
  languageInfo: {
    flex: 1,
  },
  languageName: {
    fontSize: FONT_SIZES.MEDIUM,
    fontFamily: FONTS.MEDIUM,
    color: COLORS.TEXT_PRIMARY,
  },
  nativeName: {
    fontSize: FONT_SIZES.SMALL,
    fontFamily: FONTS.REGULAR,
    color: COLORS.TEXT_SECONDARY,
    marginTop: 2,
  },
  selectedText: {
    color: COLORS.ACCENT_MINT,
  },
});

export default PreferredLanguageScreen;