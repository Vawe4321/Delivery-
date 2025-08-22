import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Linking } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { useNavigation } from '@react-navigation/native';
import { useAppSelector } from '../../store';
import { COLORS, FONTS, FONT_SIZES, SPACING, BORDER_RADIUS } from '../../constants';

const EmergencyScreen: React.FC = () => {
  const navigation = useNavigation();
  const { user } = useAppSelector(state => state.auth);

  const handleCall = (phoneNumber: string) => {
    Linking.openURL(`tel:${phoneNumber}`);
  };

  const EmergencyContact = ({ 
    icon, 
    title, 
    subtitle, 
    phoneNumber 
  }: { 
    icon: string; 
    title: string; 
    subtitle: string; 
    phoneNumber: string; 
  }) => (
    <TouchableOpacity 
      style={styles.contactCard} 
      onPress={() => handleCall(phoneNumber)}
    >
      <View style={styles.contactLeft}>
        <View style={styles.contactIcon}>
          <Icon name={icon} size={24} color={COLORS.WHITE} />
        </View>
        <View style={styles.contactInfo}>
          <Text style={styles.contactTitle}>{title}</Text>
          <Text style={styles.contactSubtitle}>{subtitle}</Text>
          <Text style={styles.contactPhone}>{phoneNumber}</Text>
        </View>
      </View>
      <Icon name="phone" size={24} color={COLORS.ACCENT_MINT} />
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Icon name="arrow-back" size={24} color={COLORS.TEXT_PRIMARY} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Emergency Details</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Personal Emergency Contact */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Personal Emergency Contact</Text>
          {user?.emergencyContact ? (
            <EmergencyContact
              icon="person"
              title={user.emergencyContact.name}
              subtitle={user.emergencyContact.relationship}
              phoneNumber={user.emergencyContact.phone}
            />
          ) : (
            <View style={styles.noContactCard}>
              <Icon name="person-add" size={48} color={COLORS.TEXT_GRAY} />
              <Text style={styles.noContactText}>No emergency contact added</Text>
              <TouchableOpacity style={styles.addButton}>
                <Text style={styles.addButtonText}>Add Emergency Contact</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>

        {/* Company Emergency Contacts */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Company Emergency Support</Text>
          
          <EmergencyContact
            icon="support-agent"
            title="24/7 Support Helpline"
            subtitle="For immediate assistance"
            phoneNumber="1800-123-4567"
          />
          
          <EmergencyContact
            icon="local-police"
            title="Safety Emergency"
            subtitle="Report safety incidents"
            phoneNumber="1800-987-6543"
          />
          
          <EmergencyContact
            icon="medical-services"
            title="Medical Emergency"
            subtitle="Medical assistance hotline"
            phoneNumber="1800-555-0123"
          />
        </View>

        {/* Quick Actions */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          
          <TouchableOpacity style={styles.actionButton}>
            <Icon name="my-location" size={20} color={COLORS.WHITE} />
            <Text style={styles.actionButtonText}>Share Live Location</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={[styles.actionButton, styles.secondaryButton]}>
            <Icon name="report-problem" size={20} color={COLORS.ERROR} />
            <Text style={[styles.actionButtonText, styles.secondaryButtonText]}>Report Incident</Text>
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
  section: {
    marginBottom: SPACING.LARGE,
  },
  sectionTitle: {
    fontSize: FONT_SIZES.LARGE,
    fontFamily: FONTS.BOLD,
    color: COLORS.TEXT_PRIMARY,
    marginBottom: SPACING.MEDIUM,
  },
  contactCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: COLORS.WHITE,
    padding: SPACING.MEDIUM,
    borderRadius: BORDER_RADIUS.MEDIUM,
    marginBottom: SPACING.SMALL,
    elevation: 2,
    shadowColor: COLORS.SHADOW_DARK,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  contactLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  contactIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.ERROR,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: SPACING.MEDIUM,
  },
  contactInfo: {
    flex: 1,
  },
  contactTitle: {
    fontSize: FONT_SIZES.MEDIUM,
    fontFamily: FONTS.BOLD,
    color: COLORS.TEXT_PRIMARY,
  },
  contactSubtitle: {
    fontSize: FONT_SIZES.SMALL,
    fontFamily: FONTS.REGULAR,
    color: COLORS.TEXT_SECONDARY,
    marginTop: 2,
  },
  contactPhone: {
    fontSize: FONT_SIZES.SMALL,
    fontFamily: FONTS.MEDIUM,
    color: COLORS.ACCENT_MINT,
    marginTop: 2,
  },
  noContactCard: {
    backgroundColor: COLORS.WHITE,
    padding: SPACING.LARGE,
    borderRadius: BORDER_RADIUS.MEDIUM,
    alignItems: 'center',
    elevation: 2,
    shadowColor: COLORS.SHADOW_DARK,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  noContactText: {
    fontSize: FONT_SIZES.MEDIUM,
    fontFamily: FONTS.REGULAR,
    color: COLORS.TEXT_GRAY,
    marginVertical: SPACING.MEDIUM,
  },
  addButton: {
    backgroundColor: COLORS.ACCENT_MINT,
    paddingHorizontal: SPACING.LARGE,
    paddingVertical: SPACING.SMALL,
    borderRadius: BORDER_RADIUS.MEDIUM,
  },
  addButtonText: {
    fontSize: FONT_SIZES.SMALL,
    fontFamily: FONTS.MEDIUM,
    color: COLORS.WHITE,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.ACCENT_MINT,
    paddingVertical: SPACING.MEDIUM,
    borderRadius: BORDER_RADIUS.MEDIUM,
    marginBottom: SPACING.SMALL,
  },
  actionButtonText: {
    fontSize: FONT_SIZES.MEDIUM,
    fontFamily: FONTS.MEDIUM,
    color: COLORS.WHITE,
    marginLeft: SPACING.SMALL,
  },
  secondaryButton: {
    backgroundColor: COLORS.WHITE,
    borderWidth: 1,
    borderColor: COLORS.ERROR,
  },
  secondaryButtonText: {
    color: COLORS.ERROR,
  },
});

export default EmergencyScreen;