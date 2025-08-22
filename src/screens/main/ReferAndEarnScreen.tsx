import React from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { Text } from '../../components/ui';
import { COLORS, SPACING, FONTS, FONT_SIZES, BORDER_RADIUS } from '../../constants';
import { RootStackParamList } from '../../types';

type ReferAndEarnNavigationProp = StackNavigationProp<RootStackParamList>;

const ReferAndEarnScreen: React.FC = () => {
  const navigation = useNavigation<ReferAndEarnNavigationProp>();
  console.log('ReferAndEarnScreen rendered');

  const referOptions = [
    {
      id: 'refer-friend',
      title: 'Refer a Friend',
      description: 'Invite friends and earn bonus rewards',
      icon: 'person-add',
      onPress: () => {
        console.log('Navigating to ReferralBonusScreen');
        try {
          navigation.navigate('ReferralBonusScreen' as never);
        } catch (error) {
          console.error('Navigation error to ReferralBonusScreen:', error);
          Alert.alert('Navigation Error', 'Failed to navigate to Refer a Friend');
        }
      },
    },
  ];

  const renderReferOption = (option: any) => (
    <TouchableOpacity
      key={option.id}
      style={styles.optionCard}
      onPress={option.onPress}
      activeOpacity={0.7}
    >
      <View style={styles.optionContent}>
        <View style={styles.iconContainer}>
          <Icon name={option.icon} size={24} color={COLORS.SWIGGY_ORANGE} />
        </View>
        <View style={styles.textContainer}>
          <Text style={styles.optionTitle}>{option.title}</Text>
          <Text style={styles.optionDescription}>{option.description}</Text>
        </View>
        <Icon name="chevron-right" size={20} color={COLORS.TEXT_GRAY} />
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <Text style={styles.headerSubtitle}>
            Invite friends and earn bonus rewards together
          </Text>
        </View>

        <View style={styles.optionsContainer}>
          {referOptions.map(renderReferOption)}
        </View>

        <View style={styles.benefitsContainer}>
          <Text style={styles.benefitsTitle}>How it works</Text>
          <View style={styles.benefitItem}>
            <Icon name="check-circle" size={20} color={COLORS.SWIGGY_ORANGE} />
            <Text style={styles.benefitText}>Share your referral code with friends</Text>
          </View>
          <View style={styles.benefitItem}>
            <Icon name="check-circle" size={20} color={COLORS.SWIGGY_ORANGE} />
            <Text style={styles.benefitText}>They sign up using your code</Text>
          </View>
          <View style={styles.benefitItem}>
            <Icon name="check-circle" size={20} color={COLORS.SWIGGY_ORANGE} />
            <Text style={styles.benefitText}>Both you and your friend get rewards</Text>
          </View>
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
  header: {
    paddingHorizontal: SPACING.LARGE,
    paddingTop: SPACING.LARGE,
    paddingBottom: SPACING.MEDIUM,
    backgroundColor: COLORS.WHITE,
  },
  headerSubtitle: {
    fontSize: FONT_SIZES.MEDIUM,
    fontFamily: FONTS.REGULAR,
    color: COLORS.SECONDARY_TEXT,
    lineHeight: 20,
  },
  optionsContainer: {
    paddingHorizontal: SPACING.LARGE,
    marginTop: SPACING.MEDIUM,
  },
  optionCard: {
    backgroundColor: COLORS.WHITE,
    borderRadius: BORDER_RADIUS.MEDIUM,
    marginBottom: SPACING.MEDIUM,
    borderWidth: 1,
    borderColor: COLORS.CARD_SHADOW,
    elevation: 2,
    shadowColor: COLORS.BLACK,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  optionContent: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: SPACING.MEDIUM,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: COLORS.BACKGROUND,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: SPACING.MEDIUM,
  },
  textContainer: {
    flex: 1,
  },
  optionTitle: {
    fontSize: FONT_SIZES.LARGE,
    fontFamily: FONTS.BOLD,
    color: COLORS.BLACK,
    marginBottom: SPACING.EXTRA_SMALL,
  },
  optionDescription: {
    fontSize: FONT_SIZES.SMALL,
    fontFamily: FONTS.REGULAR,
    color: COLORS.SECONDARY_TEXT,
    lineHeight: 16,
  },
  benefitsContainer: {
    paddingHorizontal: SPACING.LARGE,
    marginTop: SPACING.LARGE,
  },
  benefitsTitle: {
    fontSize: FONT_SIZES.TITLE,
    fontFamily: FONTS.BOLD,
    color: COLORS.BLACK,
    marginBottom: SPACING.MEDIUM,
  },
  benefitItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.SMALL,
  },
  benefitText: {
    fontSize: FONT_SIZES.MEDIUM,
    fontFamily: FONTS.REGULAR,
    color: COLORS.BLACK,
    marginLeft: SPACING.SMALL,
    flex: 1,
  },
});

export default ReferAndEarnScreen;