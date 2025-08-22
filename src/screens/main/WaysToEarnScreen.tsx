import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  Animated,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { COLORS, SPACING, TYPOGRAPHY, BORDER_RADIUS } from '../../constants';

interface WaysToEarnScreenProps {
  navigation: any;
}

const WaysToEarnScreen: React.FC<WaysToEarnScreenProps> = ({ navigation }) => {
  console.log('WaysToEarnScreen rendered');
  
  const earnCards = [
    {
      id: 1,
      title: 'Incentive & Guarantees',
      subtitle: 'Complete targets and earn guaranteed bonuses',
      icon: 'trending-up',
      color: '#4CAF50',
      onPress: () => navigation.navigate('IncentiveGuaranteesScreen'),
    },
    {
      id: 2,
      title: 'Rate Card',
      subtitle: 'View your delivery rates and earnings structure',
      icon: 'receipt',
      color: '#2196F3',
      onPress: () => navigation.navigate('RateCardScreen'),
    },
    {
      id: 3,
      title: 'Referral Bonus',
      subtitle: 'Refer friends and earn bonus rewards',
      icon: 'person-add',
      color: COLORS.SWIGGY_ORANGE,
      onPress: () => navigation.navigate('ReferralBonusScreen'),
    },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar backgroundColor={COLORS.WHITE} barStyle="dark-content" />
      

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Subtitle */}
        <Text style={styles.subtitle}>
          A quick view on how you can earn easily with Grooso
        </Text>

        {/* Earn Cards */}
        <View style={styles.cardsContainer}>
          {earnCards.map((card) => (
            <TouchableOpacity
              key={card.id}
              style={styles.earnCard}
              onPress={card.onPress}
              activeOpacity={0.8}
            >
              <View style={styles.cardContent}>
                <View style={[styles.iconContainer, { backgroundColor: `${card.color}15` }]}>
                  <Icon name={card.icon} size={32} color={card.color} />
                </View>
                <View style={styles.cardTextContainer}>
                  <Text style={styles.cardTitle}>{card.title}</Text>
                  <Text style={styles.cardSubtitle}>{card.subtitle}</Text>
                </View>
                <Icon name="chevron-right" size={24} color={COLORS.TEXT_GRAY} />
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* Info Banner */}
        <View style={styles.infoBanner}>
          <Icon name="lightbulb" size={20} color={COLORS.SWIGGY_ORANGE} />
          <Text style={styles.infoText}>
            Maximize your earnings by completing daily targets and referring new partners to Grooso!
          </Text>
        </View>
      </ScrollView>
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
  },
  subtitle: {
    ...TYPOGRAPHY.BODY_MEDIUM,
    color: COLORS.SECONDARY_TEXT,
    textAlign: 'center',
    paddingHorizontal: SPACING.MEDIUM,
    paddingVertical: SPACING.LARGE,
    lineHeight: 22,
  },
  cardsContainer: {
    paddingHorizontal: SPACING.MEDIUM,
    gap: SPACING.MEDIUM,
  },
  earnCard: {
    backgroundColor: COLORS.WHITE,
    borderRadius: BORDER_RADIUS.LARGE,
    elevation: 2,
    shadowColor: COLORS.BLACK,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    borderWidth: 1,
    borderColor: COLORS.CARD_SHADOW,
  },
  cardContent: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: SPACING.MEDIUM,
  },
  iconContainer: {
    width: 60,
    height: 60,
    borderRadius: BORDER_RADIUS.MEDIUM,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: SPACING.MEDIUM,
  },
  cardTextContainer: {
    flex: 1,
  },
  cardTitle: {
    ...TYPOGRAPHY.H3,
    color: COLORS.BLACK,
    marginBottom: SPACING.EXTRA_SMALL,
  },
  cardSubtitle: {
    ...TYPOGRAPHY.BODY_SMALL,
    color: COLORS.SECONDARY_TEXT,
    lineHeight: 20,
  },
  infoBanner: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: '#FFF3E0',
    margin: SPACING.MEDIUM,
    padding: SPACING.MEDIUM,
    borderRadius: BORDER_RADIUS.MEDIUM,
    gap: SPACING.SMALL,
    marginTop: SPACING.LARGE,
  },
  infoText: {
    ...TYPOGRAPHY.BODY_SMALL,
    color: COLORS.TEXT_GRAY,
    flex: 1,
    lineHeight: 20,
  },
});

export default WaysToEarnScreen;