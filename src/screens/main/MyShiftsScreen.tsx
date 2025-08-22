import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  Dimensions,
  StatusBar,
  FlatList,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/MaterialIcons';

const { width, height } = Dimensions.get('window');

// Design System Constants
const COLORS = {
  primary: '#699f38',
  primaryDark: '#245e34',
  primaryLight: '#e8f5d8',
  secondary: '#13766f',
  secondaryDark: '#042f34',
  secondaryLight: '#d4f1ef',
  accent: '#dd5e25',
  success: '#4CAF50',
  warning: '#FFC107',
  error: '#F44336',
  info: '#2196F3',
  gray: {
    50: '#FAFAFA',
    100: '#F5F5F5',
    200: '#EEEEEE',
    300: '#E0E0E0',
    400: '#BDBDBD',
    500: '#9E9E9E',
    600: '#757575',
    700: '#616161',
    800: '#424242',
    900: '#212121',
  },
  text: {
    primary: '#212121',
    secondary: '#757575',
    disabled: '#BDBDBD',
    hint: '#9E9E9E',
    inverse: '#FFFFFF',
    link: '#1976D2',
  },
  background: {
    default: '#FFFFFF',
    paper: '#FFFFFF',
    level1: '#F5F5F5',
    level2: '#EEEEEE',
    level3: '#E0E0E0',
  },
  shadow: {
    light: 'rgba(0, 0, 0, 0.08)',
    medium: 'rgba(0, 0, 0, 0.12)',
    heavy: 'rgba(0, 0, 0, 0.16)',
  },
};

const SPACING = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  xxxl: 32,
};

const FONT_SIZES = {
  xs: 10,
  sm: 12,
  md: 14,
  lg: 16,
  xl: 18,
  xxl: 20,
  xxxl: 24,
  title: 28,
  heading: 32,
};

const BORDER_RADIUS = {
  xs: 2,
  sm: 4,
  md: 8,
  lg: 12,
  xl: 16,
  xxl: 20,
  round: 50,
};

const BUTTON_HEIGHTS = {
  small: 32,
  medium: 44,
  large: 56,
};

const ICON_SIZES = {
  xs: 12,
  sm: 16,
  md: 20,
  lg: 24,
  xl: 28,
  xxl: 32,
};

interface MyShiftsScreenProps {
  navigation: any;
}

interface ShiftCard {
  id: string;
  timeRange: string;
  earningsRange: string;
  duration: string;
  isBooked: boolean;
  maxxBonus?: string;
}

interface ShiftSection {
  id: string;
  title: string;
  shifts: ShiftCard[];
  maxxBonusDetails?: boolean;
}

