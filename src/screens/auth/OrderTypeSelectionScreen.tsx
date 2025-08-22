import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  StatusBar,
  Dimensions,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Text, Button } from '../../components/ui';
import { theme } from '../../theme';

const { width, height } = Dimensions.get('window');

interface OrderType {
  id: string;
  title: string;
  description: string;
  icon: string;
  banner?: string;
  bonus?: string;
  learnMore: boolean;
}

const orderTypes: OrderType[] = [
  {
    id: '1',
    title: 'Instamart Grocery',
    description: 'Quick orders within 4kms from same Swiggy store',
    icon: '🛒',
    banner: 'Limited Offer: Join for Rs.2 for most stores',
    learnMore: true,
  },
  {
    id: '2',
    title: 'Food, Grocery & Parcels',
    description: 'All orders in your selected and nearby areas',
    icon: '🍽️',
    bonus: '₹6300 Joining bonus',
    learnMore: true,
  },
];

const OrderTypeSelectionScreen: React.FC = () => {
  const navigation = useNavigation();
  const [selectedOrderType, setSelectedOrderType] = useState<string>('');

  const handleOrderTypeSelect = (orderTypeId: string) => {
    setSelectedOrderType(orderTypeId);
  };

  const handleContinue = () => {
    if (!selectedOrderType) return;
    
    // Navigate to store selection
    navigation.navigate('StoreSelection' as never);
  };

  const handleBack = () => {
    navigation.goBack();
  };

  const handleHelp = () => {
    // Navigate to help/support screen
    console.log('Help pressed');
  };

  const handleMenu = () => {
    // Show menu options
    console.log('Menu pressed');
  };

  const handleLearnMore = (orderTypeId: string) => {
    // Handle learn more action
    console.log('Learn more for:', orderTypeId);
  };

  return (
    <View style={styles.container}>
      <StatusBar
        barStyle="dark-content"
        backgroundColor="#FFFFFF"
        translucent
      />
      
      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={handleBack} style={styles.backButton}>
            <Text style={styles.backIcon}>←</Text>
          </TouchableOpacity>
          
          <View style={styles.headerRight}>
            <TouchableOpacity onPress={handleHelp} style={styles.helpButton}>
              <Text style={styles.helpIcon}>🎧</Text>
              <Text style={styles.helpText}>Help</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={handleMenu} style={styles.menuButton}>
              <Text style={styles.menuIcon}>⋮</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Progress Bar */}
        <View style={styles.progressContainer}>
          <View style={styles.progressBar}>
            <View style={styles.progressFill} />
          </View>
        </View>

        {/* Content */}
        <View style={styles.content}>
          {/* Title Section */}
          <View style={styles.titleSection}>
            <Text style={styles.mainTitle}>
              Select the orders you would like to deliver
            </Text>
            <Text style={styles.subtitle}>
              Please select the category where you want to work under
            </Text>
          </View>

          {/* Order Type Cards */}
          <View style={styles.orderTypeContainer}>
            {orderTypes.map((orderType) => (
              <TouchableOpacity
                key={orderType.id}
                style={[
                  styles.orderTypeCard,
                  selectedOrderType === orderType.id && styles.selectedOrderType
                ]}
                onPress={() => handleOrderTypeSelect(orderType.id)}
              >
                {/* Banner for Instamart */}
                {orderType.banner && (
                  <View style={styles.banner}>
                    <Text style={styles.bannerText}>{orderType.banner}</Text>
                  </View>
                )}

                <View style={styles.cardContent}>
                  <View style={styles.cardLeft}>
                    <Text style={styles.cardTitle}>{orderType.title}</Text>
                    <Text style={styles.cardDescription}>{orderType.description}</Text>
                    
                    {/* Bonus for Food/Grocery */}
                    {orderType.bonus && (
                      <Text style={styles.bonusText}>{orderType.bonus}</Text>
                    )}
                  </View>
                  
                  <View style={styles.cardRight}>
                    <View style={styles.iconContainer}>
                      <Text style={styles.cardIcon}>{orderType.icon}</Text>
                    </View>
                    
                    {orderType.learnMore && (
                      <TouchableOpacity 
                        style={styles.learnMoreButton}
                        onPress={() => handleLearnMore(orderType.id)}
                      >
                        <Text style={styles.learnMoreText}>Learn more</Text>
                        <Text style={styles.learnMoreArrow}>▶</Text>
                      </TouchableOpacity>
                    )}
                  </View>
                </View>

                {/* Radio Button */}
                <View style={styles.radioButtonContainer}>
                  <View style={[
                    styles.radioButton,
                    selectedOrderType === orderType.id && styles.radioButtonSelected
                  ]}>
                    {selectedOrderType === orderType.id && (
                      <View style={styles.radioButtonInner} />
                    )}
                  </View>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </ScrollView>

      {/* Bottom Continue Button */}
      <View style={styles.bottomContainer}>
        <Button
          title="Continue"
          onPress={handleContinue}
          variant="primary"
          size="large"
          fullWidth
          disabled={!selectedOrderType}
          style={[
            styles.continueButton,
            !selectedOrderType && styles.continueButtonDisabled
          ]}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 20,
    paddingTop: 60,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
    paddingTop: 10,
  },
  backButton: {
    padding: 10,
    marginLeft: -10,
  },
  backIcon: {
    fontSize: 24,
    color: '#333',
    fontWeight: 'bold',
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  helpButton: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 15,
  },
  helpIcon: {
    fontSize: 16,
    marginRight: 4,
  },
  helpText: {
    fontSize: 16,
    color: '#333',
  },
  menuButton: {
    padding: 5,
  },
  menuIcon: {
    fontSize: 20,
    color: '#333',
  },
  progressContainer: {
    marginBottom: 30,
  },
  progressBar: {
    height: 4,
    backgroundColor: '#E0E0E0',
    borderRadius: 2,
  },
     progressFill: {
     height: 4,
     backgroundColor: '#4CAF50',
     borderRadius: 2,
     width: '30%',
   },
  content: {
    flex: 1,
  },
  titleSection: {
    marginBottom: 30,
  },
  mainTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
    lineHeight: 32,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    lineHeight: 24,
  },
  orderTypeContainer: {
    gap: 20,
  },
  orderTypeCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
    overflow: 'hidden',
  },
     selectedOrderType: {
     borderColor: '#4CAF50',
     backgroundColor: '#F8FFF8',
   },
     banner: {
     backgroundColor: '#4CAF50',
     paddingVertical: 8,
     paddingHorizontal: 16,
   },
  bannerText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
    textAlign: 'center',
  },
  cardContent: {
    flexDirection: 'row',
    padding: 20,
    alignItems: 'flex-start',
  },
  cardLeft: {
    flex: 1,
    marginRight: 16,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  cardDescription: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
    marginBottom: 8,
  },
  bonusText: {
    fontSize: 14,
    color: '#4CAF50',
    fontWeight: '600',
  },
  cardRight: {
    alignItems: 'center',
  },
  iconContainer: {
    width: 50,
    height: 50,
    backgroundColor: '#F5F5F5',
    borderRadius: 25,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  cardIcon: {
    fontSize: 24,
  },
  learnMoreButton: {
    flexDirection: 'row',
    alignItems: 'center',
  },
     learnMoreText: {
     fontSize: 14,
     color: '#4CAF50',
     fontWeight: '500',
   },
     learnMoreArrow: {
     fontSize: 10,
     color: '#4CAF50',
     marginLeft: 4,
   },
  radioButtonContainer: {
    position: 'absolute',
    top: 20,
    right: 20,
  },
  radioButton: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#E0E0E0',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFFFFF',
  },
     radioButtonSelected: {
     borderColor: '#4CAF50',
   },
     radioButtonInner: {
     width: 10,
     height: 10,
     borderRadius: 5,
     backgroundColor: '#4CAF50',
   },
  bottomContainer: {
    paddingHorizontal: 20,
    paddingVertical: 20,
    paddingBottom: 40,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#F0F0F0',
  },
     continueButton: {
     backgroundColor: '#4CAF50',
     borderRadius: 12,
     height: 56,
   },
  continueButtonDisabled: {
    backgroundColor: '#E0E0E0',
  },
});

export default OrderTypeSelectionScreen;
