import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
  SafeAreaView,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { COLORS, SPACING, TYPOGRAPHY, BORDER_RADIUS } from '../../constants';

interface OrderRequestScreenProps {
  navigation: any;
}

const OrderRequestScreen: React.FC<OrderRequestScreenProps> = ({ navigation }) => {
  const handleAcceptOrder = () => {
    navigation.navigate('OrderAccepted');
  };

  const handleRejectOrder = () => {
    navigation.navigate('Home');
  };

  return (
    <View style={styles.container}>
      <StatusBar backgroundColor={COLORS.WHITE} barStyle="dark-content" />
      
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Icon name="arrow-back" size={24} color={COLORS.BLACK} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>New Order</Text>
        <View style={{ width: 24 }} />
      </View>

      {/* Map Placeholder */}
      <View style={styles.mapContainer}>
        <View style={styles.mapPlaceholder}>
          <Icon name="map" size={48} color={COLORS.TEXT_GRAY} />
          <Text style={styles.mapText}>Map View</Text>
        </View>
        
        {/* Reject Button */}
        <TouchableOpacity style={styles.rejectButton} onPress={handleRejectOrder}>
          <Icon name="close" size={20} color={COLORS.WHITE} />
        </TouchableOpacity>
      </View>

      {/* Order Details Card */}
      <View style={styles.orderCard}>
        <View style={styles.orderHeader}>
          <Text style={styles.estimatedEarning}>ESTIMATED EARNING</Text>
          <Text style={styles.earningAmount}>₹20</Text>
        </View>

        <View style={styles.orderDetails}>
          <View style={styles.pickupSection}>
            <View style={styles.pickupIcon}>
              <Icon name="restaurant" size={20} color={COLORS.TEXT_GRAY} />
            </View>
            <View style={styles.pickupInfo}>
              <Text style={styles.pickupLabel}>Pickup food</Text>
              <Text style={styles.restaurantName}>Bengaluru Bhavan</Text>
            </View>
          </View>

          <View style={styles.orderStats}>
            <View style={styles.statItem}>
              <Text style={styles.statLabel}>Time</Text>
              <Text style={styles.statValue}>8 mins</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={styles.statLabel}>Distance</Text>
              <Text style={styles.statValue}>2.05 kms</Text>
            </View>
          </View>
        </View>

        <TouchableOpacity style={styles.acceptButton} onPress={handleAcceptOrder}>
          <Text style={styles.acceptButtonText}>Accept order</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.WHITE,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: SPACING.LARGE,
    paddingVertical: SPACING.MEDIUM,
    backgroundColor: COLORS.WHITE,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.CARD_SHADOW,
  },
  headerTitle: {
    ...TYPOGRAPHY.H3,
    color: COLORS.BLACK,
    fontWeight: 'bold',
  },
  mapContainer: {
    flex: 1,
    position: 'relative',
  },
  mapPlaceholder: {
    flex: 1,
    backgroundColor: '#F5F5F5',
    justifyContent: 'center',
    alignItems: 'center',
  },
  mapText: {
    ...TYPOGRAPHY.BODY_MEDIUM,
    color: COLORS.TEXT_GRAY,
    marginTop: SPACING.SMALL,
  },
  rejectButton: {
    position: 'absolute',
    top: SPACING.LARGE,
    left: SPACING.LARGE,
    backgroundColor: '#FF6B6B',
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 4,
    shadowColor: COLORS.BLACK,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  orderCard: {
    backgroundColor: COLORS.WHITE,
    borderTopLeftRadius: BORDER_RADIUS.LARGE,
    borderTopRightRadius: BORDER_RADIUS.LARGE,
    padding: SPACING.LARGE,
    elevation: 8,
    shadowColor: COLORS.BLACK,
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  orderHeader: {
    alignItems: 'center',
    marginBottom: SPACING.LARGE,
  },
  estimatedEarning: {
    ...TYPOGRAPHY.BODY_SMALL,
    color: COLORS.TEXT_GRAY,
    marginBottom: SPACING.SMALL,
  },
  earningAmount: {
    ...TYPOGRAPHY.H1,
    color: COLORS.BLACK,
    fontWeight: 'bold',
  },
  orderDetails: {
    marginBottom: SPACING.LARGE,
  },
  pickupSection: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.MEDIUM,
  },
  pickupIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#F0F0F0',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: SPACING.MEDIUM,
  },
  pickupInfo: {
    flex: 1,
  },
  pickupLabel: {
    ...TYPOGRAPHY.BODY_SMALL,
    color: COLORS.TEXT_GRAY,
    marginBottom: 2,
  },
  restaurantName: {
    ...TYPOGRAPHY.BODY_LARGE,
    color: COLORS.BLACK,
    fontWeight: '600',
  },
  orderStats: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statLabel: {
    ...TYPOGRAPHY.BODY_SMALL,
    color: COLORS.TEXT_GRAY,
    marginBottom: 2,
  },
  statValue: {
    ...TYPOGRAPHY.BODY_MEDIUM,
    color: COLORS.BLACK,
    fontWeight: '600',
  },
  statDivider: {
    width: 1,
    height: 30,
    backgroundColor: COLORS.CARD_SHADOW,
    marginHorizontal: SPACING.MEDIUM,
  },
  acceptButton: {
    backgroundColor: COLORS.SWIGGY_ORANGE,
    paddingVertical: SPACING.MEDIUM,
    borderRadius: BORDER_RADIUS.MEDIUM,
    alignItems: 'center',
  },
  acceptButtonText: {
    ...TYPOGRAPHY.BODY_LARGE,
    color: COLORS.WHITE,
    fontWeight: '600',
  },
});

export default OrderRequestScreen; 