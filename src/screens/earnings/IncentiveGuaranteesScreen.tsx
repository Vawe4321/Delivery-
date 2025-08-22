import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { COLORS, SPACING, TYPOGRAPHY, BORDER_RADIUS } from '../../constants';


interface IncentiveGuaranteesScreenProps {
  navigation: any;
}

const IncentiveGuaranteesScreen: React.FC<IncentiveGuaranteesScreenProps> = ({ navigation }) => {
  const [selectedDate, setSelectedDate] = useState('Today');
  const [selectedFilter, setSelectedFilter] = useState('All');

  const dates = ['Today', 'Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const filters = ['All', 'Max Bonus', 'Daily'];

  const incentiveCards = [
    {
      id: 1,
      title: 'Peak Hour Bonus',
      subtitle: 'Complete 5 orders during peak hours',
      progress: 3,
      total: 5,
      bonus: '₹150',
      validity: 'Valid till 11:59 PM',
      shift: 'Lunch',
    },
    {
      id: 2,
      title: 'Daily Target',
      subtitle: 'Complete 12 orders today',
      progress: 8,
      total: 12,
      bonus: '₹200',
      validity: 'Valid till 11:59 PM',
      shift: 'All Day',
    },
    {
      id: 3,
      title: 'Weekend Bonus',
      subtitle: 'Complete 8 orders this weekend',
      progress: 2,
      total: 8,
      bonus: '₹300',
      validity: 'Valid till Sunday 11:59 PM',
      shift: 'Weekend',
    },
  ];

  const renderProgressBar = (progress: number, total: number) => {
    const percentage = (progress / total) * 100;
    return (
      <View style={styles.progressContainer}>
        <View style={styles.progressBackground}>
          <View style={[styles.progressFill, { width: `${percentage}%` }]} />
        </View>
        <Text style={styles.progressText}>{progress}/{total}</Text>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar backgroundColor={COLORS.WHITE} barStyle="dark-content" />
      


      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Date Selector */}
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false}
          style={styles.dateScrollContainer}
          contentContainerStyle={styles.dateContainer}
        >
          {dates.map((date) => (
            <TouchableOpacity
              key={date}
              style={[
                styles.dateChip,
                selectedDate === date && styles.selectedDateChip
              ]}
              onPress={() => setSelectedDate(date)}
            >
              <Text style={[
                styles.dateText,
                selectedDate === date && styles.selectedDateText
              ]}>
                {date}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Filter Tabs */}
        <View style={styles.filterContainer}>
          {filters.map((filter) => (
            <TouchableOpacity
              key={filter}
              style={[
                styles.filterTab,
                selectedFilter === filter && styles.selectedFilterTab
              ]}
              onPress={() => setSelectedFilter(filter)}
            >
              <Text style={[
                styles.filterText,
                selectedFilter === filter && styles.selectedFilterText
              ]}>
                {filter}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Incentive Cards */}
        <View style={styles.cardsContainer}>
          {incentiveCards.map((card) => (
            <View key={card.id} style={styles.incentiveCard}>
              <View style={styles.cardHeader}>
                <View style={styles.cardTitleContainer}>
                  <Text style={styles.cardTitle}>{card.title}</Text>
                  <View style={[styles.shiftBadge, { backgroundColor: card.shift === 'Lunch' ? COLORS.SWIGGY_ORANGE : card.shift === 'Weekend' ? '#9C27B0' : '#4CAF50' }]}>
                    <Text style={styles.shiftText}>{card.shift}</Text>
                  </View>
                </View>
                <Text style={styles.bonusAmount}>{card.bonus}</Text>
              </View>
              
              <Text style={styles.cardSubtitle}>{card.subtitle}</Text>
              
              {renderProgressBar(card.progress, card.total)}
              
              <Text style={styles.validityText}>{card.validity}</Text>
            </View>
          ))}
        </View>

        {/* Info Banner */}
        <View style={styles.infoBanner}>
          <Icon name="info" size={20} color={COLORS.SWIGGY_ORANGE} />
          <Text style={styles.infoText}>
            Complete your targets to earn guaranteed bonuses. Bonuses are credited within 24 hours.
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
  dateScrollContainer: {
    marginVertical: SPACING.MEDIUM,
  },
  dateContainer: {
    paddingHorizontal: SPACING.MEDIUM,
    gap: SPACING.SMALL,
  },
  dateChip: {
    paddingHorizontal: SPACING.MEDIUM,
    paddingVertical: SPACING.SMALL,
    borderRadius: BORDER_RADIUS.LARGE,
    backgroundColor: COLORS.BACKGROUND,
    minWidth: 60,
    alignItems: 'center',
  },
  selectedDateChip: {
    backgroundColor: COLORS.SWIGGY_ORANGE,
  },
  dateText: {
    ...TYPOGRAPHY.BODY_MEDIUM,
    color: COLORS.TEXT_GRAY,
  },
  selectedDateText: {
    color: COLORS.WHITE,
    fontWeight: '600',
  },
  filterContainer: {
    flexDirection: 'row',
    paddingHorizontal: SPACING.MEDIUM,
    marginBottom: SPACING.MEDIUM,
    gap: SPACING.SMALL,
  },
  filterTab: {
    paddingHorizontal: SPACING.MEDIUM,
    paddingVertical: SPACING.SMALL,
    borderRadius: BORDER_RADIUS.MEDIUM,
    backgroundColor: COLORS.BACKGROUND,
  },
  selectedFilterTab: {
    backgroundColor: COLORS.SWIGGY_ORANGE,
  },
  filterText: {
    ...TYPOGRAPHY.BODY_MEDIUM,
    color: COLORS.TEXT_GRAY,
  },
  selectedFilterText: {
    color: COLORS.WHITE,
    fontWeight: '600',
  },
  cardsContainer: {
    paddingHorizontal: SPACING.MEDIUM,
    gap: SPACING.MEDIUM,
  },
  incentiveCard: {
    backgroundColor: COLORS.WHITE,
    borderRadius: BORDER_RADIUS.LARGE,
    padding: SPACING.MEDIUM,
    elevation: 2,
    shadowColor: COLORS.BLACK,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    borderWidth: 1,
    borderColor: COLORS.CARD_SHADOW,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: SPACING.SMALL,
  },
  cardTitleContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.SMALL,
  },
  cardTitle: {
    ...TYPOGRAPHY.H3,
    color: COLORS.BLACK,
    flex: 1,
  },
  shiftBadge: {
    paddingHorizontal: SPACING.SMALL,
    paddingVertical: 4,
    borderRadius: BORDER_RADIUS.SMALL,
  },
  shiftText: {
    ...TYPOGRAPHY.CAPTION,
    color: COLORS.WHITE,
    fontWeight: '600',
  },
  bonusAmount: {
    ...TYPOGRAPHY.H2,
    color: COLORS.SWIGGY_ORANGE,
    fontWeight: '700',
  },
  cardSubtitle: {
    ...TYPOGRAPHY.BODY_MEDIUM,
    color: COLORS.SECONDARY_TEXT,
    marginBottom: SPACING.MEDIUM,
  },
  progressContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.SMALL,
    marginBottom: SPACING.SMALL,
  },
  progressBackground: {
    flex: 1,
    height: 8,
    backgroundColor: COLORS.BACKGROUND,
    borderRadius: BORDER_RADIUS.SMALL,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: COLORS.SWIGGY_ORANGE,
    borderRadius: BORDER_RADIUS.SMALL,
  },
  progressText: {
    ...TYPOGRAPHY.BODY_SMALL,
    color: COLORS.TEXT_GRAY,
    fontWeight: '600',
  },
  validityText: {
    ...TYPOGRAPHY.CAPTION,
    color: COLORS.SECONDARY_TEXT,
  },
  infoBanner: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: '#FFF3E0',
    margin: SPACING.MEDIUM,
    padding: SPACING.MEDIUM,
    borderRadius: BORDER_RADIUS.MEDIUM,
    gap: SPACING.SMALL,
  },
  infoText: {
    ...TYPOGRAPHY.BODY_SMALL,
    color: COLORS.TEXT_GRAY,
    flex: 1,
    lineHeight: 20,
  },
});

export default IncentiveGuaranteesScreen;