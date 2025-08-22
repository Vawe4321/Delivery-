import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { COLORS, SPACING, TYPOGRAPHY, BORDER_RADIUS } from '../../constants';

interface FarFromPickupScreenProps {
  navigation: any;
}

const FarFromPickupScreen: React.FC<FarFromPickupScreenProps> = ({ navigation }) => {
  const handleClose = () => {
    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      <StatusBar backgroundColor={COLORS.WHITE} barStyle="dark-content" />
      
      {/* Map Background */}
      <View style={styles.mapBackground}>
        <View style={styles.mapPlaceholder}>
          <Icon name="map" size={48} color={COLORS.TEXT_GRAY} />
          <Text style={styles.mapText}>Map View</Text>
        </View>
      </View>

      {/* Warning Dialog */}
      <View style={styles.warningDialog}>
        <View style={styles.illustrationContainer}>
          <View style={styles.miniMap}>
            <View style={styles.mapArea}>
              <View style={styles.greenArea} />
              <View style={styles.blueLine} />
              <View style={styles.deliveryVehicle} />
              <View style={styles.locationPin} />
            </View>
          </View>
        </View>

        <Text style={styles.warningTitle}>
          You seem to be far away from the pickup location
        </Text>
        <Text style={styles.warningMessage}>
          Try moving close to update status
        </Text>

        <TouchableOpacity style={styles.closeButton} onPress={handleClose}>
          <Text style={styles.closeButtonText}>Close</Text>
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
  mapBackground: {
    flex: 1,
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
  warningDialog: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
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
  illustrationContainer: {
    alignItems: 'center',
    marginBottom: SPACING.LARGE,
  },
  miniMap: {
    width: 80,
    height: 80,
    backgroundColor: '#F8F9FA',
    borderRadius: BORDER_RADIUS.MEDIUM,
    padding: SPACING.SMALL,
    elevation: 2,
    shadowColor: COLORS.BLACK,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  mapArea: {
    flex: 1,
    position: 'relative',
  },
  greenArea: {
    position: 'absolute',
    top: 10,
    left: 10,
    right: 10,
    bottom: 30,
    backgroundColor: '#E8F5E8',
    borderRadius: 4,
  },
  blueLine: {
    position: 'absolute',
    top: 20,
    left: 15,
    right: 15,
    height: 2,
    backgroundColor: '#2196F3',
    borderRadius: 1,
  },
  deliveryVehicle: {
    position: 'absolute',
    top: 15,
    left: 20,
    width: 8,
    height: 8,
    backgroundColor: '#FF5722',
    borderRadius: 4,
  },
  locationPin: {
    position: 'absolute',
    bottom: 10,
    right: 15,
    width: 6,
    height: 6,
    backgroundColor: '#F44336',
    borderRadius: 3,
  },
  warningTitle: {
    ...TYPOGRAPHY.H3,
    color: COLORS.BLACK,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: SPACING.SMALL,
  },
  warningMessage: {
    ...TYPOGRAPHY.BODY_MEDIUM,
    color: COLORS.TEXT_PRIMARY,
    textAlign: 'center',
    marginBottom: SPACING.LARGE,
  },
  closeButton: {
    backgroundColor: COLORS.SWIGGY_ORANGE,
    paddingVertical: SPACING.MEDIUM,
    borderRadius: BORDER_RADIUS.MEDIUM,
    alignItems: 'center',
  },
  closeButtonText: {
    ...TYPOGRAPHY.BODY_LARGE,
    color: COLORS.WHITE,
    fontWeight: '600',
  },
});

export default FarFromPickupScreen; 