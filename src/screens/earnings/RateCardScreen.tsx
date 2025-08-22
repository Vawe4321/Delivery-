import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  TouchableOpacity,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { COLORS, SPACING, TYPOGRAPHY, BORDER_RADIUS } from '../../constants';

interface RateCardScreenProps {
  navigation: any;
}

const RateCardScreen: React.FC<RateCardScreenProps> = ({ navigation }) => {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar backgroundColor={COLORS.WHITE} barStyle="dark-content" />
      

      {/* Content */}
      <View style={styles.content}>
        {/* Wallet Illustration */}
        <View style={styles.walletContainer}>
          <View style={styles.walletIcon}>
            <Icon name="account-balance-wallet" size={80} color={COLORS.SWIGGY_ORANGE} />
            {/* Wings */}
            <View style={styles.leftWing}>
              <Icon name="flight" size={24} color={COLORS.TEXT_GRAY} />
            </View>
            <View style={styles.rightWing}>
              <Icon name="flight" size={24} color={COLORS.TEXT_GRAY} style={{ transform: [{ scaleX: -1 }] }} />
            </View>
          </View>
        </View>

        {/* Message */}
        <View style={styles.messageContainer}>
          <Text style={styles.messageTitle}>We are redesigning this page</Text>
          <Text style={styles.messageSubtitle}>
            We're working on making your rate card experience better. 
            Please check back soon for updated rates and earnings information.
          </Text>
        </View>

        {/* Back to Home Button */}
        <TouchableOpacity 
          style={styles.backToHomeButton}
          onPress={() => navigation.navigate('Dashboard')}
        >
          <Text style={styles.backToHomeText}>Back to home</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.WHITE,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: SPACING.MEDIUM,
  },
  walletContainer: {
    alignItems: 'center',
    marginBottom: SPACING.EXTRA_LARGE,
  },
  walletIcon: {
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
  },
  leftWing: {
    position: 'absolute',
    left: -40,
    top: 20,
    transform: [{ rotate: '-15deg' }],
  },
  rightWing: {
    position: 'absolute',
    right: -40,
    top: 20,
    transform: [{ rotate: '15deg' }],
  },
  messageContainer: {
    alignItems: 'center',
    marginBottom: SPACING.EXTRA_LARGE,
    paddingHorizontal: SPACING.MEDIUM,
  },
  messageTitle: {
    ...TYPOGRAPHY.H3,
    color: COLORS.BLACK,
    textAlign: 'center',
    marginBottom: SPACING.MEDIUM,
  },
  messageSubtitle: {
    ...TYPOGRAPHY.BODY_MEDIUM,
    color: COLORS.SECONDARY_TEXT,
    textAlign: 'center',
    lineHeight: 24,
  },
  backToHomeButton: {
    backgroundColor: COLORS.SWIGGY_ORANGE,
    paddingHorizontal: SPACING.LARGE,
    paddingVertical: SPACING.MEDIUM,
    borderRadius: BORDER_RADIUS.MEDIUM,
    minWidth: 200,
    alignItems: 'center',
  },
  backToHomeText: {
    ...TYPOGRAPHY.BODY_MEDIUM,
    color: COLORS.WHITE,
    fontWeight: '600',
  },
});

export default RateCardScreen;