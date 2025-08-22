import React, { useState } from 'react';
import { View, StyleSheet, StatusBar, ScrollView, TouchableOpacity, SafeAreaView } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Text, Button } from '../../components/ui';

const sizes = [
  { size: 'S', chest: '39', length: '28.5', description: 'Small' },
  { size: 'M', chest: '41', length: '29', description: 'Medium' },
  { size: 'L', chest: '42.5', length: '29.5', description: 'Large' },
  { size: 'XL', chest: '44', length: '29.75', description: 'Extra Large' },
  { size: 'XXL', chest: '45.5', length: '30', description: '2X Large' },
  { size: 'XXXL', chest: '48.5', length: '31', description: '3X Large' }
];

const TshirtSizeScreen: React.FC = () => {
  const navigation = useNavigation();
  const [selectedSize, setSelectedSize] = useState('XL');

  const selectedSizeData = sizes.find(s => s.size === selectedSize);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#6A1B9A" />
      
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity 
          style={styles.backButton} 
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Select T-shirt Size</Text>
        <TouchableOpacity style={styles.helpButton}>
          <Text style={styles.helpText}>🎧 Help</Text>
        </TouchableOpacity>
      </View>

      {/* Progress Bar */}
      <View style={styles.progressContainer}>
        <View style={styles.progressBar}>
          <View style={[styles.progressFill, { width: '85%' }]} />
        </View>
        <Text style={styles.progressText}>85% Complete</Text>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.content}>
          
          {/* Size Selection Section */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Choose Your Size</Text>
            <Text style={styles.sectionSubtitle}>Select the size that fits you best</Text>
            
            <View style={styles.sizeGrid}>
              {sizes.map((sizeData) => (
                <TouchableOpacity
                  key={sizeData.size}
                  style={[
                    styles.sizeCard,
                    selectedSize === sizeData.size && styles.sizeCardSelected
                  ]}
                  onPress={() => setSelectedSize(sizeData.size)}
                >
                  <Text style={[
                    styles.sizeLabel,
                    selectedSize === sizeData.size && styles.sizeLabelSelected
                  ]}>
                    {sizeData.size}
                  </Text>
                  <Text style={[
                    styles.sizeDescription,
                    selectedSize === sizeData.size && styles.sizeDescriptionSelected
                  ]}>
                    {sizeData.description}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Selected Size Details */}
          {selectedSizeData && (
            <View style={styles.selectedSizeSection}>
              <Text style={styles.selectedSizeTitle}>Selected Size: {selectedSizeData.size}</Text>
              <View style={styles.sizeDetails}>
                <View style={styles.detailItem}>
                  <Text style={styles.detailLabel}>Chest</Text>
                  <Text style={styles.detailValue}>{selectedSizeData.chest}"</Text>
                </View>
                <View style={styles.detailItem}>
                  <Text style={styles.detailLabel}>Length</Text>
                  <Text style={styles.detailValue}>{selectedSizeData.length}"</Text>
                </View>
              </View>
            </View>
          )}

          {/* Size Chart */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Size Chart</Text>
            <Text style={styles.sectionSubtitle}>Reference measurements for all sizes</Text>
            
            <View style={styles.chartContainer}>
              <View style={styles.chartHeader}>
                <Text style={styles.chartHeaderCell}>Size</Text>
                <Text style={styles.chartHeaderCell}>Chest (in)</Text>
                <Text style={styles.chartHeaderCell}>Length (in)</Text>
              </View>
              
              {sizes.map((sizeData, index) => (
                <View 
                  key={sizeData.size} 
                  style={[
                    styles.chartRow,
                    index % 2 === 0 && styles.chartRowAlternate,
                    selectedSize === sizeData.size && styles.chartRowSelected
                  ]}
                >
                  <Text style={[
                    styles.chartCell,
                    selectedSize === sizeData.size && styles.chartCellSelected
                  ]}>
                    {sizeData.size}
                  </Text>
                  <Text style={[
                    styles.chartCell,
                    selectedSize === sizeData.size && styles.chartCellSelected
                  ]}>
                    {sizeData.chest}"
                  </Text>
                  <Text style={[
                    styles.chartCell,
                    selectedSize === sizeData.size && styles.chartCellSelected
                  ]}>
                    {sizeData.length}"
                  </Text>
                </View>
              ))}
            </View>
          </View>

          {/* Tips Section */}
          <View style={styles.tipsSection}>
            <Text style={styles.tipsTitle}>💡 Size Tips</Text>
            <Text style={styles.tipsText}>
              • Measure your chest at the widest point{'\n'}
              • For a relaxed fit, choose one size larger{'\n'}
              • Our T-shirts are pre-shrunk cotton
            </Text>
          </View>

        </View>
      </ScrollView>

      {/* Bottom Button */}
      <View style={styles.bottomContainer}>
        <Button 
          title="Continue" 
          onPress={() => navigation.navigate('AddressConfirm' as never)} 
          fullWidth 
          size="large" 
          variant="primary" 
          style={styles.continueButton} 
        />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#6A1B9A',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  backIcon: {
    color: '#FFF',
    fontSize: 20,
    fontWeight: 'bold',
  },
  headerTitle: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
  helpButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
  },
  helpText: {
    color: '#FFF',
    fontSize: 14,
  },
  progressContainer: {
    paddingHorizontal: 20,
    paddingBottom: 16,
  },
  progressBar: {
    height: 6,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 3,
    marginBottom: 8,
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#4CAF50',
    borderRadius: 3,
  },
  progressText: {
    color: '#FFF',
    fontSize: 12,
    textAlign: 'center',
  },
  scrollView: {
    flex: 1,
  },
  content: {
    backgroundColor: '#FFF',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 20,
    minHeight: '100%',
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  sectionSubtitle: {
    fontSize: 14,
    color: '#666',
    marginBottom: 16,
  },
  sizeGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 12,
  },
  sizeCard: {
    width: '30%',
    aspectRatio: 1,
    borderWidth: 2,
    borderColor: '#E0E0E0',
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FAFAFA',
  },
  sizeCardSelected: {
    borderColor: '#4CAF50',
    backgroundColor: '#4CAF50',
    shadowColor: '#4CAF50',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  sizeLabel: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
  },
  sizeLabelSelected: {
    color: '#FFF',
  },
  sizeDescription: {
    fontSize: 10,
    color: '#666',
    textAlign: 'center',
    marginTop: 2,
  },
  sizeDescriptionSelected: {
    color: '#E8F5E8',
  },
  selectedSizeSection: {
    backgroundColor: '#F8F9FA',
    borderRadius: 12,
    padding: 16,
    marginBottom: 24,
    borderLeftWidth: 4,
    borderLeftColor: '#4CAF50',
  },
  selectedSizeTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 12,
  },
  sizeDetails: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  detailItem: {
    alignItems: 'center',
  },
  detailLabel: {
    fontSize: 12,
    color: '#666',
    marginBottom: 4,
  },
  detailValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#4CAF50',
  },
  chartContainer: {
    backgroundColor: '#F8F9FA',
    borderRadius: 12,
    overflow: 'hidden',
  },
  chartHeader: {
    flexDirection: 'row',
    backgroundColor: '#4CAF50',
    paddingVertical: 12,
  },
  chartHeaderCell: {
    flex: 1,
    textAlign: 'center',
    color: '#FFF',
    fontWeight: 'bold',
    fontSize: 14,
  },
  chartRow: {
    flexDirection: 'row',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
  },
  chartRowAlternate: {
    backgroundColor: '#FFF',
  },
  chartRowSelected: {
    backgroundColor: '#E8F5E8',
  },
  chartCell: {
    flex: 1,
    textAlign: 'center',
    fontSize: 14,
    color: '#333',
  },
  chartCellSelected: {
    fontWeight: 'bold',
    color: '#4CAF50',
  },
  tipsSection: {
    backgroundColor: '#FFF3CD',
    borderRadius: 12,
    padding: 16,
    borderLeftWidth: 4,
    borderLeftColor: '#FFC107',
  },
  tipsTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#856404',
    marginBottom: 8,
  },
  tipsText: {
    fontSize: 14,
    color: '#856404',
    lineHeight: 20,
  },
  bottomContainer: {
    backgroundColor: '#FFF',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderTopWidth: 1,
    borderTopColor: '#E0E0E0',
  },
  continueButton: {
    backgroundColor: '#4CAF50',
    borderRadius: 12,
    shadowColor: '#4CAF50',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
});

export default TshirtSizeScreen;
