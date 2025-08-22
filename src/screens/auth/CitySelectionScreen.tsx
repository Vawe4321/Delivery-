import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  StatusBar,
  Dimensions,
  ScrollView,
  TouchableOpacity,
  TextInput,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Text, Button } from '../../components/ui';
import { theme } from '../../theme';

const { width, height } = Dimensions.get('window');

interface City {
  id: string;
  name: string;
}

const cities: City[] = [
  { id: '1', name: 'Vijayawada' },
  { id: '2', name: 'Guntur' },
  { id: '3', name: 'Gudivada' },
  { id: '4', name: 'Eluru' },
  { id: '5', name: 'Machilipatnam' },
  { id: '6', name: 'Rajahmundry' },
  { id: '7', name: 'Kakinada' },
  { id: '8', name: 'Visakhapatnam' },
  { id: '9', name: 'Tirupati' },
  { id: '10', name: 'Nellore' },
];

const CitySelectionScreen: React.FC = () => {
  const navigation = useNavigation();
  const [selectedCity, setSelectedCity] = useState<string>('1'); // Default to Vijayawada
  const [searchQuery, setSearchQuery] = useState<string>('');

  const handleCitySelect = (cityId: string) => {
    setSelectedCity(cityId);
  };

  const handleSelectCity = () => {
    if (!selectedCity) return;
    
    // Navigate to order type selection
    navigation.navigate('OrderTypeSelection' as never);
  };

  const handleBack = () => {
    navigation.goBack();
  };

  const filteredCities = cities.filter(city =>
    city.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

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
          
          <View style={styles.searchContainer}>
            <TextInput
              style={styles.searchInput}
              placeholder="Search City"
              placeholderTextColor="#999"
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
          </View>
        </View>

        {/* City List */}
        <View style={styles.cityList}>
          {filteredCities.map((city, index) => (
            <TouchableOpacity
              key={city.id}
              style={[
                styles.cityItem,
                index < filteredCities.length - 1 && styles.cityItemWithBorder
              ]}
              onPress={() => handleCitySelect(city.id)}
            >
              <View style={styles.cityContent}>
                <Text style={styles.cityName}>{city.name}</Text>
                <View style={[
                  styles.radioButton,
                  selectedCity === city.id && styles.radioButtonSelected
                ]}>
                  {selectedCity === city.id && (
                    <View style={styles.radioButtonInner} />
                  )}
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>

      {/* Bottom Select City Button */}
      <View style={styles.bottomContainer}>
        <Button
          title="Select City"
          onPress={handleSelectCity}
          variant="primary"
          size="large"
          fullWidth
          style={styles.selectCityButton}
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
    alignItems: 'center',
    marginBottom: 30,
    paddingTop: 10,
  },
  backButton: {
    padding: 10,
    marginRight: 15,
  },
  backIcon: {
    fontSize: 24,
    color: '#333',
    fontWeight: 'bold',
  },
  searchContainer: {
    flex: 1,
  },
  searchInput: {
    backgroundColor: '#F5F5F5',
    borderRadius: 25,
    paddingHorizontal: 20,
    paddingVertical: 12,
    fontSize: 16,
    color: '#333',
  },
  cityList: {
    flex: 1,
  },
  cityItem: {
    paddingVertical: 16,
  },
  cityItemWithBorder: {
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  cityContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  cityName: {
    fontSize: 16,
    color: '#333',
    fontWeight: '400',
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
     selectCityButton: {
     backgroundColor: '#4CAF50',
     borderRadius: 12,
     height: 56,
   },
});

export default CitySelectionScreen;
