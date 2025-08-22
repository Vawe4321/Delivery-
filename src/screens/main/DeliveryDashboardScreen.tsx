import React, { useState, useEffect } from 'react';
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
import { COLORS, SPACING, BORDER_RADIUS, FONT_SIZES, ICON_SIZES, BUTTON_HEIGHTS } from '../../constants';

const { width, height } = Dimensions.get('window');

interface DeliveryDashboardScreenProps {
  navigation: any;
}

const DeliveryDashboardScreen: React.FC<DeliveryDashboardScreenProps> = ({ navigation }) => {
  const [isOnline, setIsOnline] = useState(false);
  const [activeTab, setActiveTab] = useState('Today');

  const showNotification = (message: string) => {
    Alert.alert('Notification', message, [{ text: 'OK' }]);
  };

  const toggleOnlineStatus = () => {
    setIsOnline(!isOnline);
    showNotification(isOnline ? 'You are now offline.' : 'You are now online! Start receiving orders.');
  };

  const switchTab = (tab: string) => {
    setActiveTab(tab);
  };

  const getStats = () => {
    if (activeTab === 'Today') {
      return {
        earnings: '₹0',
        hours: '0:00 hrs',
        orders: '0',
      };
    } else {
      return {
        earnings: '₹1,250',
        hours: '12:30 hrs',
        orders: '15',
      };
    }
  };

  const carouselData = [
    {
      id: '1',
      title: 'Unlock benefits by delivering 5th order',
      icon: 'card-giftcard',
      gradient: [COLORS.accent, COLORS.accentDark],
      action: 'Go online and deliver order',
      description: 'Complete 5 deliveries to unlock exclusive rewards',
    },
    {
      id: '2',
      title: 'A new App update is available',
      icon: 'system-update',
      gradient: [COLORS.info, COLORS.infoDark],
      action: 'Update now',
      description: 'Get the latest features and improvements',
    },
    {
      id: '3',
      title: 'New offers added for 5th Aug',
      icon: 'attach-money',
      gradient: [COLORS.success, COLORS.successDark],
      action: 'View offers',
      description: 'Check out exciting new offers and bonuses',
    },
    {
      id: '4',
      title: 'Refer a friend and earn ₹5,500',
      icon: 'group',
      gradient: [COLORS.primary, COLORS.primaryDark],
      action: 'Refer now',
      description: 'Invite friends and earn big rewards',
    },
    {
      id: '5',
      title: 'Get Monsoon Gear – Flat 30% Off',
      icon: 'umbrella',
      gradient: [COLORS.warning, COLORS.warningDark],
      action: 'Shop now',
      description: 'Stay dry and comfortable this monsoon',
    },
  ];

  const stats = getStats();

  const renderCarouselItem = ({ item }: { item: any }) => (
    <TouchableOpacity
      style={styles.carouselItem}
      onPress={() => showNotification(`Clicked: ${item.title}`)}
    >
      <LinearGradient
        colors={item.gradient}
        style={styles.carouselCard}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <View style={styles.carouselOverlay}>
          <View style={styles.carouselIconContainer}>
            <Icon name={item.icon} size={ICON_SIZES.xl} color={COLORS.text.inverse} />
          </View>
          <Text style={styles.carouselTitle}>{item.title}</Text>
          <Text style={styles.carouselDescription}>{item.description}</Text>
          <TouchableOpacity
            style={styles.carouselActionButton}
            onPress={() => showNotification(`Action: ${item.action}`)}
          >
            <Text style={styles.carouselActionText}>{item.action}</Text>
          </TouchableOpacity>
        </View>
      </LinearGradient>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.secondary} />
      
      {/* Header */}
      <LinearGradient
        colors={[COLORS.secondary, COLORS.secondaryDark]}
        style={styles.header}
      >
        <View style={styles.headerContent}>
          <View style={styles.greetingContainer}>
            <Text style={styles.greetingText}>
              Good Morning Naga Sai Akula!
            </Text>
            <Text style={styles.subtitleText}>
              Ready to deliver and earn?
            </Text>
          </View>
          <TouchableOpacity
            style={[styles.onlineToggle, isOnline && styles.onlineToggleActive]}
            onPress={toggleOnlineStatus}
          >
            <View style={[styles.toggleCircle, isOnline && styles.toggleCircleActive]} />
            <Text style={styles.toggleText}>
              {isOnline ? 'ONLINE' : 'OFFLINE'}
            </Text>
          </TouchableOpacity>
        </View>
      </LinearGradient>

      <ScrollView style={styles.mainContent} showsVerticalScrollIndicator={false}>
        {/* Quick Actions Carousel */}
        <View style={styles.carouselSection}>
          <Text style={styles.carouselSectionTitle}>Quick Actions</Text>
          <FlatList
            data={carouselData}
            renderItem={renderCarouselItem}
            keyExtractor={(item) => item.id}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.carouselContent}
            snapToInterval={width * 0.85 + SPACING.lg}
            decelerationRate={0.8}
            bounces={true}
            bouncesZoom={true}
            alwaysBounceHorizontal={true}
            alwaysBounceVertical={false}
          />
        </View>

        {/* Progress Card */}
        <View style={styles.progressCard}>
          <View style={styles.progressHeader}>
            <Text style={styles.progressTitle}>Progress</Text>
            <View style={styles.tabContainer}>
              <TouchableOpacity
                style={[styles.tab, activeTab === 'Today' && styles.activeTab]}
                onPress={() => switchTab('Today')}
              >
                <Text style={[styles.tabText, activeTab === 'Today' && styles.activeTabText]}>
                  Today
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.tab, activeTab === 'This Week' && styles.activeTab]}
                onPress={() => switchTab('This Week')}
              >
                <Text style={[styles.tabText, activeTab === 'This Week' && styles.activeTabText]}>
                  This Week
                </Text>
              </TouchableOpacity>
            </View>
          </View>
          
          <View style={styles.statsContainer}>
            <View style={styles.statItem}>
              <Icon name="attach-money" size={ICON_SIZES.lg} color={COLORS.success} />
              <Text style={styles.statValue}>{stats.earnings}</Text>
              <Text style={styles.statLabel}>Earnings</Text>
            </View>
            <View style={styles.statItem}>
              <Icon name="schedule" size={ICON_SIZES.lg} color={COLORS.info} />
              <Text style={styles.statValue}>{stats.hours}</Text>
              <Text style={styles.statLabel}>Login Hours</Text>
            </View>
            <View style={styles.statItem}>
              <Icon name="local-shipping" size={ICON_SIZES.lg} color={COLORS.primary} />
              <Text style={styles.statValue}>{stats.orders}</Text>
              <Text style={styles.statLabel}>Orders</Text>
            </View>
          </View>
        </View>

        {/* Additional Cards */}
        <View style={styles.additionalCardsContainer}>
          <View style={styles.additionalCard}>
            <Icon name="local-shipping" size={ICON_SIZES.xl} color={COLORS.primary} />
            <Text style={styles.additionalCardTitle}>Active Deliveries</Text>
            <Text style={styles.additionalCardValue}>0</Text>
          </View>
          <View style={styles.additionalCard}>
            <Icon name="star" size={ICON_SIZES.xl} color={COLORS.warning} />
            <Text style={styles.additionalCardTitle}>Rating</Text>
            <Text style={styles.additionalCardValue}>4.8</Text>
          </View>
        </View>
      </ScrollView>

      {/* Floating Chat Icon */}
      <TouchableOpacity
        style={styles.floatingChatIcon}
        onPress={() => showNotification('Opening chat...')}
      >
        <Icon name="chat" size={ICON_SIZES.lg} color={COLORS.text.inverse} />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background.level1,
  },
  header: {
    paddingTop: SPACING.xxxl + SPACING.lg,
    paddingHorizontal: SPACING.xl,
    paddingBottom: SPACING.lg,
    shadowColor: COLORS.shadow.light,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 1,
    shadowRadius: 8,
    elevation: 4,
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  greetingContainer: {
    flex: 1,
  },
  greetingText: {
    fontSize: FONT_SIZES.xxl,
    fontWeight: '700',
    color: COLORS.text.inverse,
    marginBottom: SPACING.xs,
  },
  subtitleText: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.text.inverse,
    opacity: 0.8,
  },
  onlineToggle: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.background.paper,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    borderRadius: BORDER_RADIUS.round,
    shadowColor: COLORS.shadow.light,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 1,
    shadowRadius: 4,
    elevation: 2,
  },
  onlineToggleActive: {
    backgroundColor: COLORS.success,
  },
  toggleCircle: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: COLORS.gray[400],
    marginRight: SPACING.sm,
  },
  toggleCircleActive: {
    backgroundColor: COLORS.text.inverse,
  },
  toggleText: {
    fontSize: FONT_SIZES.sm,
    fontWeight: '600',
    color: COLORS.text.primary,
  },
  mainContent: {
    flex: 1,
  },
  carouselSection: {
    marginTop: SPACING.lg,
  },
  carouselSectionTitle: {
    fontSize: FONT_SIZES.xl,
    fontWeight: '700',
    color: COLORS.text.primary,
    marginHorizontal: SPACING.xl,
    marginBottom: SPACING.md,
  },
  carouselContent: {
    paddingHorizontal: SPACING.lg,
  },
  carouselItem: {
    width: width * 0.85,
    marginVertical: SPACING.xs,
  },
  carouselCard: {
    borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.xxl,
    minHeight: 140,
    shadowColor: COLORS.shadow.medium,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 1,
    shadowRadius: 12,
    elevation: 10,
  },
  carouselOverlay: {
    flex: 1,
    justifyContent: 'space-between',
  },
  carouselIconContainer: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: SPACING.md,
    shadowColor: COLORS.shadow.light,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 1,
    shadowRadius: 4,
    elevation: 2,
  },
  carouselTitle: {
    fontSize: FONT_SIZES.lg,
    fontWeight: '700',
    color: COLORS.text.inverse,
    marginBottom: SPACING.xs,
  },
  carouselDescription: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.text.inverse,
    opacity: 0.9,
    marginBottom: SPACING.md,
  },
  carouselActionButton: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    borderRadius: BORDER_RADIUS.md,
    alignSelf: 'flex-start',
  },
  carouselActionText: {
    fontSize: FONT_SIZES.sm,
    fontWeight: '600',
    color: COLORS.text.inverse,
  },
  progressCard: {
    backgroundColor: COLORS.background.paper,
    margin: SPACING.lg,
    borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.xl,
    shadowColor: COLORS.shadow.light,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 1,
    shadowRadius: 8,
    elevation: 3,
  },
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.lg,
  },
  progressTitle: {
    fontSize: FONT_SIZES.xl,
    fontWeight: '700',
    color: COLORS.text.primary,
  },
  tabContainer: {
    flexDirection: 'row',
    backgroundColor: COLORS.background.level1,
    borderRadius: BORDER_RADIUS.md,
    padding: SPACING.xs,
  },
  tab: {
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    borderRadius: BORDER_RADIUS.sm,
  },
  activeTab: {
    backgroundColor: COLORS.primary,
  },
  tabText: {
    fontSize: FONT_SIZES.sm,
    fontWeight: '600',
    color: COLORS.text.secondary,
  },
  activeTabText: {
    color: COLORS.text.inverse,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  statItem: {
    alignItems: 'center',
    flex: 1,
  },
  statValue: {
    fontSize: FONT_SIZES.xl,
    fontWeight: '700',
    color: COLORS.text.primary,
    marginTop: SPACING.xs,
    marginBottom: SPACING.xs,
  },
  statLabel: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.text.secondary,
    textAlign: 'center',
  },
  additionalCardsContainer: {
    flexDirection: 'row',
    paddingHorizontal: SPACING.lg,
    marginBottom: SPACING.xl,
  },
  additionalCard: {
    flex: 1,
    backgroundColor: COLORS.background.paper,
    borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.lg,
    marginHorizontal: SPACING.sm,
    alignItems: 'center',
    shadowColor: COLORS.shadow.light,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 1,
    shadowRadius: 4,
    elevation: 2,
  },
  additionalCardTitle: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.text.secondary,
    marginTop: SPACING.sm,
    marginBottom: SPACING.xs,
  },
  additionalCardValue: {
    fontSize: FONT_SIZES.xl,
    fontWeight: '700',
    color: COLORS.text.primary,
  },
  floatingChatIcon: {
    position: 'absolute',
    bottom: SPACING.xl,
    right: SPACING.xl,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: COLORS.accent,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: COLORS.shadow.medium,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 1,
    shadowRadius: 8,
    elevation: 6,
  },
});

export default DeliveryDashboardScreen; 
