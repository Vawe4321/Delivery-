import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { COLORS, FONTS, FONT_SIZES, SPACING, BORDER_RADIUS } from '../../constants';
import { RootStackParamList } from '../../types';

type MoreScreenNavigationProp = StackNavigationProp<RootStackParamList>;

interface MenuItem {
  id: string;
  label: string;
  icon: string;
  onPress: () => void;
  isWarning?: boolean;
}

const MoreScreen: React.FC = () => {
  const navigation = useNavigation<MoreScreenNavigationProp>();

  const menuItems: MenuItem[] = [
    {
      id: 'profile',
      label: 'Profile',
      icon: 'person',
      onPress: () => {
        console.log('Navigating to Profile');
        try {
          navigation.navigate('Profile' as never);
        } catch (error) {
          console.error('Navigation error to Profile:', error);
          Alert.alert('Navigation Error', 'Failed to navigate to Profile');
        }
      },
    },
    {
      id: 'ways-to-earn',
      label: 'Ways to Earn',
      icon: 'trending-up',
      onPress: () => {
        console.log('Navigating to WaysToEarn');
        try {
          navigation.navigate('WaysToEarn' as never);
        } catch (error) {
          console.error('Navigation error to WaysToEarn:', error);
          Alert.alert('Navigation Error', 'Failed to navigate to Ways to Earn');
        }
      },
    },
    {
      id: 'refer-earn',
      label: 'Refer & Earn',
      icon: 'card-giftcard',
      onPress: () => {
        console.log('Navigating to ReferAndEarn');
        try {
          navigation.navigate('ReferAndEarn' as never);
        } catch (error) {
          console.error('Navigation error to ReferAndEarn:', error);
          Alert.alert('Navigation Error', 'Failed to navigate to Refer & Earn');
        }
      },
    },
    {
      id: 'wrong-action',
      label: 'Wrong Action Details',
      icon: 'warning',
      onPress: () => {
        console.log('Navigating to WrongActionDetails');
        try {
          navigation.navigate('WrongActionDetails' as never);
        } catch (error) {
          console.error('Navigation error to WrongActionDetails:', error);
          Alert.alert('Navigation Error', 'Failed to navigate to Wrong Action Details');
        }
      },
      isWarning: true,
    },
    {
      id: 'help-support',
      label: 'Help & Support',
      icon: 'headset-mic',
      onPress: () => {
        console.log('Navigating to HelpSupport');
        try {
          navigation.navigate('HelpSupport' as never);
        } catch (error) {
          console.error('Navigation error to HelpSupport:', error);
          Alert.alert('Navigation Error', 'Failed to navigate to Help & Support');
        }
      },
    },
    {
      id: 'floating-cash',
      label: 'Floating Cash',
      icon: 'attach-money',
      onPress: () => {
        console.log('Navigating to FloatingCash');
        try {
          navigation.navigate('FloatingCash' as never);
        } catch (error) {
          console.error('Navigation error to FloatingCash:', error);
          Alert.alert('Navigation Error', 'Failed to navigate to Floating Cash');
        }
      },
    },
    {
      id: 'legal',
      label: 'Legal',
      icon: 'balance',
      onPress: () => {
        console.log('Navigating to Legal');
        try {
          navigation.navigate('Legal' as never);
        } catch (error) {
          console.error('Navigation error to Legal:', error);
          Alert.alert('Navigation Error', 'Failed to navigate to Legal');
        }
      },
    },
    {
      id: 'settings',
      label: 'Settings',
      icon: 'settings',
      onPress: () => {
        console.log('Navigating to Settings');
        try {
          navigation.navigate('Settings' as never);
        } catch (error) {
          console.error('Navigation error to Settings:', error);
          Alert.alert('Navigation Error', 'Failed to navigate to Settings');
        }
      },
    },
  ];

  const renderMenuItem = (item: MenuItem) => (
    <TouchableOpacity
      key={item.id}
      style={styles.menuItem}
      onPress={item.onPress}
      activeOpacity={0.7}
    >
      <View style={styles.menuItemContent}>
        <View style={styles.leftSection}>
          <View style={[
            styles.iconContainer,
            item.isWarning && styles.warningIconContainer
          ]}>
            <Icon
              name={item.icon}
              size={20}
              color={item.isWarning ? COLORS.WHITE : COLORS.BLACK}
            />
          </View>
          <Text style={[
            styles.menuLabel,
            item.isWarning && styles.warningLabel
          ]}>
            {item.label}
          </Text>
        </View>
        <Icon
          name="chevron-right"
          size={20}
          color={COLORS.TEXT_GRAY}
        />
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      {/* Menu List */}
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.menuContainer}>
          {menuItems.map((item) => renderMenuItem(item))}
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

  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: SPACING.LARGE,
  },
  menuContainer: {
    backgroundColor: COLORS.WHITE,
    paddingTop: SPACING.SMALL,
  },
  menuItem: {
    backgroundColor: COLORS.WHITE,
    marginHorizontal: SPACING.MEDIUM,
    marginBottom: SPACING.SMALL,
  },
  menuItemContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: SPACING.MEDIUM,
    minHeight: 56,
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
    backgroundColor: '#f1f1f1',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: SPACING.MEDIUM,
  },
  warningIconContainer: {
    backgroundColor: COLORS.ERROR,
  },
  menuLabel: {
    fontSize: FONT_SIZES.MEDIUM,
    fontFamily: FONTS.BOLD,
    color: COLORS.BLACK,
    flex: 1,

  },
  warningLabel: {
    color: COLORS.BLACK, // Changed to black as per requirement
  },
});

export default MoreScreen;