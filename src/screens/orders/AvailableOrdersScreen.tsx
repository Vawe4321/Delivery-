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
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/MaterialIcons';

const { width, height } = Dimensions.get('window');

interface AvailableOrdersScreenProps {
  navigation: any;
}

const AvailableOrdersScreen: React.FC<AvailableOrdersScreenProps> = ({ navigation }) => {
  const [selectedFilter, setSelectedFilter] = useState('All Orders');

  const showNotification = (message: string) => {
    Alert.alert('Notification', message, [{ text: 'OK' }]);
  };

  const handleFilterSelect = (filter: string) => {
    setSelectedFilter(filter);
    showNotification(`Filter changed to: ${filter}`);
  };

  const handleViewDetails = () => {
    showNotification('Opening order details...');
  };

  const handleAcceptOrder = () => {
    Alert.alert(
      'Accept Order',
      'Are you sure you want to accept this order?',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Accept', 
          onPress: () => showNotification('Order accepted successfully!')
        },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#4fc3f7" />
      
      {/* Header */}
      <LinearGradient
        colors={['#4fc3f7', '#4caf50']}
        style={styles.header}
      >
        <View style={styles.headerTop}>
          <TouchableOpacity
            style={styles.headerIcon}
            onPress={() => navigation.goBack()}
          >
            <Icon name="arrow-back" size={24} color="white" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Available Orders</Text>
          <TouchableOpacity
            style={styles.headerIcon}
            onPress={() => showNotification('Refreshing orders...')}
          >
            <Icon name="refresh" size={24} color="white" />
          </TouchableOpacity>
        </View>
        
        {/* Filter Buttons */}
        <View style={styles.filterContainer}>
          <TouchableOpacity
            style={[
              styles.filterButton,
              selectedFilter === 'All Orders' && styles.selectedFilterButton,
            ]}
            onPress={() => handleFilterSelect('All Orders')}
          >
            <Text style={[
              styles.filterButtonText,
              selectedFilter === 'All Orders' && styles.selectedFilterButtonText,
            ]}>
              All Orders
            </Text>
          </TouchableOpacity>
          
          <TouchableOpacity
            style={[
              styles.filterButton,
              selectedFilter === 'Nearby' && styles.selectedFilterButton,
            ]}
            onPress={() => handleFilterSelect('Nearby')}
          >
            <Text style={[
              styles.filterButtonText,
              selectedFilter === 'Nearby' && styles.selectedFilterButtonText,
            ]}>
              Nearby
            </Text>
          </TouchableOpacity>
          
          <TouchableOpacity
            style={[
              styles.filterButton,
              selectedFilter === 'High Value' && styles.selectedFilterButton,
            ]}
            onPress={() => handleFilterSelect('High Value')}
          >
            <Text style={[
              styles.filterButtonText,
              selectedFilter === 'High Value' && styles.selectedFilterButtonText,
            ]}>
              High Value
            </Text>
          </TouchableOpacity>
        </View>
      </LinearGradient>

      <ScrollView style={styles.mainContent} showsVerticalScrollIndicator={false}>
        {/* Order Card */}
        <View style={styles.orderCard}>
          {/* Order Header */}
          <View style={styles.orderHeader}>
            <View style={styles.orderInfo}>
              <Text style={styles.orderNumber}>Order #ORD001</Text>
              <Text style={styles.customerInfo}>Priya Sharma • 2 min ago</Text>
            </View>
            <View style={styles.highValueBadge}>
              <Text style={styles.highValueText}>HIGH</Text>
            </View>
          </View>

          {/* Pickup Details */}
          <View style={styles.locationSection}>
            <View style={styles.locationHeader}>
              <Icon name="location-on" size={16} color="#e74c3c" />
              <Text style={styles.locationLabel}>PICKUP</Text>
            </View>
            <Text style={styles.locationName}>McDonald's, Brigade Road</Text>
            <Text style={styles.locationDetails}>0.8 km away • Fast Food</Text>
          </View>

          {/* Delivery Details */}
          <View style={styles.locationSection}>
            <View style={styles.locationHeader}>
              <Icon name="home" size={16} color="#2c3e50" />
              <Text style={styles.locationLabel}>DELIVERY</Text>
            </View>
            <Text style={styles.locationName}>Koramangala 5th Block</Text>
            <Text style={styles.locationDetails}>3.2 km • Total: 4 km</Text>
          </View>

          {/* Financial Summary */}
          <View style={styles.financialSummary}>
            <View style={styles.financialItem}>
              <Text style={styles.financialLabel}>ORDER VALUE</Text>
              <Text style={styles.financialValue}>₹450</Text>
            </View>
            <View style={styles.financialItem}>
              <Text style={styles.financialLabel}>PAYMENT</Text>
              <View style={styles.paymentContainer}>
                <Icon name="payment" size={16} color="#f39c12" />
                <Text style={styles.paymentText}>ONLINE</Text>
              </View>
            </View>
            <View style={styles.financialItem}>
              <Text style={styles.financialLabel}>EARNINGS</Text>
              <Text style={styles.earningsValue}>₹95</Text>
            </View>
          </View>

          {/* Special Instructions */}
          <View style={styles.specialInstructions}>
            <View style={styles.instructionsHeader}>
              <Icon name="edit" size={14} color="#9b59b6" />
              <Text style={styles.instructionsLabel}>SPECIAL INSTRUCTIONS</Text>
            </View>
            <Text style={styles.instructionsText}>Call before delivery</Text>
          </View>

          {/* Action Buttons */}
          <View style={styles.actionButtons}>
            <TouchableOpacity
              style={styles.viewDetailsButton}
              onPress={handleViewDetails}
            >
              <Text style={styles.viewDetailsButtonText}>View Details</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.acceptOrderButton}
              onPress={handleAcceptOrder}
            >
              <Text style={styles.acceptOrderButtonText}>Accept Order</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    paddingTop: 50,
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  headerIcon: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: 'white',
  },
  filterContainer: {
    flexDirection: 'row',
    gap: 12,
  },
  filterButton: {
    flex: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 20,
    alignItems: 'center',
  },
  selectedFilterButton: {
    backgroundColor: '#4caf50',
  },
  filterButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: 'white',
  },
  selectedFilterButtonText: {
    color: 'white',
  },
  mainContent: {
    flex: 1,
    padding: 16,
  },
  orderCard: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 8,
  },
  orderHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 20,
  },
  orderInfo: {
    flex: 1,
  },
  orderNumber: {
    fontSize: 18,
    fontWeight: '700',
    color: '#27ae60',
    marginBottom: 4,
  },
  customerInfo: {
    fontSize: 14,
    color: '#6c757d',
  },
  highValueBadge: {
    backgroundColor: '#f39c12',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  highValueText: {
    fontSize: 12,
    fontWeight: '700',
    color: 'white',
  },
  locationSection: {
    marginBottom: 16,
  },
  locationHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 8,
  },
  locationLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: '#6c757d',
    textTransform: 'uppercase',
  },
  locationName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2c3e50',
    marginBottom: 4,
  },
  locationDetails: {
    fontSize: 14,
    color: '#6c757d',
  },
  financialSummary: {
    flexDirection: 'row',
    backgroundColor: '#f8f9fa',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    gap: 16,
  },
  financialItem: {
    flex: 1,
    alignItems: 'center',
  },
  financialLabel: {
    fontSize: 10,
    fontWeight: '600',
    color: '#6c757d',
    textTransform: 'uppercase',
    marginBottom: 4,
  },
  financialValue: {
    fontSize: 18,
    fontWeight: '700',
    color: '#2c3e50',
  },
  paymentContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  paymentText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#f39c12',
  },
  earningsValue: {
    fontSize: 18,
    fontWeight: '700',
    color: '#27ae60',
  },
  specialInstructions: {
    backgroundColor: '#f3e5f5',
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
  },
  instructionsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 8,
  },
  instructionsLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: '#9b59b6',
    textTransform: 'uppercase',
  },
  instructionsText: {
    fontSize: 14,
    color: '#6c757d',
    fontStyle: 'italic',
  },
  actionButtons: {
    flexDirection: 'row',
    gap: 12,
  },
  viewDetailsButton: {
    flex: 1,
    backgroundColor: 'white',
    borderWidth: 2,
    borderColor: '#27ae60',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
  },
  viewDetailsButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#27ae60',
  },
  acceptOrderButton: {
    flex: 1,
    backgroundColor: '#27ae60',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
  },
  acceptOrderButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: 'white',
  },
});

export default AvailableOrdersScreen;
