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

interface Store {
  id: string;
  name: string;
  distance: string;
  isAvailable: boolean;
  unavailableMessage?: string;
}

const cities = ['Vijayawada', 'Amaravati', 'Mangalagiri'];

const stores: Store[] = [
  { id: '1', name: 'Ajit Singh Nagar', distance: '4.20 KM', isAvailable: true },
  { id: '2', name: 'TADEPALLE', distance: '4.37 KM', isAvailable: true },
  { id: '3', name: 'BHAVANIPURAM', distance: '4.95 KM', isAvailable: true },
  { id: '4', name: 'Payakapuram', distance: '1.33 KM', isAvailable: false, unavailableMessage: 'No opening currently, please check back in 2-5 days' },
];

const StoreSelectionScreen: React.FC = () => {
  const navigation = useNavigation();
  const [selectedStore, setSelectedStore] = useState<string>('');
  const [selectedCity, setSelectedCity] = useState<string>('Vijayawada');

  const handleStoreSelect = (storeId: string) => {
    const store = stores.find(s => s.id === storeId);
    if (store && store.isAvailable) {
      setSelectedStore(storeId);
    }
  };

  const handleContinue = () => {
    if (!selectedStore) return;
    
    // Navigate to main app
    navigation.reset({
      index: 0,
      routes: [{ name: 'Main' as never }],
    });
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

  const handleCitySelect = (city: string) => {
    setSelectedCity(city);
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
              Select your Instamart store
            </Text>
            <Text style={styles.subtitle}>
              Your selection will be valid for 30 days. You can change your preferences after that.
            </Text>
          </View>

          {/* City Selector */}
          <View style={styles.citySelectorContainer}>
            <View style={styles.citySelector}>
              <View style={styles.cityList}>
                {cities.map((city, index) => (
                  <TouchableOpacity
                    key={city}
                    style={[
                      styles.cityItem,
                      selectedCity === city && styles.selectedCityItem
                    ]}
                    onPress={() => handleCitySelect(city)}
                  >
                    <Text style={[
                      styles.cityText,
                      selectedCity === city && styles.selectedCityText
                    ]}>
                      {city}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
              
              <View style={styles.storeIconsContainer}>
                <View style={styles.storeIconsRow}>
                  {[1, 2, 3, 4, 5, 6, 7, 8].map((index) => (
                    <View key={index} style={styles.storeIconWrapper}>
                      <View style={[
                        styles.storeIcon,
                        index === 1 && styles.storeIconWithBadge
                      ]}>
                        <Text style={styles.storeIconText}>🛒</Text>
                        {index === 1 && (
                          <View style={styles.badge}>
                            <Text style={styles.badgeText}>16</Text>
                          </View>
                        )}
                      </View>
                    </View>
                  ))}
                </View>
              </View>
            </View>
          </View>

          {/* Stores Section */}
          <View style={styles.storesSection}>
            <Text style={styles.storesTitle}>Instamart stores nearby</Text>
            
            <View style={styles.storesList}>
              {stores.map((store) => (
                <TouchableOpacity
                  key={store.id}
                  style={[
                    styles.storeItem,
                    selectedStore === store.id && styles.selectedStoreItem,
                    !store.isAvailable && styles.unavailableStoreItem
                  ]}
                  onPress={() => handleStoreSelect(store.id)}
                  disabled={!store.isAvailable}
                >
                  <View style={styles.storeContent}>
                    <View style={styles.storeLeft}>
                      <View style={[
                        styles.storeIconContainer,
                        !store.isAvailable && styles.unavailableIconContainer
                      ]}>
                        <Text style={styles.storeIconText}>🛒</Text>
                      </View>
                      
                      <View style={styles.storeInfo}>
                        <Text style={[
                          styles.storeName,
                          !store.isAvailable && styles.unavailableStoreName
                        ]}>
                          {store.name}
                        </Text>
                        <Text style={[
                          styles.storeDistance,
                          !store.isAvailable && styles.unavailableStoreDistance
                        ]}>
                          {store.distance}
                        </Text>
                        
                        {!store.isAvailable && store.unavailableMessage && (
                          <Text style={styles.unavailableMessage}>
                            {store.unavailableMessage}
                          </Text>
                        )}
                      </View>
                    </View>
                    
                    <View style={styles.storeRight}>
                      <Text style={styles.arrowIcon}>▶</Text>
                    </View>
                  </View>
                </TouchableOpacity>
              ))}
            </View>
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
          disabled={!selectedStore}
          style={[
            styles.continueButton,
            !selectedStore && styles.continueButtonDisabled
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
     width: '50%',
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
  citySelectorContainer: {
    marginBottom: 30,
  },
  citySelector: {
    backgroundColor: '#F5F5F5',
    borderRadius: 12,
    padding: 16,
  },
  cityList: {
    flexDirection: 'row',
    marginBottom: 16,
  },
  cityItem: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    marginRight: 12,
    borderRadius: 16,
  },
  selectedCityItem: {
    backgroundColor: '#E3F2FD',
  },
  cityText: {
    fontSize: 14,
    color: '#666',
    fontWeight: '500',
  },
  selectedCityText: {
    color: '#1976D2',
    fontWeight: '600',
  },
  storeIconsContainer: {
    marginTop: 8,
  },
  storeIconsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  storeIconWrapper: {
    position: 'relative',
  },
  storeIcon: {
    width: 24,
    height: 24,
    backgroundColor: '#333',
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
     storeIconWithBadge: {
     backgroundColor: '#4CAF50',
   },
  storeIconText: {
    fontSize: 12,
    color: '#FFF',
  },
     badge: {
     position: 'absolute',
     top: -6,
     right: -6,
     backgroundColor: '#4CAF50',
     borderRadius: 8,
     minWidth: 16,
     height: 16,
     alignItems: 'center',
     justifyContent: 'center',
   },
  badgeText: {
    fontSize: 10,
    color: '#FFF',
    fontWeight: 'bold',
  },
  storesSection: {
    flex: 1,
  },
  storesTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 16,
  },
  storesList: {
    gap: 12,
  },
  storeItem: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    padding: 16,
  },
     selectedStoreItem: {
     borderColor: '#4CAF50',
     backgroundColor: '#F8FFF8',
   },
  unavailableStoreItem: {
    opacity: 0.6,
  },
  storeContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  storeLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  storeIconContainer: {
    width: 40,
    height: 40,
    backgroundColor: '#333',
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  unavailableIconContainer: {
    backgroundColor: '#999',
  },
  storeInfo: {
    flex: 1,
  },
  storeName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
  },
  unavailableStoreName: {
    color: '#999',
  },
  storeDistance: {
    fontSize: 14,
    color: '#666',
  },
  unavailableStoreDistance: {
    color: '#999',
  },
  unavailableMessage: {
    fontSize: 12,
    color: '#FF0000',
    marginTop: 4,
  },
  storeRight: {
    marginLeft: 12,
  },
  arrowIcon: {
    fontSize: 16,
    color: '#666',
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

export default StoreSelectionScreen;
