import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { COLORS, FONTS, FONT_SIZES, SPACING } from '../../constants';
import { RootStackParamList } from '../../types';

type ApplicationStatusScreenNavigationProp = StackNavigationProp<RootStackParamList, 'ApplicationStatus'>;

const ApplicationStatusScreen: React.FC = () => {
  const navigation = useNavigation<ApplicationStatusScreenNavigationProp>();

  const handleGoToMain = () => {
    navigation.reset({
      index: 0,
      routes: [{ name: 'Main' as any }],
    });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Application Status</Text>
      <Text style={styles.subtitle}>Your application is under review</Text>
      
      <TouchableOpacity 
        style={styles.button}
        onPress={handleGoToMain}
      >
        <Text style={styles.buttonText}>Go to Dashboard</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.WHITE,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: SPACING.LARGE,
  },
  title: {
    fontSize: FONT_SIZES.HEADING,
    fontFamily: FONTS.BOLD,
    color: COLORS.TEXT_PRIMARY,
    marginBottom: SPACING.MEDIUM,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: FONT_SIZES.MEDIUM,
    fontFamily: FONTS.REGULAR,
    color: COLORS.TEXT_SECONDARY,
    textAlign: 'center',
    marginBottom: SPACING.EXTRA_LARGE,
  },
  button: {
    backgroundColor: COLORS.PRIMARY,
    paddingVertical: SPACING.MEDIUM,
    paddingHorizontal: SPACING.EXTRA_LARGE,
    borderRadius: 8,
  },
  buttonText: {
    color: COLORS.WHITE,
    fontSize: FONT_SIZES.LARGE,
    fontFamily: FONTS.MEDIUM,
  },
});

export default ApplicationStatusScreen;