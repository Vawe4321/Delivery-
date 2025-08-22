import React from 'react';
import { View, StyleSheet, StatusBar, ScrollView, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Text, Button } from '../../components/ui';

const PanVerifiedScreen: React.FC = () => {
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" translucent />
      <ScrollView style={styles.scroll} contentContainerStyle={styles.content}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
            <Text style={styles.backIcon}>←</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Create your profile</Text>
          <View style={styles.headerRight}>
            <Text style={styles.helpIcon}>🎧</Text>
            <Text style={styles.helpText}>Help</Text>
            <Text style={styles.menuIcon}>⋮</Text>
          </View>
        </View>

        {/* Card and check */}
        <View style={styles.cardMockDark} />
        <View style={styles.checkCircle}><Text style={styles.checkIcon}>✓</Text></View>

        <Text style={styles.verifiedTitle}>PAN details verified</Text>
        <Text style={styles.subtitle}>Make sure the details are yours</Text>

        <View style={styles.detailBox}>
          <Text style={styles.name}>MAGANTI RADHA SIVA VAMSI DHARANI</Text>
          <Text style={styles.detail}>PAN number: COXXXXXX8G</Text>
          <View style={styles.changeRow}>
            <Text style={styles.detail}>Added wrong PAN? </Text>
            <TouchableOpacity onPress={() => navigation.navigate('PanDetails' as never)}>
              <Text style={styles.changeLink}>Change</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>

      <View style={styles.bottom}>
        <Button title="Next" onPress={() => navigation.navigate('SelfieCapture' as never)} fullWidth size="large" variant="primary" style={styles.primary} />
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
  headerRight: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  helpIcon: { fontSize: 16 },
  helpText: { fontSize: 16, color: '#333' },
  menuIcon: { fontSize: 18, color: '#333', marginLeft: 8 },
  cardMockDark: { height: 160, borderRadius: 12, backgroundColor: '#2F2F2F', marginBottom: 24 },
  checkCircle: { width: 72, height: 72, borderRadius: 36, backgroundColor: '#4CAF50', alignSelf: 'center', alignItems: 'center', justifyContent: 'center', marginBottom: 16 },
  checkIcon: { color: '#FFF', fontSize: 42, fontWeight: 'bold' },
  verifiedTitle: { fontSize: 22, fontWeight: 'bold', color: '#333', textAlign: 'center', marginBottom: 6 },
  subtitle: { fontSize: 16, color: '#666', textAlign: 'center', marginBottom: 20 },
  detailBox: { backgroundColor: '#F1F8E9', borderRadius: 12, padding: 16 },
  name: { fontSize: 16, fontWeight: 'bold', color: '#333', marginBottom: 6 },
  detail: { fontSize: 14, color: '#333' },
  changeRow: { flexDirection: 'row', marginTop: 6 },
  changeLink: { color: '#4CAF50', fontWeight: '600' },
  bottom: { padding: 20, borderTopWidth: 1, borderTopColor: '#F0F0F0', backgroundColor: '#FFF' },
  primary: { backgroundColor: '#4CAF50', borderRadius: 12 },
});

export default PanVerifiedScreen;
