import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
  Alert,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { COLORS, SPACING, TYPOGRAPHY, BORDER_RADIUS } from '../../constants';

interface OrderAcceptedScreenProps {
  navigation: any;
}

const OrderAcceptedScreen: React.FC<OrderAcceptedScreenProps> = ({ navigation }) => {
  const [isNearPickup, setIsNearPickup] = useState(false);

  const handleReachedPickup = () => {
    if (!isNearPickup) {
      navigation.navigate('FarFromPickup');
    } else {
      navigation.navigate('TaskList');
    }
  };

  const handleCallRestaurant = () => {
    Alert.alert('Call Restaurant', 'Calling restaurant...');
  };

  const handleOpenMaps = () => {
    Alert.alert('Open Maps', 'Opening in maps app...');
  };

  const handleHelp = () => {
    navigation.navigate('DeliveryHelpSupport');
  };

  return (
    <View style={styles.container}>
      <StatusBar backgroundColor={COLORS.WHITE} barStyle="dark-content" />
      
      {/* Header with Arrival Time */}
      <View style={styles.header}>
        <View style={styles.arrivalTimeContainer}>
          <Text style={styles.arrivalTimeText}>Reach by 12:49 PM</Text>
        </View>
        
        <View style={styles.headerControls}>
          <TouchableOpacity style={styles.helpButton} onPress={handleHelp}>
            <Icon name="help" size={24} color={COLORS.BLACK} />
          </TouchableOpacity>
        </View>
      </View>

      {/* Map Placeholder */}
      <View style={styles.mapContainer}>
        <View style={styles.mapPlaceholder}>
          <Icon name="map" size={48} color={COLORS.TEXT_GRAY} />
          <Text style={styles.mapText}>Live Route to Restaurant</Text>
        </View>
        
        {/* Map Controls */}
        <View style={styles.mapControls}>
          <TouchableOpacity style={styles.mapButton} onPress={handleOpenMaps}>
            <Icon name="directions" size={20} color={COLORS.WHITE} />
            <Text style={styles.mapButtonText}>MAPS</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Pickup Details Card */}
      <View style={styles.pickupCard}>
        <View style={styles.pickupHeader}>
          <View style={styles.pickupIcon}>
            <Icon name="restaurant" size={20} color={COLORS.TEXT_GRAY} />
          </View>
          <View style={styles.pickupInfo}>
            <Text style={styles.pickupLabel}>Pickup from</Text>
            <Text style={styles.restaurantName}>Bengaluru Bhavan</Text>
            <Text style={styles.restaurantAddress}>
              Polyclinic Rd, Mogalrajapuram, Acharya Ranga Nagar, Vijayawada, Andhra Pradesh 520010
            </Text>
          </View>
        </View>

        <View style={styles.actionButtons}>
          <TouchableOpacity style={styles.callButton} onPress={handleCallRestaurant}>
            <Icon name="phone" size={20} color={COLORS.SWIGGY_ORANGE} />
            <Text style={styles.callButtonText}>Call Restaurant</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.mapsButton} onPress={handleOpenMaps}>
            <Icon name="directions" size={20} color={COLORS.WHITE} />
            <Text style={styles.mapsButtonText}>MAPS</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity style={styles.reachedButton} onPress={handleReachedPickup}>
          <Text style={styles.reachedButtonText}>Reached pickup location</Text>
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
  arrivalTimeContainer: {
    backgroundColor: COLORS.BLACK,
    paddingHorizontal: SPACING.MEDIUM,
    paddingVertical: SPACING.SMALL,
    borderRadius: BORDER_RADIUS.MEDIUM,
  },
  arrivalTimeText: {
    ...TYPOGRAPHY.BODY_MEDIUM,
    color: COLORS.WHITE,
    fontWeight: '600',
  },
  headerControls: {
    flexDirection: 'row',
    gap: SPACING.MEDIUM,
  },
  helpButton: {
    padding: SPACING.SMALL,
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
  mapControls: {
    position: 'absolute',
    bottom: SPACING.LARGE,
    right: SPACING.LARGE,
  },
  mapButton: {
    backgroundColor: '#2196F3',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SPACING.MEDIUM,
    paddingVertical: SPACING.SMALL,
    borderRadius: BORDER_RADIUS.MEDIUM,
    gap: SPACING.SMALL,
  },
  mapButtonText: {
    ...TYPOGRAPHY.BODY_SMALL,
    color: COLORS.WHITE,
    fontWeight: '600',
  },
  pickupCard: {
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
  pickupHeader: {
    flexDirection: 'row',
    marginBottom: SPACING.LARGE,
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
    marginBottom: SPACING.SMALL,
  },
  restaurantAddress: {
    ...TYPOGRAPHY.BODY_SMALL,
    color: COLORS.TEXT_GRAY,
    lineHeight: 18,
  },
  actionButtons: {
    flexDirection: 'row',
    marginBottom: SPACING.LARGE,
    gap: SPACING.MEDIUM,
  },
  callButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.WHITE,
    borderWidth: 1,
    borderColor: COLORS.SWIGGY_ORANGE,
    paddingVertical: SPACING.MEDIUM,
    borderRadius: BORDER_RADIUS.MEDIUM,
    gap: SPACING.SMALL,
  },
  callButtonText: {
    ...TYPOGRAPHY.BODY_MEDIUM,
    color: COLORS.SWIGGY_ORANGE,
    fontWeight: '600',
  },
  mapsButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#2196F3',
    paddingHorizontal: SPACING.MEDIUM,
    paddingVertical: SPACING.MEDIUM,
    borderRadius: BORDER_RADIUS.MEDIUM,
    gap: SPACING.SMALL,
  },
  mapsButtonText: {
    ...TYPOGRAPHY.BODY_MEDIUM,
    color: COLORS.WHITE,
    fontWeight: '600',
  },
  reachedButton: {
    backgroundColor: COLORS.SWIGGY_ORANGE,
    paddingVertical: SPACING.MEDIUM,
    borderRadius: BORDER_RADIUS.MEDIUM,
    alignItems: 'center',
  },
  reachedButtonText: {
    ...TYPOGRAPHY.BODY_LARGE,
    color: COLORS.WHITE,
    fontWeight: '600',
  },
});

export default OrderAcceptedScreen; 