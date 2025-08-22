import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  FlatList,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { useNavigation } from '@react-navigation/native';
import { COLORS, FONTS, FONT_SIZES, SPACING, BORDER_RADIUS } from '../../constants';
import Header from '../../components/ui/Header';

interface NotificationItem {
  id: string;
  category: string;
  emoji: string;
  title: string;
  description: string;
  timestamp: string;
  hasViewDetails?: boolean;
}

const NotificationsScreen: React.FC = () => {
  const navigation = useNavigation();
  const [activeFilter, setActiveFilter] = useState('All');

  const filterOptions = ['All', 'Surge', 'Earnings', 'My Shifts', 'Ticket', 'General'];

  const notifications: NotificationItem[] = [
    {
      id: '1',
      category: 'GENERAL',
      emoji: '💬',
      title: 'Chat with Grooso - Report a technical issue',
      description: 'Hi There, Please report the technical issue by filling out the google form. ...',
      timestamp: '21 hours ago',
      hasViewDetails: true,
    },
    {
      id: '2',
      category: 'GENERAL',
      emoji: '🍕',
      title: 'Lunch Shift = More Orders 🤑',
      description: 'Delivery Partners in your zone earned ₹326.0 in Lunch shift yesterday!',
      timestamp: '22 hours ago',
    },
    {
      id: '3',
      category: 'GENERAL',
      emoji: '🎁',
      title: 'New! Grooso Special Benefits',
      description: 'Click here to see 💸loans, advance payout & more....',
      timestamp: '22 hours ago',
      hasViewDetails: true,
    },
    {
      id: '4',
      category: 'GENERAL',
      emoji: '💰',
      title: 'ADVANCE SALARIES!',
      description: 'Hey Partner,\nYour Fast deliveries deserve...ADVANCE SALARI...',
      timestamp: 'Jul 31, 12:00 PM',
    },
  ];

  const filteredNotifications = activeFilter === 'All' 
    ? notifications 
    : notifications.filter(notification => 
        notification.category.toLowerCase() === activeFilter.toLowerCase() ||
        (activeFilter === 'My Shifts' && notification.category === 'MY SHIFTS')
      );

  const FilterChip = ({ label, isActive, onPress }: { 
    label: string; 
    isActive: boolean; 
    onPress: () => void; 
  }) => (
    <TouchableOpacity
      style={[
        styles.filterChip,
        isActive && styles.activeFilterChip
      ]}
      onPress={onPress}
    >
      <Text style={[
        styles.filterChipText,
        isActive && styles.activeFilterChipText
      ]}>
        {label}
      </Text>
    </TouchableOpacity>
  );

  const NotificationCard = ({ item }: { item: NotificationItem }) => (
    <View style={styles.notificationCard}>
      <View style={styles.notificationHeader}>
        <Text style={styles.categoryLabel}>{item.category}</Text>
        <Text style={styles.timestamp}>{item.timestamp}</Text>
      </View>
      
      <View style={styles.notificationContent}>
        <Text style={styles.emojiIcon}>{item.emoji}</Text>
        <View style={styles.notificationText}>
          <Text style={styles.notificationTitle}>{item.title}</Text>
          <Text style={styles.notificationDescription}>{item.description}</Text>
          {item.hasViewDetails && (
            <TouchableOpacity style={styles.viewDetailsButton}>
              <Text style={styles.viewDetailsText}>View details</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <StatusBar backgroundColor={COLORS.WHITE} barStyle="dark-content" />
      
      {/* Header */}
      <Header
        title="Notifications"
        onBackPress={() => navigation.goBack()}
      />

      {/* Filter Chips */}
      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={false}
        style={styles.filterContainer}
        contentContainerStyle={styles.filterContent}
      >
        {filterOptions.map((filter) => (
          <FilterChip
            key={filter}
            label={filter}
            isActive={activeFilter === filter}
            onPress={() => setActiveFilter(filter)}
          />
        ))}
      </ScrollView>

      {/* Notifications List */}
      <FlatList
        data={filteredNotifications}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <NotificationCard item={item} />}
        style={styles.notificationsList}
        contentContainerStyle={styles.notificationsContent}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.WHITE,
  },
  filterContainer: {
    backgroundColor: COLORS.WHITE,
    paddingVertical: SPACING.SMALL,
    maxHeight: 50,
  },
  filterContent: {
    paddingHorizontal: SPACING.MEDIUM,
    alignItems: 'center',
  },
  filterChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    marginRight: SPACING.SMALL,
    backgroundColor: COLORS.WHITE,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: COLORS.CARD_SHADOW,
    height: 36,
    justifyContent: 'center',
    alignItems: 'center',
    minWidth: 60,
  },
  activeFilterChip: {
    backgroundColor: COLORS.BLACK,
    borderColor: COLORS.BLACK,
  },
  filterChipText: {
    fontSize: FONT_SIZES.SMALL,
    fontFamily: FONTS.MEDIUM,
    color: COLORS.SECONDARY_TEXT,
    textAlign: 'center',
    lineHeight: 16,
  },
  activeFilterChipText: {
    color: COLORS.WHITE,
  },
  notificationsList: {
    flex: 1,
  },
  notificationsContent: {
    padding: SPACING.MEDIUM,
  },
  notificationCard: {
    backgroundColor: COLORS.WHITE,
    borderRadius: BORDER_RADIUS.LARGE,
    padding: SPACING.MEDIUM,
    marginBottom: SPACING.MEDIUM,
    elevation: 2,
    shadowColor: COLORS.BLACK,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  notificationHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.SMALL,
  },
  categoryLabel: {
    fontSize: FONT_SIZES.SMALL,
    fontFamily: FONTS.BOLD,
    color: COLORS.SECONDARY_TEXT,
    letterSpacing: 0.5,
  },
  timestamp: {
    fontSize: FONT_SIZES.SMALL,
    fontFamily: FONTS.LIGHT,
    color: COLORS.SECONDARY_TEXT,
  },
  notificationContent: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  emojiIcon: {
    fontSize: 24,
    marginRight: SPACING.MEDIUM,
    marginTop: 2,
  },
  notificationText: {
    flex: 1,
  },
  notificationTitle: {
    fontSize: FONT_SIZES.LARGE,
    fontFamily: FONTS.BOLD,
    color: COLORS.BLACK,
    marginBottom: SPACING.SMALL,
    lineHeight: 22,
  },
  notificationDescription: {
    fontSize: FONT_SIZES.MEDIUM,
    fontFamily: FONTS.REGULAR,
    color: COLORS.SECONDARY_TEXT,
    lineHeight: 20,
    marginBottom: SPACING.SMALL,
  },
  viewDetailsButton: {
    alignSelf: 'flex-start',
  },
  viewDetailsText: {
    fontSize: FONT_SIZES.MEDIUM,
    fontFamily: FONTS.MEDIUM,
    color: COLORS.SWIGGY_ORANGE,
  },
});

export default NotificationsScreen;
