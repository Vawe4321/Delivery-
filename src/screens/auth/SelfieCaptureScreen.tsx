import React, { useState } from 'react';
import { View, StyleSheet, StatusBar, ScrollView, TouchableOpacity, Image } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Text, Button } from '../../components/ui';
import { launchCamera } from 'react-native-image-picker';

const SelfieCaptureScreen: React.FC = () => {
  const navigation = useNavigation();
  const [photo, setPhoto] = useState<string>('');

  const openCamera = () => {
    launchCamera({ mediaType: 'photo', quality: 0.8 }, (res) => {
      const uri = res.assets?.[0]?.uri;
      if (uri) setPhoto(uri);
    });
  };

  const handleContinue = () => {
    if (!photo) return;
    navigation.navigate('ShippingAddress' as never);
  };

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

        {/* Progress */}
        <View style={styles.progressBar}><View style={styles.progressFill} /></View>

        <Text style={styles.title}>Let's click a selfie</Text>
        <Text style={styles.subtitle}>See how to take a good photo</Text>

        <TouchableOpacity style={styles.selfieCircle} onPress={openCamera}>
          {photo ? (
            <Image source={{ uri: photo }} style={styles.selfieImage} />
          ) : (
            <Text style={styles.selfieIcon}>👤</Text>
          )}
        </TouchableOpacity>

        <Button title="Open Camera" onPress={openCamera} variant="primary" size="large" style={styles.primary} />
      </ScrollView>

      <View style={styles.bottom}>
        <Button title="Continue" onPress={handleContinue} fullWidth size="large" variant="primary" disabled={!photo} style={[styles.primary, !photo && styles.disabled]} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFFFF' },
  scroll: { flex: 1 },
  content: { paddingHorizontal: 20, paddingTop: 60, paddingBottom: 20, alignItems: 'center' },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', alignSelf: 'stretch', marginBottom: 20 },
  backButton: { padding: 8 },
  backIcon: { fontSize: 22, color: '#333' },
  headerTitle: { flex: 1, textAlign: 'center', fontSize: 18, fontWeight: 'bold', color: '#333' },
  headerRight: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  helpIcon: { fontSize: 16 },
  helpText: { fontSize: 16, color: '#333' },
  menuIcon: { fontSize: 18, color: '#333', marginLeft: 8 },
  progressBar: { height: 4, backgroundColor: '#E0E0E0', borderRadius: 2, alignSelf: 'stretch' },
  progressFill: { width: '55%', height: 4, backgroundColor: '#4CAF50', borderRadius: 2 },
  title: { fontSize: 24, fontWeight: 'bold', color: '#333', marginTop: 16 },
  subtitle: { fontSize: 16, color: '#666', marginTop: 8, marginBottom: 24 },
  selfieCircle: { width: 160, height: 160, borderRadius: 80, borderWidth: 2, borderStyle: 'dashed', borderColor: '#CFCFCF', alignItems: 'center', justifyContent: 'center', marginBottom: 24, overflow: 'hidden' },
  selfieIcon: { fontSize: 44, color: '#C7C7C7' },
  selfieImage: { width: '100%', height: '100%' },
  primary: { backgroundColor: '#4CAF50', alignSelf: 'stretch', borderRadius: 12 },
  disabled: { backgroundColor: '#E0E0E0' },
  bottom: { padding: 20, borderTopWidth: 1, borderTopColor: '#F0F0F0', backgroundColor: '#FFF' },
});

export default SelfieCaptureScreen;
