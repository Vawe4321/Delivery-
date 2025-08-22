import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  Switch,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { useNavigation } from '@react-navigation/native';
import { COLORS, FONTS, FONT_SIZES, SPACING, BORDER_RADIUS } from '../../constants';

const SettingsScreen: React.FC = () => {
  const navigation = useNavigation();
  const [callSmsPermission, setCallSmsPermission] = useState(true);

  const SettingCard = ({ 
    icon, 
    title, 
    subtitle, 
    onPress,
    hasToggle = false,
    toggleValue,
    onToggleChange
  }: { 
    icon: string; 
    title: string; 
    subtitle: string; 
    onPress?: () => void;
    hasToggle?: boolean;
    toggleValue?: boolean;
    onToggleChange?: (value: boolean) => void;
  }) => (
    <TouchableOpacity 
      style={styles.settingCard} 
      onPress={onPress}
      disabled={hasToggle}
      activeOpacity={hasToggle ? 1 : 0.7}
    >
      <View style={styles.cardContent}>
        <View style={styles.leftSection}>
          <View style={styles.iconContainer}>
            <Icon name={icon} size={20} color={COLORS.TEXT_GRAY} />
          </View>
          <View style={styles.textSection}>
            <Text style={styles.cardTitle}>{title}</Text>
            <Text style={styles.cardSubtitle}>{subtitle}</Text>
          </View>
        </View>
        {hasToggle ? (
          <Switch
            value={toggleValue}
            onValueChange={onToggleChange}
            trackColor={{ false: COLORS.TEXT_GRAY, true: '#FF6B35' }}
            thumbColor={toggleValue ? COLORS.WHITE : COLORS.WHITE}
          />
        ) : (
          <Icon name="chevron-right" size={20} color="#FF6B35" />
        )}
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <StatusBar backgroundColor="#E8E8F0" barStyle="dark-content" />
      
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Icon name="arrow-back" size={24} color={COLORS.BLACK} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>App settings</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.cardsContainer}>
          <SettingCard
            icon="phone"
            title="Call and SMS permission"
            subtitle="Switch off for not getting a call from Grooso"
            hasToggle={true}
            toggleValue={callSmsPermission}
            onToggleChange={setCallSmsPermission}
          />
          
          <SettingCard
            icon="battery-charging-full"
            title="Change battery settings"
            subtitle="Ensures that you do not get automatically logged out"
            onPress={() => console.log('Battery settings pressed')}
          />
          
          <SettingCard
            icon="refresh"
            title="Reload configuration"
            subtitle="Helps you refresh your app configuration settings"
            onPress={() => console.log('Reload configuration pressed')}
          />
          
          <SettingCard
            icon="system-update"
            title="Check for app updates"
            subtitle="Ensures that you are on the latest version of the app"
            onPress={() => console.log('Check updates pressed')}
          />
          
          <SettingCard
            icon="health-and-safety"
            title="Device Health & Troubleshooting"
            subtitle="Insights to troubleshoot issues for a seamless app experience."
            onPress={() => console.log('Device health pressed')}
          />
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#E8E8F0', // Light lavender background as per reference
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.MEDIUM,
    paddingVertical: SPACING.MEDIUM,
    paddingTop: SPACING.LARGE,
    backgroundColor: '#E8E8F0',
  },
  headerTitle: {
    fontSize: FONT_SIZES.TITLE,
    fontFamily: FONTS.BOLD,
    color: COLORS.BLACK,
  },
  content: {
    flex: 1,
  },
  cardsContainer: {
    padding: SPACING.MEDIUM,
  },
  settingCard: {
    backgroundColor: COLORS.WHITE,
    borderRadius: BORDER_RADIUS.LARGE,
    marginBottom: SPACING.MEDIUM,
    elevation: 2,
    shadowColor: COLORS.SHADOW_DARK,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  cardContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: SPACING.LARGE,
  },
  leftSection: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#F5F5F5',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: SPACING.MEDIUM,
  },
  textSection: {
    flex: 1,
  },
  cardTitle: {
    fontSize: FONT_SIZES.MEDIUM,
    fontFamily: FONTS.BOLD,
    color: COLORS.BLACK,
    marginBottom: 4,
  },
  cardSubtitle: {
    fontSize: FONT_SIZES.SMALL,
    fontFamily: FONTS.REGULAR,
    color: COLORS.TEXT_GRAY,
    lineHeight: 18,
  },
});

export default SettingsScreen;
