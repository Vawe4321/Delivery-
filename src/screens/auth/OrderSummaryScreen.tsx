import React from 'react';
import { View, StyleSheet, StatusBar, ScrollView, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Text, Button } from '../../components/ui';

const OrderSummaryScreen: React.FC = () => {
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#43A047" />
      <View style={styles.headerBar}>
        <TouchableOpacity onPress={() => navigation.goBack()}><Text style={styles.headerBack}>←</Text></TouchableOpacity>
        <Text style={styles.headerTitle}>30,000+ delivery partners joined last week and started earning!</Text>
        <Text style={styles.headerMenu}>⋮</Text>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.card}>
          <View style={styles.pill}><Text style={styles.pillText}>SIGN UP OFFER</Text></View>
          <Text style={styles.cardTitle}>Earn upto ₹13000 in 1st week!</Text>
          <Text style={styles.cardSub}>through Joining bonus & Incentives</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.itemTitle}>GROSSO T-shirt - S</Text>
          <Text style={styles.itemMeta}>Qty : 2   Free</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Delivery Address</Text>
          <Text style={styles.address}>Murali Fortune Road, Venkateswara Complex, Sidhartha Nagar, Fortune Murali Park, LEPL Centro Mall, Surya Towers, Labbipet, Vijayawada, 520010</Text>
        </View>
      </ScrollView>

      <View style={styles.bottom}>
        <Button title="Proceed to Pay" onPress={() => navigation.navigate('OrderSuccess' as never)} fullWidth size="large" variant="primary" style={styles.primary} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#43A047' },
  headerBar: { paddingTop: 48, paddingHorizontal: 16, paddingBottom: 16, flexDirection:'row', alignItems:'center', justifyContent:'space-between' },
  headerBack: { color:'#FFF', fontSize:22 },
  headerTitle: { color:'#FFF', fontSize:18, fontWeight:'bold', flex:1, marginHorizontal:12 },
  headerMenu: { color:'#FFF', fontSize:18 },
  content: { backgroundColor:'#FFF', borderTopLeftRadius:16, borderTopRightRadius:16, padding:16 },
  card: { backgroundColor:'#FFF', borderRadius:12, padding:16, marginBottom:12, borderWidth:1, borderColor:'#EEE' },
  pill: { backgroundColor:'#4CAF50', alignSelf:'flex-start', borderRadius:6, paddingHorizontal:8, paddingVertical:4, marginBottom:8 },
  pillText: { color:'#FFF', fontWeight:'700', fontSize:12 },
  cardTitle: { fontSize:18, fontWeight:'700', marginBottom:4 },
  cardSub: { color:'#666' },
  itemTitle: { fontSize:16, fontWeight:'700', marginBottom:8 },
  itemMeta: { color:'#43A047', fontWeight:'700' },
  sectionTitle: { fontSize:16, fontWeight:'700', marginBottom:8 },
  address: { color:'#333', lineHeight:20 },
  bottom: { backgroundColor:'#FFF', padding:16, borderTopWidth:1, borderTopColor:'#EEE' },
  primary: { backgroundColor:'#4CAF50', borderRadius:12 },
});

export default OrderSummaryScreen;
