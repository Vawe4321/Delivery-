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

interface VehicleType {
  id: string;
  name: string;
  type: 'petrol' | 'electric';
  icon: string;
}

const vehicleTypes: VehicleType[] = [
  {
    id: '1',
    name: 'Petrol motorcycle',
    type: 'petrol',
    icon: '🏍️',
  },
  {
    id: '2',
    name: 'Electric Vehicle',
    type: 'electric',
    icon: '🛵',
  },
];

const VehicleTypeSelectionScreen: React.FC = () => {
  const navigation = useNavigation();
  const [selectedVehicle, setSelectedVehicle] = useState<string>('');

  const handleVehicleSelect = (vehicleId: string) => {
    setSelectedVehicle(vehicleId);
  };

  const handleContinue = () => {
    if (!selectedVehicle) return;
    
    // Navigate to city selection
    navigation.navigate('CitySelection' as never);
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
              <Text style={styles.helpIcon}>🏠</Text>
              <Text style={styles.helpText}>Help</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={handleMenu} style={styles.menuButton}>
              <Text style={styles.menuIcon}>⋮</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Content */}
        <View style={styles.content}>
          {/* Title Section */}
          <View style={styles.titleSection}>
            <Text style={styles.mainTitle}>Select vehicle type</Text>
            <Text style={styles.subtitle}>
              Your selection can only be changed after 30 days
            </Text>
          </View>

          {/* Vehicle Options */}
          <View style={styles.vehicleContainer}>
            {vehicleTypes.map((vehicle) => (
              <TouchableOpacity
                key={vehicle.id}
                style={[
                  styles.vehicleOption,
                  selectedVehicle === vehicle.id && styles.selectedVehicle
                ]}
                onPress={() => handleVehicleSelect(vehicle.id)}
              >
                <View style={styles.vehicleContent}>
                  <View style={styles.radioButtonContainer}>
                    <View style={[
                      styles.radioButton,
                      selectedVehicle === vehicle.id && styles.radioButtonSelected
                    ]}>
                      {selectedVehicle === vehicle.id && (
                        <View style={styles.radioButtonInner} />
                      )}
                    </View>
                  </View>
                  
                  <View style={styles.vehicleInfo}>
                    <Text style={styles.vehicleName}>
                      {vehicle.name}
                    </Text>
                  </View>
                  
                  <View style={styles.vehicleIconContainer}>
                    <Text style={styles.vehicleIcon}>
                      {vehicle.icon}
                    </Text>
                  </View>
                </View>
                
                {/* Separator line - only show between items */}
                {vehicle.id !== vehicleTypes[vehicleTypes.length - 1].id && (
                  <View style={styles.separator} />
                )}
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
          disabled={!selectedVehicle}
          style={[
            styles.continueButton,
            !selectedVehicle && styles.continueButtonDisabled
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
    marginBottom: 40,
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
    paddingVertical: 5,
    paddingHorizontal: 8,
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
  content: {
    flex: 1,
  },
  titleSection: {
    marginBottom: 40,
  },
  mainTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 12,
    lineHeight: 40,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    lineHeight: 24,
  },
  vehicleContainer: {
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
  vehicleOption: {
    backgroundColor: '#FFFFFF',
    paddingVertical: 24,
    paddingHorizontal: 20,
  },
  selectedVehicle: {
    backgroundColor: '#FFF8F6',
  },
  vehicleContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  radioButtonContainer: {
    marginRight: 16,
  },
  radioButton: {
    width: 24,
    height: 24,
    borderRadius: 12,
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
     width: 12,
     height: 12,
     borderRadius: 6,
     backgroundColor: '#4CAF50',
   },
  vehicleInfo: {
    flex: 1,
  },
  vehicleName: {
    fontSize: 18,
    fontWeight: '500',
    color: '#333',
    lineHeight: 24,
  },
  vehicleIconContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 16,
  },
  vehicleIcon: {
    fontSize: 28,
  },
  separator: {
    height: 1,
    backgroundColor: '#F0F0F0',
    marginTop: 24,
    marginHorizontal: 20,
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

export default VehicleTypeSelectionScreen;
