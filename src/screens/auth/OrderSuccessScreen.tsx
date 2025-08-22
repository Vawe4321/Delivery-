import React from 'react';
import { View, StyleSheet, StatusBar } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Text, Button } from '../../components/ui';

const OrderSuccessScreen: React.FC = () => {
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#6A1B9A" />
      <View style={styles.content}>
        <View style={styles.checkCircle}><Text style={styles.checkIcon}>✓</Text></View>
        <Text style={styles.title}>Address saved successfully</Text>
        <View style={styles.tipBox}>
          <Text style={styles.tipText}>Get Tshirt and Bag 7-10 days after delivering 5th order</Text>
        </View>
      </View>
      <View style={styles.bottom}>
        <Button title="Continue" onPress={() => navigation.reset({ index: 0, routes: [{ name: 'Main' as never }] })} fullWidth size="large" variant="primary" style={styles.primary} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex:1, backgroundColor:'#6A1B9A' },
  content: { flex:1, alignItems:'center', justifyContent:'center', paddingHorizontal: 20 },
  checkCircle: { width: 100, height: 100, borderRadius: 50, backgroundColor: '#4CAF50', alignItems: 'center', justifyContent: 'center', marginBottom: 16 },
  checkIcon: { color:'#FFF', fontSize: 56, fontWeight:'bold' },
  title: { color:'#FFF', fontSize:22, fontWeight:'bold', marginBottom:20 },
  tipBox: { borderWidth: 2, borderColor: '#FFB74D', borderRadius: 12, padding: 12, marginTop: 12 },
  tipText: { color:'#FFB74D', fontWeight:'600' },
  bottom: { backgroundColor:'#6A1B9A', padding:16 },
  primary: { backgroundColor:'#4CAF50', borderRadius: 12 },
});

export default OrderSuccessScreen;