const MyShiftsScreen: React.FC<MyShiftsScreenProps> = ({ navigation }) => {
  const [selectedDay, setSelectedDay] = useState(0);
  const [expandedSections, setExpandedSections] = useState<{ [key: string]: boolean }>({
    snacks: true,
    dinner: true,
    lateNight: true,
  });

  const showNotification = (message: string) => {
    Alert.alert('Notification', message, [{ text: 'OK' }]);
  };

  const daysData = [
    { id: '0', day: 'Today', date: '5', isSelected: true, isOpen: false },
    { id: '1', day: 'Wed', date: '6', isSelected: false, isOpen: false },
    { id: '2', day: 'Thu', date: '7', isSelected: false, isOpen: false },
    { id: '3', day: 'Fri', date: '8', isSelected: false, isOpen: false },
    { id: '4', day: 'Sat', date: '9', isSelected: false, isOpen: true },
    { id: '5', day: 'Sun', date: '10', isSelected: false, isOpen: true },
  ];

  const shiftSections: ShiftSection[] = [
    {
      id: 'snacks',
      title: 'Snacks',
      shifts: [
        {
          id: '1',
          timeRange: '3 PM - 7 PM',
          earningsRange: '₹60 - ₹100 per hour',
          duration: '4h',
          isBooked: true,
        },
        {
          id: '2',
          timeRange: '6 PM - 7 PM',
          earningsRange: '₹70 - ₹120 per hour',
          duration: '1h',
          isBooked: false,
        },
      ],
    },
    {
      id: 'dinner',
      title: 'Dinner',
      maxxBonusDetails: true,
      shifts: [
        {
          id: '3',
          timeRange: '7 PM - 12:15 AM',
          earningsRange: '₹70 - ₹125 per hour',
          duration: '5h15m',
          isBooked: true,
          maxxBonus: 'Upto ₹25 Maxx bonus per order',
        },
        {
          id: '4',
          timeRange: '8 PM - 10 PM',
          earningsRange: '₹70 - ₹120 per hour',
          duration: '2h',
          isBooked: false,
        },
        {
          id: '5',
          timeRange: '10 PM - 11 PM',
          earningsRange: '₹70 - ₹120 per hour',
          duration: '1h',
          isBooked: false,
        },
      ],
    },
    {
      id: 'lateNight',
      title: 'Late Night',
      maxxBonusDetails: true,
      shifts: [
        {
          id: '6',
          timeRange: '12 AM - 3 AM',
          earningsRange: '₹65 - ₹135 per hour',
          duration: '3h',
          isBooked: true,
          maxxBonus: 'Upto ₹25 Maxx bonus per order',
        },
        {
          id: '7',
          timeRange: '3 AM - 5:30 AM',
          earningsRange: '₹45 - ₹125 per hour',
          duration: '2h30m',
          isBooked: true,
          maxxBonus: 'Upto ₹25 Maxx bonus per order',
        },
      ],
    },
  ];

  const handleDaySelect = (index: number) => {
    setSelectedDay(index);
    showNotification(`Selected ${daysData[index].day} ${daysData[index].date}`);
  };

  const toggleSection = (sectionId: string) => {
    setExpandedSections(prev => ({
      ...prev,
      [sectionId]: !prev[sectionId],
    }));
  };

  const cancelShift = (shiftId: string) => {
    Alert.alert(
      'Cancel Shift',
      'Are you sure you want to cancel this shift?',
      [
        { text: 'No', style: 'cancel' },
        { 
          text: 'Yes', 
          onPress: () => showNotification(`Shift ${shiftId} cancelled successfully`)
        },
      ]
    );
  };

  const renderDayItem = ({ item, index }: { item: any; index: number }) => (
    <TouchableOpacity
      style={[
        styles.dayCard,
        index === selectedDay && styles.selectedDayCard,
        item.isOpen && styles.openDayCard,
      ]}
      onPress={() => handleDaySelect(index)}
    >
      <Text style={[
        styles.dayText,
        index === selectedDay && styles.selectedDayText,
        item.isOpen && styles.openDayText,
      ]}>
        {item.day}
      </Text>
      <Text style={[
        styles.dateText,
        index === selectedDay && styles.selectedDateText,
        item.isOpen && styles.openDateText,
      ]}>
        {item.date}
      </Text>
      {item.isOpen && (
        <View style={styles.openBadge}>
          <Icon name="star" size={ICON_SIZES.xs} color={COLORS.text.inverse} />
          <Text style={styles.openBadgeText}>Open</Text>
        </View>
      )}
      {index === selectedDay && (
        <View style={styles.selectedIndicator} />
      )}
    </TouchableOpacity>
  );

  const renderShiftCard = (shift: ShiftCard) => (
    <View key={shift.id} style={styles.shiftCard}>
      {shift.maxxBonus && (
        <View style={styles.maxxBonusContainer}>
          <Icon name="rocket-launch" size={ICON_SIZES.sm} color={COLORS.success} />
          <Text style={styles.maxxBonusText}>{shift.maxxBonus}</Text>
        </View>
      )}
      <View style={styles.shiftCardHeader}>
        <Text style={[
          styles.shiftTimeRange,
          !shift.isBooked && styles.unbookedShiftText,
        ]}>
          {shift.timeRange}
        </Text>
        {shift.isBooked && (
          <TouchableOpacity
            style={styles.cancelButton}
            onPress={() => cancelShift(shift.id)}
          >
            <Icon name="close" size={ICON_SIZES.sm} color={COLORS.gray[500]} />
          </TouchableOpacity>
        )}
      </View>
      <Text style={[
        styles.shiftEarningsRange,
        !shift.isBooked && styles.unbookedShiftText,
      ]}>
        {shift.earningsRange}
      </Text>
      {shift.isBooked && (
        <View style={styles.bookedStatusContainer}>
          <Icon name="schedule" size={ICON_SIZES.sm} color={COLORS.success} />
          <Text style={styles.bookedStatusText}>
            {shift.duration} • Booked ✓
          </Text>
        </View>
      )}
    </View>
  );

  const renderShiftSection = (section: ShiftSection) => (
    <View key={section.id} style={styles.shiftSection}>
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>{section.title}</Text>
        {section.maxxBonusDetails && (
          <TouchableOpacity
            style={styles.maxxBonusDetailsButton}
            onPress={() => showNotification('Maxx bonus details')}
          >
            <Icon name="info" size={ICON_SIZES.sm} color={COLORS.accent} />
            <Text style={styles.maxxBonusDetailsText}>Maxx bonus details</Text>
          </TouchableOpacity>
        )}
      </View>
      {expandedSections[section.id] && (
        <View style={styles.shiftsContainer}>
          {section.shifts.map(renderShiftCard)}
        </View>
      )}
    </View>
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.secondary} />
      
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>My Shifts</Text>
        <View style={styles.headerIcons}>
          <TouchableOpacity style={styles.headerIcon}>
            <Icon name="group" size={ICON_SIZES.md} color={COLORS.text.inverse} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.headerIcon}>
            <Icon name="help" size={ICON_SIZES.md} color={COLORS.text.inverse} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.headerIcon}>
            <Icon name="person" size={ICON_SIZES.md} color={COLORS.text.inverse} />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView style={styles.mainContent} showsVerticalScrollIndicator={false}>
        {/* Promotional Banner */}
        <LinearGradient
          colors={[COLORS.accent, '#e67e22']}
          style={styles.promotionalBanner}
        >
          <View style={styles.bannerLeft}>
            <View style={styles.swiggyLogoContainer}>
              <Icon name="favorite" size={ICON_SIZES.md} color={COLORS.text.inverse} />
              <Text style={styles.swiggyText}>Swiggy</Text>
            </View>
            <Text style={styles.bannerSubtext}>Food you ❤ on time.</Text>
            <Text style={styles.bannerMainText}>SHIFTS ARE OPEN</Text>
            <TouchableOpacity
              style={styles.bookNowButton}
              onPress={() => showNotification('Opening shift booking...')}
            >
              <Text style={styles.bookNowButtonText}>BOOK NOW</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.bannerRight}>
            <View style={styles.rakhiCard}>
              <Text style={styles.rakhiEarningsText}>Rakhi Earnings</Text>
              <Text style={styles.rakhiDateText}>9th AUGUST 2025</Text>
              <View style={styles.rakhiIcon}>
                <Icon name="celebration" size={ICON_SIZES.xxxl} color={COLORS.accent} />
              </View>
            </View>
          </View>
        </LinearGradient>

        {/* Day Carousel */}
        <View style={styles.dayCarouselContainer}>
          <FlatList
            data={daysData}
            renderItem={renderDayItem}
            keyExtractor={(item) => item.id}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.dayCarouselContent}
          />
        </View>

        {/* Info Strip */}
        <View style={styles.infoStrip}>
          <Icon name="currency-rupee" size={ICON_SIZES.sm} color={COLORS.accent} />
          <Text style={styles.infoStripText}>Know the LIVE offers for you</Text>
          <Icon name="arrow-forward" size={ICON_SIZES.sm} color={COLORS.accent} />
        </View>

        {/* Shift Sections */}
        <View style={styles.shiftSectionsContainer}>
          {shiftSections.map(renderShiftSection)}
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background.level1,
  },
  header: {
    backgroundColor: COLORS.secondary,
    paddingTop: SPACING.xxxl + SPACING.lg,
    paddingHorizontal: SPACING.xl,
    paddingBottom: SPACING.lg,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    shadowColor: COLORS.shadow.light,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 1,
    shadowRadius: 8,
    elevation: 4,
  },
  headerTitle: {
    fontSize: FONT_SIZES.xxl,
    fontWeight: '700',
    color: COLORS.text.inverse,
  },
  headerIcons: {
    flexDirection: 'row',
    gap: SPACING.lg,
  },
  headerIcon: {
    width: BUTTON_HEIGHTS.medium,
    height: BUTTON_HEIGHTS.medium,
    justifyContent: 'center',
    alignItems: 'center',
  },
  mainContent: {
    flex: 1,
  },
  promotionalBanner: {
    margin: SPACING.lg,
    borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.xl,
    flexDirection: 'row',
    shadowColor: COLORS.shadow.medium,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 1,
    shadowRadius: 8,
    elevation: 4,
  },
  bannerLeft: {
    flex: 1,
  },
  swiggyLogoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.sm,
  },
  swiggyText: {
    color: COLORS.text.inverse,
    fontSize: FONT_SIZES.sm,
    fontWeight: '600',
    marginLeft: SPACING.xs,
  },
  bannerSubtext: {
    color: 'rgba(255, 255, 255, 0.8)',
    fontSize: FONT_SIZES.sm,
    marginBottom: SPACING.sm,
  },
  bannerMainText: {
    color: COLORS.text.inverse,
    fontSize: FONT_SIZES.xl,
    fontWeight: '700',
    marginBottom: SPACING.lg,
  },
  bookNowButton: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: SPACING.xl,
    paddingVertical: SPACING.md,
    borderRadius: BORDER_RADIUS.round,
    alignSelf: 'flex-start',
    shadowColor: COLORS.shadow.light,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 1,
    shadowRadius: 4,
    elevation: 2,
  },
  bookNowButtonText: {
    color: COLORS.text.inverse,
    fontSize: FONT_SIZES.sm,
    fontWeight: '600',
  },
  bannerRight: {
    width: 100,
    alignItems: 'center',
    justifyContent: 'center',
  },
  rakhiCard: {
    backgroundColor: COLORS.background.paper,
    borderRadius: BORDER_RADIUS.md,
    padding: SPACING.md,
    alignItems: 'center',
    width: 80,
    shadowColor: COLORS.shadow.light,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 1,
    shadowRadius: 4,
    elevation: 2,
  },
  rakhiEarningsText: {
    color: COLORS.accent,
    fontSize: FONT_SIZES.sm,
    fontWeight: '700',
    marginBottom: SPACING.xs,
    textAlign: 'center',
  },
  rakhiDateText: {
    color: COLORS.gray[500],
    fontSize: FONT_SIZES.xs,
    marginBottom: SPACING.sm,
    textAlign: 'center',
  },
  rakhiIcon: {
    width: ICON_SIZES.xxl,
    height: ICON_SIZES.xxl,
    borderRadius: BORDER_RADIUS.round,
    backgroundColor: COLORS.primaryLight,
    justifyContent: 'center',
    alignItems: 'center',
  },
  dayCarouselContainer: {
    marginBottom: SPACING.lg,
  },
  dayCarouselContent: {
    paddingHorizontal: SPACING.lg,
  },
  dayCard: {
    width: 60,
    height: 80,
    backgroundColor: COLORS.background.paper,
    borderRadius: BORDER_RADIUS.md,
    marginHorizontal: SPACING.md,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: COLORS.shadow.light,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 1,
    shadowRadius: 4,
    elevation: 2,
  },
  selectedDayCard: {
    backgroundColor: COLORS.accent,
  },
  openDayCard: {
    backgroundColor: COLORS.primary,
  },
  dayText: {
    fontSize: FONT_SIZES.sm,
    fontWeight: '600',
    color: COLORS.gray[500],
    marginBottom: SPACING.xs,
  },
  selectedDayText: {
    color: COLORS.text.inverse,
  },
  openDayText: {
    color: COLORS.text.inverse,
  },
  dateText: {
    fontSize: FONT_SIZES.sm,
    fontWeight: '700',
    color: COLORS.text.primary,
  },
  selectedDateText: {
    color: COLORS.text.inverse,
  },
  openDateText: {
    color: COLORS.text.inverse,
  },
  openBadge: {
    position: 'absolute',
    top: SPACING.xs,
    right: SPACING.xs,
    backgroundColor: COLORS.warning,
    borderRadius: BORDER_RADIUS.sm,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.xs,
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.xs,
  },
  openBadgeText: {
    color: COLORS.text.inverse,
    fontSize: FONT_SIZES.xs,
    fontWeight: '600',
  },
  selectedIndicator: {
    position: 'absolute',
    bottom: -SPACING.xs,
    width: 0,
    height: 0,
    backgroundColor: 'transparent',
    borderStyle: 'solid',
    borderLeftWidth: 6,
    borderRightWidth: 6,
    borderTopWidth: 8,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    borderTopColor: COLORS.accent,
  },
  infoStrip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.background.level2,
    marginHorizontal: SPACING.lg,
    marginBottom: SPACING.lg,
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
    borderRadius: BORDER_RADIUS.md,
    gap: SPACING.sm,
  },
  infoStripText: {
    flex: 1,
    fontSize: FONT_SIZES.sm,
    color: COLORS.text.primary,
    fontWeight: '500',
  },
  shiftSectionsContainer: {
    paddingHorizontal: SPACING.lg,
    paddingBottom: SPACING.xl,
  },
  shiftSection: {
    backgroundColor: COLORS.background.paper,
    borderRadius: BORDER_RADIUS.lg,
    marginBottom: SPACING.lg,
    shadowColor: COLORS.shadow.light,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 1,
    shadowRadius: 8,
    elevation: 3,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: SPACING.xl,
    paddingVertical: SPACING.lg,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.background.level1,
  },
  sectionTitle: {
    fontSize: FONT_SIZES.xl,
    fontWeight: '700',
    color: COLORS.text.primary,
  },
  maxxBonusDetailsButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.xs,
  },
  maxxBonusDetailsText: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.accent,
    fontWeight: '500',
  },
  shiftsContainer: {
    padding: SPACING.lg,
  },
  shiftCard: {
    backgroundColor: COLORS.background.level1,
    borderRadius: BORDER_RADIUS.md,
    padding: SPACING.lg,
    marginBottom: SPACING.md,
    shadowColor: COLORS.shadow.light,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 1,
    shadowRadius: 2,
    elevation: 1,
  },
  maxxBonusContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
    marginBottom: SPACING.sm,
  },
  maxxBonusText: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.success,
    fontWeight: '600',
  },
  shiftCardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: SPACING.sm,
  },
  shiftTimeRange: {
    fontSize: FONT_SIZES.sm,
    fontWeight: '700',
    color: COLORS.text.primary,
    flex: 1,
  },
  unbookedShiftText: {
    color: COLORS.gray[500],
  },
  cancelButton: {
    width: ICON_SIZES.md,
    height: ICON_SIZES.md,
    justifyContent: 'center',
    alignItems: 'center',
  },
  shiftEarningsRange: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.gray[500],
    marginBottom: SPACING.sm,
  },
  bookedStatusContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.xs,
  },
  bookedStatusText: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.success,
    fontWeight: '600',
  },
});

export default MyShiftsScreen; 