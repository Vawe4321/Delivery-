import React from 'react';
import { View, StyleSheet, StatusBar, ScrollView, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Text, Button } from '../../components/ui';

const AddressConfirmScreen: React.FC = () => {
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" translucent />
      <ScrollView style={styles.scroll} contentContainerStyle={styles.content}>
        <View style={styles.illustration} />

        <Text style={styles.title}>T-shirt & bag will be delivered here</Text>

        <View style={styles.addressBox}>
          <Text style={styles.addressText}>
            Murali Fortune Road, Venkateswara Complex, Sidhartha Nagar, Fortune Murali Park, LEPL Centro Mall, Surya Towers, Labbipet, Vijayawada, 520010, Krishna, Andhra Pradesh
          </Text>
        </View>
      </ScrollView>

      <View style={styles.bottom}>
        <Button title="Yes, deliver here" onPress={() => navigation.navigate('OrderSummary' as never)} fullWidth size="large" variant="primary" style={styles.primary} />
        <Button title="No, change address" onPress={() => navigation.goBack()} fullWidth size="large" variant="secondary" style={styles.secondary} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFFFF' },
  scroll: { flex: 1 },
  content: { paddingHorizontal: 20, paddingTop: 60, paddingBottom: 20 },
  illustration: { height: 180, borderRadius: 16, backgroundColor: '#E0E0E0', marginBottom: 20 },
  title: { fontSize: 18, fontWeight: '700', color: '#333', marginBottom: 12 },
  addressBox: { backgroundColor: '#F5F5F5', borderRadius: 12, padding: 16 },
  addressText: { color: '#333', lineHeight: 20 },
  bottom: { padding: 20, borderTopWidth: 1, borderTopColor: '#F0F0F0', backgroundColor: '#FFF' },
  primary: { backgroundColor: '#4CAF50', borderRadius: 12, marginBottom: 12 },
  secondary: { backgroundColor: '#2F2F2F', borderRadius: 12 },
});

export default AddressConfirmScreen;
