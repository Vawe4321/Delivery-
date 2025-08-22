import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Text,
  SafeAreaView,
  Dimensions,
  StatusBar,
  FlatList,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import Icon2 from 'react-native-vector-icons/MaterialCommunityIcons';
import { COLORS, SPACING, BORDER_RADIUS, FONT_SIZES, ICON_SIZES } from '../../constants';

interface HomeScreenProps {
  navigation: any;
}

const { width } = Dimensions.get('window');

const HomeScreen: React.FC<HomeScreenProps> = ({ navigation }) => {
  const [isOnline, setIsOnline] = useState(false);
  const [selectedTab, setSelectedTab] = useState('Today');

  const incentiveData = [
    {
      id: 1,
      type: 'Daily Incentive',
      count: '1 of 2',
      title: 'Deliver 18 more orders to get ₹210 Incentive',
      progress: 0,
      target: 18,
      nextTarget: 24,
      currentValue: 0,
      unit: 'Trips Count',
      milestones: [
        { value: 18, reward: 210 },
        { value: 24, reward: 275 }
      ]
    },
    {
      id: 2,
      type: 'Daily Minimum Guarantee',
      count: '1 of 2',
      title: 'Check conditions here',
      progress: 0,
      target: 240, // 4 hours in minutes
      currentValue: 0,
      unit: 'Login Time (In mins)',
      milestones: [
        { value: 240, reward: 450 }
      ]
    }
  ];

  const carouselData = [
    {
      id: 1,
      title: 'EARN UPTO ₹5,500',
      subtitle: 'REFERRAL BONUS',
      description: 'START EARNING IN 3 DAYS',
      buttonText: 'CLICK TO REFER',
      backgroundColor: '#FF6600',
      image: '👨‍💼'
    },
    {
      id: 2,
      title: 'Get Ready for Monsoon!',
      subtitle: 'Get Raincoats, T-shirts & Bags at discounted prices.',
      buttonText: 'Go to Swiggy Store',
      backgroundColor: '#FF6600',
      image: '🌧️'
    }
  ];

  const renderIncentiveCard = ({ item }: { item: any }) => (
    <View style={styles.incentiveCard}>
      <View style={styles.incentiveHeader}>
        <Text style={styles.incentiveType}>{item.type} ({item.count}) Today</Text>
        <Icon name="arrow-forward" size={16} color="#FF6600" />
      </View>
      <Text style={styles.incentiveTitle}>{item.title}</Text>
      <View style={styles.progressContainer}>
        <View style={styles.progressBar}>
          <View style={styles.progressFill} />
          <View style={styles.deliveryIcon}>
            <Icon name="local-shipping" size={12} color="#FF6600" />
          </View>
          {item.milestones.map((milestone: any, index: number) => (
            <View key={index} style={[styles.milestone, { left: `${(milestone.value / item.target) * 100}%` }]}>
              <View style={styles.milestoneLabel}>
                <Text style={styles.milestoneValue}>{milestone.value}</Text>
                <Text style={styles.milestoneReward}>₹{milestone.reward}</Text>
                <Icon name="currency-rupee" size={12} color="#FF6600" />
              </View>
            </View>
          ))}
        </View>
        <Text style={styles.currentStatus}>{item.unit}: {item.currentValue}</Text>
      </View>
    </View>
  );

  const renderCarouselItem = ({ item }: { item: any }) => (
    <View style={[styles.carouselItem, { backgroundColor: item.backgroundColor }]}>
      <View style={styles.carouselContent}>
        <View style={styles.carouselLeft}>
          <Text style={styles.carouselTitle}>{item.title}</Text>
          {item.subtitle && <Text style={styles.carouselSubtitle}>{item.subtitle}</Text>}
          {item.description && <Text style={styles.carouselDescription}>{item.description}</Text>}
          <TouchableOpacity style={styles.carouselButton}>
            <Text style={styles.carouselButtonText}>{item.buttonText}</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.carouselImage}>
          <Text style={styles.carouselImageText}>{item.image}</Text>
        </View>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#424242" />
      
      {/* Header with Status Bar */}
      <View style={styles.header}>
        <View style={styles.statusBar}>
          <Text style={styles.timeText}>10:07 G</Text>
          <View style={styles.statusIcons}>
            <Icon name="notifications" size={16} color="#F44336" />
            <Icon name="chat" size={16} color="#FFFFFF" />
            <Icon name="headset-mic" size={16} color="#FFFFFF" />
          </View>
        </View>
        
        <View style={styles.headerContent}>
          <TouchableOpacity 
            style={[styles.onlineToggle, isOnline && styles.onlineToggleActive]} 
            onPress={() => setIsOnline(!isOnline)}
          >
            <View style={[styles.toggleCircle, isOnline && styles.toggleCircleActive]} />
            <Text style={[styles.toggleText, isOnline && styles.toggleTextActive]}>
              {isOnline ? 'ONLINE' : 'OFFLINE'}
            </Text>
          </TouchableOpacity>
          
          <Text style={styles.greetingText}>Good Morning Naga Sai Akula!</Text>
        </View>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Unlock Benefits Card */}
        <View style={styles.card}>
          <View style={styles.cardContent}>
            <Text style={styles.cardTitle}>Unlock benefits by delivering 5th order</Text>
            <TouchableOpacity style={styles.orangeButton}>
              <Text style={styles.buttonText}>Go online and deliver order</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.cardIcon}>
            <Icon name="card-giftcard" size={32} color="#FF6600" />
          </View>
        </View>

        {/* App Update Card */}
        <View style={styles.card}>
          <View style={styles.cardContent}>
            <Text style={styles.cardTitle}>A new App update is available</Text>
            <TouchableOpacity style={styles.orangeButton}>
              <Text style={styles.buttonText}>Update now</Text>
              <Icon name="arrow-forward" size={16} color="#FFFFFF" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Offers Banner */}
        <View style={styles.offersBanner}>
          <View style={styles.offersContent}>
            <View style={styles.offersIcon}>
              <Text style={styles.rupeeIcon}>₹</Text>
            </View>
            <View style={styles.offersText}>
              <Text style={styles.offersTitle}>New offers added</Text>
              <Text style={styles.offersSubtitle}>for 5th Aug</Text>
            </View>
            <Icon name="arrow-forward" size={16} color="#FF6600" />
          </View>
        </View>

        {/* My Progress Section */}
        <View style={styles.progressCard}>
          <Text style={styles.progressTitle}>My Progress</Text>
          <View style={styles.tabsContainer}>
            <TouchableOpacity 
              style={[styles.tab, selectedTab === 'Today' && styles.activeTab]}
              onPress={() => setSelectedTab('Today')}
            >
              <Text style={[styles.tabText, selectedTab === 'Today' && styles.activeTabText]}>Today</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={[styles.tab, selectedTab === 'This Week' && styles.activeTab]}
              onPress={() => setSelectedTab('This Week')}
            >
              <Text style={[styles.tabText, selectedTab === 'This Week' && styles.activeTabText]}>This Week</Text>
            </TouchableOpacity>
          </View>
          
          <View style={styles.statsRow}>
            <View style={styles.statItem}>
              <Text style={styles.statValue}>₹0</Text>
              <Text style={styles.statLabel}>Earnings</Text>
              <Icon name="currency-rupee" size={16} color="#757575" />
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statValue}>0:00 hrs</Text>
              <Text style={styles.statLabel}>Login hours</Text>
              <Icon name="access-time" size={16} color="#757575" />
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statValue}>0</Text>
              <Text style={styles.statLabel}>Orders</Text>
              <Icon name="shopping-bag" size={16} color="#757575" />
            </View>
          </View>
        </View>

        {/* Incentive Carousel */}
        <FlatList
          data={incentiveData}
          renderItem={renderIncentiveCard}
          keyExtractor={(item) => item.id.toString()}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.incentiveCarousel}
        />

        {/* View All Incentives Link */}
        <TouchableOpacity style={styles.viewAllLink}>
          <Text style={styles.viewAllText}>View all incentives</Text>
          <Icon name="arrow-forward" size={16} color="#FF6600" />
        </TouchableOpacity>

        {/* Special Benefits Section */}
        <View style={styles.specialBenefits}>
          <View style={styles.specialBenefitsContent}>
            <View style={styles.specialBenefitsLeft}>
              <View style={styles.specialBenefitsHeader}>
                <Text style={styles.specialBenefitsTitle}>Special Benefits</Text>
                <View style={styles.newTag}>
                  <Text style={styles.newTagText}>NEW</Text>
                </View>
              </View>
              <Text style={styles.specialBenefitsSubtitle}>Loans, Early payouts, and more</Text>
            </View>
            <Icon name="arrow-forward" size={20} color="#FFFFFF" />
          </View>
        </View>

        {/* Referral Bonus Banner */}
        <View style={styles.referralBanner}>
          <View style={styles.referralContent}>
            <View style={styles.referralLeft}>
              <Text style={styles.referralTitle}>Earn Extra Bonus!</Text>
              <Text style={styles.referralSubtitle}>Get your friends to work with you!</Text>
              <TouchableOpacity style={styles.referralButton}>
                <Text style={styles.referralButtonText}>Refer Now</Text>
                <Icon name="arrow-forward" size={16} color="#FFFFFF" />
              </TouchableOpacity>
            </View>
            <View style={styles.referralImage}>
              <Text style={styles.referralImageText}>💰</Text>
            </View>
          </View>
        </View>

        {/* Message Center Section */}
        <View style={styles.messageCenter}>
          <Text style={styles.messageCenterLabel}>MESSAGE CENTRE</Text>
          <View style={styles.messageCard}>
            <View style={styles.messageContent}>
              <Text style={styles.messageTitle}>The Swiggy Way (Greet, Thank and Apologize)</Text>
              <TouchableOpacity style={styles.messageLink}>
                <Text style={styles.messageLinkText}>View</Text>
                <Icon name="arrow-forward" size={16} color="#FF6600" />
              </TouchableOpacity>
            </View>
            <Icon name="campaign" size={24} color="#FFC107" />
          </View>
        </View>

        {/* Swiggy Referral Bonus Carousel */}
        <FlatList
          data={carouselData}
          renderItem={renderCarouselItem}
          keyExtractor={(item) => item.id.toString()}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.carouselContainer}
          pagingEnabled
        />

        {/* Carousel Pagination */}
        <View style={styles.pagination}>
          <View style={[styles.dot, styles.activeDot]} />
          <View style={styles.dot} />
          <View style={styles.dot} />
          <View style={styles.dot} />
          <View style={styles.dot} />
        </View>

        {/* Order Now Card */}
        <View style={styles.orderCard}>
          <Text style={styles.orderCardTitle}>Order Now and get FREE Delivery</Text>
          <TouchableOpacity style={styles.orderCardButton}>
            <Text style={styles.orderCardButtonText}>Go to Swiggy Store</Text>
            <Icon name="arrow-forward" size={16} color="#FF6600" />
          </TouchableOpacity>
        </View>
      </ScrollView>

      Bottom Navigation
      {/* <View style={styles.bottomNavigation}>
        <TouchableOpacity style={styles.navItem}>
          <Icon name="home" size={24} color="#000000" />
          <Text style={styles.navText}>Home</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <Icon name="account-balance-wallet" size={24} color="#757575" />
          <Text style={styles.navText}>Earnings</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <Icon name="list" size={24} color="#757575" />
          <Text style={styles.navText}>My Shifts</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <Icon name="notifications" size={24} color="#757575" />
          <Text style={styles.navText}>Notifications</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <Icon name="more-horiz" size={24} color="#757575" />
          <Text style={styles.navText}>More</Text>
        </TouchableOpacity>
      </View> */}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#424242',
  },
  header: {
    backgroundColor: '#424242',
    paddingTop: 10,
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
  statusBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  timeText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
  statusIcons: {
    flexDirection: 'row',
    gap: 12,
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  onlineToggle: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#757575',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  onlineToggleActive: {
    backgroundColor: '#4CAF50',
  },
  toggleCircle: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#FFFFFF',
    marginRight: 8,
  },
  toggleCircleActive: {
    backgroundColor: '#FFFFFF',
  },
  toggleText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  toggleTextActive: {
    color: '#FFFFFF',
  },
  greetingText: {
    fontSize: 18,
    fontWeight: '700',
    color: '#FFFFFF',
    flex: 1,
    textAlign: 'center',
  },
  content: {
    flex: 1,
    paddingHorizontal: 16,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginVertical: 8,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cardContent: {
    flex: 1,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#212121',
    marginBottom: 12,
  },
  orangeButton: {
    backgroundColor: '#FF6600',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: 8,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
  cardIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#F5F5F5',
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 16,
  },
  offersBanner: {
    backgroundColor: '#556B2F',
    borderRadius: 12,
    padding: 16,
    marginVertical: 8,
  },
  offersContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  offersIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  rupeeIcon: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FFD700',
  },
  offersText: {
    flex: 1,
  },
  offersTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  offersSubtitle: {
    fontSize: 14,
    color: '#FFFFFF',
  },
  progressCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginVertical: 8,
  },
  progressTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#212121',
    marginBottom: 12,
  },
  tabsContainer: {
    flexDirection: 'row',
    marginBottom: 16,
  },
  tab: {
    flex: 1,
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
    backgroundColor: '#F5F5F5',
    marginRight: 8,
  },
  activeTab: {
    backgroundColor: '#212121',
  },
  tabText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#757575',
    textAlign: 'center',
  },
  activeTabText: {
    color: '#FFFFFF',
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  statItem: {
    alignItems: 'center',
    flex: 1,
  },
  statValue: {
    fontSize: 20,
    fontWeight: '700',
    color: '#212121',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: '#757575',
    marginBottom: 4,
  },
  incentiveCarousel: {
    paddingVertical: 8,
  },
  incentiveCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginRight: 12,
    width: width * 0.8,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  incentiveHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  incentiveType: {
    fontSize: 14,
    fontWeight: '600',
    color: '#4CAF50',
  },
  incentiveTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#212121',
    marginBottom: 12,
  },
  progressContainer: {
    marginTop: 8,
  },
  progressBar: {
    height: 8,
    backgroundColor: '#F5F5F5',
    borderRadius: 4,
    position: 'relative',
    marginBottom: 8,
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#FF6600',
    borderRadius: 4,
    width: '0%',
  },
  deliveryIcon: {
    position: 'absolute',
    left: 0,
    top: -2,
  },
  milestone: {
    position: 'absolute',
    top: -25,
  },
  milestoneLabel: {
    alignItems: 'center',
  },
  milestoneValue: {
    fontSize: 12,
    fontWeight: '600',
    color: '#212121',
  },
  milestoneReward: {
    fontSize: 10,
    color: '#757575',
  },
  currentStatus: {
    fontSize: 14,
    color: '#212121',
    fontWeight: '500',
  },
  viewAllLink: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
  },
  viewAllText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FF6600',
    marginRight: 8,
  },
  specialBenefits: {
    backgroundColor: '#FF6600',
    borderRadius: 12,
    padding: 16,
    marginVertical: 8,
  },
  specialBenefitsContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  specialBenefitsLeft: {
    flex: 1,
  },
  specialBenefitsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  specialBenefitsTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginRight: 8,
  },
  newTag: {
    backgroundColor: '#F44336',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 10,
  },
  newTagText: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  specialBenefitsSubtitle: {
    fontSize: 14,
    color: '#FFFFFF',
  },
  referralBanner: {
    backgroundColor: '#2E7D32',
    borderRadius: 12,
    padding: 16,
    marginVertical: 8,
  },
  referralContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  referralLeft: {
    flex: 1,
  },
  referralTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  referralSubtitle: {
    fontSize: 14,
    color: '#FFFFFF',
    marginBottom: 12,
  },
  referralButton: {
    backgroundColor: '#000000',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: 8,
  },
  referralButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
  referralImage: {
    width: 60,
    height: 60,
    justifyContent: 'center',
    alignItems: 'center',
  },
  referralImageText: {
    fontSize: 32,
  },
  messageCenter: {
    marginVertical: 8,
  },
  messageCenterLabel: {
    fontSize: 12,
    color: '#757575',
    marginBottom: 8,
    textDecorationLine: 'underline',
    textDecorationColor: '#FF6600',
  },
  messageCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  messageContent: {
    flex: 1,
  },
  messageTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#212121',
    marginBottom: 8,
  },
  messageLink: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
  },
  messageLinkText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#FF6600',
    marginRight: 4,
  },
  carouselContainer: {
    paddingVertical: 8,
  },
  carouselItem: {
    width: width * 0.9,
    borderRadius: 12,
    padding: 16,
    marginRight: 12,
  },
  carouselContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  carouselLeft: {
    flex: 1,
  },
  carouselTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  carouselSubtitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  carouselDescription: {
    fontSize: 14,
    color: '#FFFFFF',
    marginBottom: 12,
  },
  carouselButton: {
    backgroundColor: '#000000',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    alignSelf: 'flex-start',
  },
  carouselButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
  carouselImage: {
    width: 80,
    height: 80,
    justifyContent: 'center',
    alignItems: 'center',
  },
  carouselImageText: {
    fontSize: 40,
  },
  pagination: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginVertical: 12,
    gap: 8,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#E0E0E0',
  },
  activeDot: {
    backgroundColor: '#000000',
  },
  orderCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginVertical: 8,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  orderCardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#212121',
    marginBottom: 12,
  },
  orderCardButton: {
    borderWidth: 1,
    borderColor: '#E0E0E0',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: 8,
  },
  orderCardButtonText: {
    color: '#212121',
    fontSize: 14,
    fontWeight: '600',
  },
  bottomNavigation: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderTopWidth: 1,
    borderTopColor: '#E0E0E0',
  },
  navItem: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 4,
  },
  navText: {
    fontSize: 12,
    color: '#757575',
    marginTop: 4,
  },
});

export default HomeScreen; 