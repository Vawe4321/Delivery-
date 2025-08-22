import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { useNavigation } from '@react-navigation/native';
import { COLORS, FONTS, FONT_SIZES, SPACING, BORDER_RADIUS } from '../../constants';

const InsuranceScreen: React.FC = () => {
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Icon name="arrow-back" size={24} color={COLORS.TEXT_PRIMARY} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Insurance Details</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.card}>
          <View style={styles.iconContainer}>
            <Icon name="security" size={48} color={COLORS.ACCENT_MINT} />
          </View>
          <Text style={styles.title}>Insurance Information</Text>
          <Text style={styles.subtitle}>
            Your insurance details and coverage information will be displayed here.
          </Text>
          
          <View style={styles.infoSection}>
            <Text style={styles.sectionTitle}>Coverage Details</Text>
            <Text style={styles.infoText}>• Personal Accident Coverage</Text>
            <Text style={styles.infoText}>• Vehicle Insurance</Text>
            <Text style={styles.infoText}>• Third Party Liability</Text>
            <Text style={styles.infoText}>• Medical Emergency Support</Text>
          </View>

          <TouchableOpacity style={styles.actionButton}>
            <Text style={styles.actionButtonText}>View Policy Details</Text>
            <Icon name="chevron-right" size={20} color={COLORS.WHITE} />
          </TouchableOpacity>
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
  content: {
    flex: 1,
    padding: SPACING.MEDIUM,
  },
  card: {
    backgroundColor: COLORS.WHITE,
    borderRadius: BORDER_RADIUS.LARGE,
    padding: SPACING.LARGE,
    alignItems: 'center',
    elevation: 4,
    shadowColor: COLORS.SHADOW_DARK,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  iconContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: COLORS.SUCCESS_LIGHT,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: SPACING.MEDIUM,
  },
  title: {
    fontSize: FONT_SIZES.TITLE,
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
    marginBottom: SPACING.LARGE,
  },
  infoSection: {
    width: '100%',
    marginBottom: SPACING.LARGE,
  },
  sectionTitle: {
    fontSize: FONT_SIZES.LARGE,
    fontFamily: FONTS.BOLD,
    color: COLORS.TEXT_PRIMARY,
    marginBottom: SPACING.MEDIUM,
  },
  infoText: {
    fontSize: FONT_SIZES.MEDIUM,
    fontFamily: FONTS.REGULAR,
    color: COLORS.TEXT_SECONDARY,
    marginBottom: SPACING.SMALL,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.ACCENT_MINT,
    paddingHorizontal: SPACING.LARGE,
    paddingVertical: SPACING.MEDIUM,
    borderRadius: BORDER_RADIUS.MEDIUM,
  },
  actionButtonText: {
    fontSize: FONT_SIZES.MEDIUM,
    fontFamily: FONTS.MEDIUM,
    color: COLORS.WHITE,
    marginRight: SPACING.SMALL,
  },
});

export default InsuranceScreen;