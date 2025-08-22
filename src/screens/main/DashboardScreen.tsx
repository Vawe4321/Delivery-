import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Text,
  SafeAreaView,
  StatusBar,
  Dimensions,
  FlatList,
  Modal,
  TextInput,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import LinearGradient from 'react-native-linear-gradient';

const { width, height } = Dimensions.get('window');

interface DashboardScreenProps {
  navigation: any;
}

const DashboardScreen: React.FC<DashboardScreenProps> = ({ navigation }) => {
  const [currentCarouselIndex, setCurrentCarouselIndex] = useState(0);
  const [activeTab, setActiveTab] = useState('Today');
  const [isOnline, setIsOnline] = useState(false);
  const [showChat, setShowChat] = useState(false);
  const [chatMessage, setChatMessage] = useState('');
  const [chatMessages, setChatMessages] = useState([
    { id: 1, text: 'Hello! How can I help you today?', isUser: false },
    { id: 2, text: 'I have a question about my earnings', isUser: true },
  ]);

  const carouselData = [
    {
      id: 1,
      title: 'Refer a friend and earn ₹5,500',
      subtitle: 'Get your friends to work with you!',
      backgroundColor: '#FF6B35',
      icon: '👥',
    },
    {
      id: 2,
      title: 'New offers added for 5th Aug',
      subtitle: 'Check out the latest incentives',
      backgroundColor: '#4CAF50',
      icon: '💰',
    },
    {
      id: 3,
      title: 'Get monsoon-ready: jackets, shoes',
      subtitle: 'Stay dry and comfortable',
      backgroundColor: '#2196F3',
      icon: '🌧️',
    },
    {
      id: 4,
      title: 'Complete 20 orders for cashback',
      subtitle: 'Earn extra rewards today',
      backgroundColor: '#9C27B0',
      icon: '🎯',
    },
    {
      id: 5,
      title: 'Payouts now processed faster',
      subtitle: 'Get your money within 24 hours',
      backgroundColor: '#FF9800',
      icon: '⚡',
    },
  ];

  const renderCarouselItem = ({ item, index }: { item: any; index: number }) => (
    <View style={[styles.carouselCard, { backgroundColor: item.backgroundColor }]}>
      <View style={styles.carouselContent}>
        <View style={styles.carouselLeft}>
          <Text style={styles.carouselTitle}>{item.title}</Text>
          <Text style={styles.carouselSubtitle}>{item.subtitle}</Text>
          <TouchableOpacity style={styles.carouselButton}>
            <Text style={styles.carouselButtonText}>Learn More</Text>
            <Icon name="arrow-forward" size={16} color="white" />
          </TouchableOpacity>
        </View>
        <View style={styles.carouselRight}>
          <Text style={styles.carouselIcon}>{item.icon}</Text>
        </View>
      </View>
    </View>
  );

  const sendChatMessage = () => {
    if (chatMessage.trim()) {
      setChatMessages([
        ...chatMessages,
        { id: Date.now(), text: chatMessage, isUser: true },
      ]);
      setChatMessage('');
    }
  };

  return (
    <LinearGradient
      colors={['#667eea', '#764ba2']}
      style={styles.container}
    >
      <StatusBar backgroundColor="#667eea" barStyle="light-content" />
      
      {/* Top Bar */}
      <View style={styles.topBar}>
        <View style={styles.topBarLeft}>
          <TouchableOpacity 
            style={[styles.toggleButton, isOnline && styles.toggleButtonActive]}
            onPress={() => setIsOnline(!isOnline)}
          >
            <View style={[styles.toggleDot, isOnline && styles.toggleDotActive]} />
            <Text style={[styles.toggleText, isOnline && styles.toggleTextActive]}>
              {isOnline ? 'Online' : 'Offline'}
            </Text>
          </TouchableOpacity>
        </View>
        <View style={styles.topBarRight}>
          <TouchableOpacity style={styles.topBarIcon}>
            <Icon name="mood" size={20} color="white" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.topBarIcon}>
            <Icon name="chat" size={20} color="white" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.topBarIcon}>
            <Icon name="settings" size={20} color="white" />
          </TouchableOpacity>
        </View>
      </View>

      {/* Greeting */}
      <View style={styles.greetingSection}>
        <Text style={styles.greetingText}>Good Morning, Naga Sai Akula!</Text>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Section 1: Unlock Benefits Card */}
        <View style={styles.unlockCard}>
          <View style={styles.unlockContent}>
            <View style={styles.unlockLeft}>
              <Text style={styles.unlockTitle}>Unlock benefits by delivering 5th order</Text>
              <TouchableOpacity style={styles.unlockButton}>
                <Text style={styles.unlockButtonText}>Go online and deliver order</Text>
                <Icon name="arrow-forward" size={16} color="white" />
              </TouchableOpacity>
            </View>
            <View style={styles.unlockRight}>
              <Icon name="card-giftcard" size={32} color="#FFD700" />
            </View>
          </View>
        </View>

        {/* Section 2: App Update Card */}
        <View style={styles.updateCard}>
          <View style={styles.updateContent}>
            <Text style={styles.updateTitle}>A new App update is available</Text>
            <TouchableOpacity style={styles.updateButton}>
              <Text style={styles.updateButtonText}>Update now</Text>
              <Icon name="arrow-forward" size={16} color="white" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Section 3: Horizontal Carousel */}
        <View style={styles.carouselSection}>
          <Text style={styles.carouselSectionTitle}>Latest Updates</Text>
          <FlatList
            data={carouselData}
            renderItem={renderCarouselItem}
            keyExtractor={(item) => item.id.toString()}
            horizontal
            showsHorizontalScrollIndicator={false}
            pagingEnabled
            onMomentumScrollEnd={(event) => {
              const index = Math.round(event.nativeEvent.contentOffset.x / (width - 32));
              setCurrentCarouselIndex(index);
            }}
          />
          <View style={styles.carouselDots}>
            {carouselData.map((_, index) => (
              <View
                key={index}
                style={[
                  styles.dot,
                  index === currentCarouselIndex && styles.activeDot
                ]}
              />
            ))}
          </View>
        </View>

        {/* Section 4: My Progress */}
        <View style={styles.progressCard}>
          <Text style={styles.progressTitle}>My Progress</Text>
          
          {/* Tabs */}
          <View style={styles.tabContainer}>
            <TouchableOpacity
              style={[styles.tab, activeTab === 'Today' && styles.activeTab]}
              onPress={() => setActiveTab('Today')}
            >
              <Text style={[styles.tabText, activeTab === 'Today' && styles.activeTabText]}>
                Today
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.tab, activeTab === 'This Week' && styles.activeTab]}
              onPress={() => setActiveTab('This Week')}
            >
              <Text style={[styles.tabText, activeTab === 'This Week' && styles.activeTabText]}>
                This Week
              </Text>
            </TouchableOpacity>
          </View>

          {/* Metrics */}
          <View style={styles.metricsContainer}>
            <View style={styles.metricItem}>
              <Text style={styles.metricValue}>₹0</Text>
              <Text style={styles.metricLabel}>Earnings</Text>
            </View>
            <View style={styles.metricDivider} />
            <View style={styles.metricItem}>
              <Text style={styles.metricValue}>0:00 hrs</Text>
              <Text style={styles.metricLabel}>Login hours</Text>
            </View>
            <View style={styles.metricDivider} />
            <View style={styles.metricItem}>
              <Text style={styles.metricValue}>0</Text>
              <Text style={styles.metricLabel}>Orders</Text>
            </View>
          </View>

          {/* Progress Cards */}
          <View style={styles.progressItem}>
            <View style={styles.progressHeader}>
              <Text style={styles.progressItemTitle}>Orders left to get ₹210</Text>
              <Icon name="arrow-forward" size={16} color="#4CAF50" />
            </View>
            <Text style={styles.progressItemText}>Deliver 18 more orders to get ₹210 Incentive</Text>
            <View style={styles.progressBar}>
              <View style={styles.progressFill} />
              <Icon name="local-shipping" size={16} color="#FF6B35" style={styles.progressIcon} />
              <Icon name="attach-money" size={16} color="#FFD700" style={[styles.progressIcon, { left: '75%' }]} />
            </View>
            <Text style={styles.progressLabel}>Trips Count: 0</Text>
          </View>

          <View style={styles.progressItem}>
            <View style={styles.progressHeader}>
              <Text style={styles.progressItemTitle}>Login time to unlock ₹450</Text>
              <Icon name="arrow-forward" size={16} color="#4CAF50" />
            </View>
            <Text style={styles.progressItemText}>Check conditions here</Text>
            <View style={styles.progressBar}>
              <View style={styles.progressFill} />
              <Icon name="local-shipping" size={16} color="#FF6B35" style={styles.progressIcon} />
              <Icon name="attach-money" size={16} color="#FFD700" style={[styles.progressIcon, { left: '100%' }]} />
            </View>
            <Text style={styles.progressLabel}>Login Time (In mins): 0</Text>
          </View>
        </View>

        {/* Special Benefits Card */}
        <View style={styles.specialBenefitsCard}>
          <View style={styles.specialBenefitsContent}>
            <View style={styles.specialBenefitsLeft}>
              <View style={styles.specialBenefitsHeader}>
                <Text style={styles.specialBenefitsTitle}>Special Benefits</Text>
                <View style={styles.newBadge}>
                  <Text style={styles.newBadgeText}>NEW</Text>
                </View>
              </View>
              <Text style={styles.specialBenefitsSubtitle}>Loans, Early payouts, and more</Text>
            </View>
            <View style={styles.specialBenefitsRight}>
              <Icon name="arrow-forward" size={20} color="white" />
            </View>
          </View>
        </View>

        {/* Earn Extra Bonus Card */}
        <View style={styles.bonusCard}>
          <View style={styles.bonusContent}>
            <View style={styles.bonusLeft}>
              <Text style={styles.bonusTitle}>Earn Extra Bonus!</Text>
              <Text style={styles.bonusSubtitle}>Get your friends to work with you!</Text>
              <TouchableOpacity style={styles.bonusButton}>
                <Text style={styles.bonusButtonText}>Refer Now</Text>
                <Icon name="arrow-forward" size={16} color="white" />
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* Message Centre */}
        <View style={styles.messageCentre}>
          <Text style={styles.messageCentreTitle}>MESSAGE CENTRE</Text>
        </View>

        {/* The Swiggy Way Card */}
        <View style={styles.swiggyWayCard}>
          <View style={styles.swiggyWayContent}>
            <Text style={styles.swiggyWayText}>The Swiggy Way (Greet, Thank and Apologize)</Text>
            <Icon name="campaign" size={24} color="#FFD700" />
          </View>
          <TouchableOpacity style={styles.viewButton}>
            <Text style={styles.viewButtonText}>View</Text>
            <Icon name="arrow-forward" size={16} color="#FF6B35" />
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* Chat Support Floating Button */}
      <TouchableOpacity 
        style={styles.chatButton}
        onPress={() => setShowChat(true)}
      >
        <Icon name="chat" size={24} color="white" />
      </TouchableOpacity>

      {/* Chat Modal */}
      <Modal
        visible={showChat}
        animationType="slide"
        transparent={true}
      >
        <View style={styles.chatModal}>
          <View style={styles.chatContainer}>
            <View style={styles.chatHeader}>
              <Text style={styles.chatHeaderTitle}>Customer Support</Text>
              <TouchableOpacity onPress={() => setShowChat(false)}>
                <Icon name="close" size={24} color="white" />
              </TouchableOpacity>
            </View>
            
            <ScrollView style={styles.chatMessages}>
              {chatMessages.map((message) => (
                <View
                  key={message.id}
                  style={[
                    styles.chatMessage,
                    message.isUser ? styles.userMessage : styles.supportMessage
                  ]}
                >
                  <Text style={[
                    styles.chatMessageText,
                    message.isUser ? styles.userMessageText : styles.supportMessageText
                  ]}>
                    {message.text}
                  </Text>
                </View>
              ))}
            </ScrollView>

            <KeyboardAvoidingView
              behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            >
              <View style={styles.chatInput}>
                <TextInput
                  style={styles.chatTextInput}
                  placeholder="Type your message..."
                  value={chatMessage}
                  onChangeText={setChatMessage}
                  multiline
                />
                <TouchableOpacity style={styles.sendButton} onPress={sendChatMessage}>
                  <Icon name="send" size={20} color="white" />
                </TouchableOpacity>
              </View>
            </KeyboardAvoidingView>
          </View>
        </View>
      </Modal>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    paddingTop: 50,
  },
  topBarLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  toggleButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  toggleButtonActive: {
    backgroundColor: '#4CAF50',
  },
  toggleDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#2C2C2C',
    marginRight: 6,
  },
  toggleDotActive: {
    backgroundColor: 'white',
  },
  toggleText: {
    color: '#2C2C2C',
    fontSize: 12,
    fontWeight: '500',
  },
  toggleTextActive: {
    color: 'white',
  },
  topBarRight: {
    flexDirection: 'row',
    gap: 12,
  },
  topBarIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  greetingSection: {
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  greetingText: {
    color: 'white',
    fontSize: 20,
    fontWeight: '600',
  },
  content: {
    flex: 1,
  },
  unlockCard: {
    backgroundColor: '#1a237e',
    marginHorizontal: 16,
    marginVertical: 8,
    borderRadius: 16,
    padding: 20,
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
  },
  unlockContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  unlockLeft: {
    flex: 1,
  },
  unlockTitle: {
    fontSize: 16,
    color: 'white',
    marginBottom: 12,
    fontWeight: '600',
  },
  unlockButton: {
    backgroundColor: '#FF6B35',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
  },
  unlockButtonText: {
    color: 'white',
    fontSize: 12,
    fontWeight: '500',
    marginRight: 4,
  },
  unlockRight: {
    marginLeft: 16,
  },
  updateCard: {
    backgroundColor: 'white',
    marginHorizontal: 16,
    marginVertical: 8,
    borderRadius: 16,
    padding: 20,
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
  },
  updateContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  updateTitle: {
    fontSize: 16,
    color: '#333',
    fontWeight: '600',
  },
  updateButton: {
    backgroundColor: '#FF6B35',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
    flexDirection: 'row',
    alignItems: 'center',
  },
  updateButtonText: {
    color: 'white',
    fontSize: 12,
    fontWeight: '500',
    marginRight: 4,
  },
  carouselSection: {
    marginVertical: 16,
  },
  carouselSectionTitle: {
    color: 'white',
    fontSize: 18,
    fontWeight: '600',
    marginHorizontal: 16,
    marginBottom: 12,
  },
  carouselCard: {
    width: width - 32,
    marginHorizontal: 16,
    borderRadius: 16,
    padding: 20,
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
  },
  carouselContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  carouselLeft: {
    flex: 1,
  },
  carouselTitle: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  carouselSubtitle: {
    color: 'white',
    fontSize: 12,
    opacity: 0.9,
    marginBottom: 16,
  },
  carouselButton: {
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
  },
  carouselButtonText: {
    color: 'white',
    fontSize: 12,
    fontWeight: '500',
    marginRight: 4,
  },
  carouselRight: {
    alignItems: 'center',
  },
  carouselIcon: {
    fontSize: 48,
  },
  carouselDots: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 16,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: 'rgba(255, 255, 255, 0.5)',
    marginHorizontal: 4,
  },
  activeDot: {
    backgroundColor: 'white',
  },
  progressCard: {
    backgroundColor: 'white',
    marginHorizontal: 16,
    marginVertical: 8,
    borderRadius: 16,
    padding: 20,
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
  },
  progressTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginBottom: 16,
  },
  tabContainer: {
    flexDirection: 'row',
    marginBottom: 16,
    backgroundColor: '#F5F5F5',
    borderRadius: 8,
    padding: 4,
  },
  tab: {
    flex: 1,
    paddingVertical: 8,
    alignItems: 'center',
    borderRadius: 6,
  },
  activeTab: {
    backgroundColor: '#333',
  },
  tabText: {
    fontSize: 14,
    color: '#666',
    fontWeight: '500',
  },
  activeTabText: {
    color: 'white',
  },
  metricsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  metricItem: {
    flex: 1,
    alignItems: 'center',
  },
  metricValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FF6B35',
    marginBottom: 4,
  },
  metricLabel: {
    fontSize: 12,
    color: '#666',
  },
  metricDivider: {
    width: 1,
    backgroundColor: '#E0E0E0',
    marginHorizontal: 8,
  },
  progressItem: {
    marginBottom: 16,
    padding: 16,
    backgroundColor: '#F8F9FA',
    borderRadius: 12,
  },
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  progressItemTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#4CAF50',
  },
  progressItemText: {
    fontSize: 14,
    color: '#333',
    marginBottom: 12,
  },
  progressBar: {
    height: 8,
    backgroundColor: '#E0E0E0',
    borderRadius: 4,
    position: 'relative',
    marginBottom: 8,
  },
  progressFill: {
    height: 8,
    backgroundColor: '#4CAF50',
    borderRadius: 4,
    width: '10%',
  },
  progressIcon: {
    position: 'absolute',
    top: -4,
  },
  progressLabel: {
    fontSize: 12,
    color: '#666',
  },
  specialBenefitsCard: {
    backgroundColor: '#FF6B35',
    marginHorizontal: 16,
    marginVertical: 8,
    borderRadius: 16,
    padding: 20,
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
  },
  specialBenefitsContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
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
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
    marginRight: 8,
  },
  newBadge: {
    backgroundColor: '#FF4444',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  newBadgeText: {
    color: 'white',
    fontSize: 10,
    fontWeight: 'bold',
  },
  specialBenefitsSubtitle: {
    color: 'white',
    fontSize: 12,
    opacity: 0.9,
  },
  specialBenefitsRight: {
    marginLeft: 16,
  },
  bonusCard: {
    backgroundColor: '#4CAF50',
    marginHorizontal: 16,
    marginVertical: 8,
    borderRadius: 16,
    padding: 20,
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
  },
  bonusContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  bonusLeft: {
    flex: 1,
  },
  bonusTitle: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  bonusSubtitle: {
    color: 'white',
    fontSize: 12,
    opacity: 0.9,
    marginBottom: 12,
  },
  bonusButton: {
    backgroundColor: '#333',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
  },
  bonusButtonText: {
    color: 'white',
    fontSize: 12,
    fontWeight: '500',
    marginRight: 4,
  },
  messageCentre: {
    alignItems: 'center',
    marginVertical: 16,
  },
  messageCentreTitle: {
    color: '#FF6B35',
    fontSize: 12,
    fontWeight: '600',
    textDecorationLine: 'underline',
  },
  swiggyWayCard: {
    backgroundColor: 'white',
    marginHorizontal: 16,
    marginVertical: 8,
    borderRadius: 16,
    padding: 20,
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
  },
  swiggyWayContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  swiggyWayText: {
    fontSize: 14,
    color: '#333',
    flex: 1,
  },
  viewButton: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
  },
  viewButtonText: {
    color: '#FF6B35',
    fontSize: 14,
    fontWeight: '500',
  },
  chatButton: {
    position: 'absolute',
    bottom: 100,
    right: 20,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#FF6B35',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
  },
  chatModal: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  chatContainer: {
    backgroundColor: 'white',
    height: height * 0.7,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },
  chatHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#FF6B35',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },
  chatHeaderTitle: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  chatMessages: {
    flex: 1,
    padding: 16,
  },
  chatMessage: {
    marginBottom: 12,
    maxWidth: '80%',
  },
  userMessage: {
    alignSelf: 'flex-end',
    backgroundColor: '#FF6B35',
    padding: 12,
    borderRadius: 16,
    borderBottomRightRadius: 4,
  },
  supportMessage: {
    alignSelf: 'flex-start',
    backgroundColor: '#F0F0F0',
    padding: 12,
    borderRadius: 16,
    borderBottomLeftRadius: 4,
  },
  chatMessageText: {
    fontSize: 14,
  },
  userMessageText: {
    color: 'white',
  },
  supportMessageText: {
    color: '#333',
  },
  chatInput: {
    flexDirection: 'row',
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: '#E0E0E0',
  },
  chatTextInput: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 8,
    marginRight: 8,
    maxHeight: 100,
  },
  sendButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#FF6B35',
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default DashboardScreen;