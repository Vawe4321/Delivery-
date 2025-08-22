import React, { useState } from 'react';
import { View, StyleSheet, StatusBar, ScrollView, TextInput, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Text, Button } from '../../components/ui';

const ShippingAddressScreen: React.FC = () => {
  const navigation = useNavigation();
  const [house, setHouse] = useState('');
  const [building, setBuilding] = useState('');
  const [landmark, setLandmark] = useState('');
  const [pin, setPin] = useState('');
  const [city, setCity] = useState('');
  const [state, setState] = useState('');

  const isValid = house && building && pin && city && state;

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" translucent />
      <ScrollView style={styles.scroll} contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
            <Text style={styles.backIcon}>←</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Shipping address for t-shirt/bag delivery</Text>
          <Text style={styles.menuIcon}>⋮</Text>
        </View>

        <View style={styles.field}><TextInput style={styles.input} placeholder="House/flat number" value={house} onChangeText={setHouse} /></View>
        <View style={styles.field}><TextInput style={styles.input} placeholder="Building/locality name" value={building} onChangeText={setBuilding} /></View>
        <View style={styles.field}><TextInput style={styles.input} placeholder="Landmark (optional)" value={landmark} onChangeText={setLandmark} /></View>
        <View style={styles.field}><TextInput style={styles.input} placeholder="Pin Code" value={pin} onChangeText={setPin} keyboardType="numeric" /></View>
        <View style={styles.field}><TextInput style={styles.input} placeholder="City" value={city} onChangeText={setCity} /></View>
        <View style={styles.field}><TextInput style={styles.input} placeholder="State" value={state} onChangeText={setState} /></View>
      </ScrollView>

      <View style={styles.bottom}>
        <Button title="Continue" onPress={() => navigation.navigate('TshirtSize' as never)} fullWidth size="large" variant="primary" disabled={!isValid} style={[styles.primary, !isValid && styles.disabled]} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFFFF' },
  scroll: { flex: 1 },
  content: { paddingHorizontal: 20, paddingTop: 60, paddingBottom: 20 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 },
  backButton: { padding: 8 },
  backIcon: { fontSize: 22, color: '#333' },
  headerTitle: { flex: 1, textAlign: 'center', fontSize: 18, fontWeight: 'bold', color: '#333' },
  menuIcon: { fontSize: 18, color: '#333' },
  field: { marginBottom: 14 },
  input: { backgroundColor: '#F5F5F5', borderRadius: 12, paddingHorizontal: 16, paddingVertical: 16, borderWidth: 1, borderColor: '#E0E0E0' },
  bottom: { padding: 20, borderTopWidth: 1, borderTopColor: '#F0F0F0', backgroundColor: '#FFF' },
  primary: { backgroundColor: '#4CAF50', borderRadius: 12 },
  disabled: { backgroundColor: '#E0E0E0' },
});

export default ShippingAddressScreen;
