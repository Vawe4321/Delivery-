import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  StatusBar,
  ScrollView,
  TouchableOpacity,
  TextInput,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Text, Button } from '../../components/ui';

const PanDetailsScreen: React.FC = () => {
  const navigation = useNavigation();
  const [pan, setPan] = useState<string>('');

  const isValid = pan.trim().length === 10;

  const handleContinue = () => {
    if (!isValid) return;
    navigation.navigate('PanVerified' as never);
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

        {/* Illustration placeholder */}
        <View style={styles.cardMock} />

        <Text style={styles.title}>Enter your PAN details</Text>
        <Text style={styles.subtitle}>Needed to handle your TDS and tax details</Text>

        <Text style={styles.label}>PAN number</Text>
        <TextInput
          style={[styles.input, !isValid && pan.length > 0 ? styles.inputInvalid : undefined]}
          value={pan}
          onChangeText={(t) => setPan(t.toUpperCase())}
          autoCapitalize="characters"
          placeholder=""
          maxLength={10}
        />
        <Text style={styles.hint}>PAN number must be 10 characters</Text>
      </ScrollView>

      <View style={styles.bottom}>
        <Button
          title="Continue"
          onPress={handleContinue}
          fullWidth
          size="large"
          variant="primary"
          disabled={!isValid}
          style={[styles.primary, !isValid && styles.disabled]}
        />
        <TouchableOpacity style={styles.laterBtn} onPress={() => navigation.navigate('PanVerified' as never)}>
          <Text style={styles.laterText}>I will do it later</Text>
        </TouchableOpacity>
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
  progressBar: { height: 4, backgroundColor: '#E0E0E0', borderRadius: 2 },
  progressFill: { width: '40%', height: 4, backgroundColor: '#4CAF50', borderRadius: 2 },
  cardMock: { height: 160, marginTop: 24, marginBottom: 24, borderRadius: 12, backgroundColor: '#E8F0FE' },
  title: { fontSize: 24, fontWeight: 'bold', color: '#333', marginBottom: 6 },
  subtitle: { fontSize: 16, color: '#666', marginBottom: 20 },
  label: { fontSize: 16, color: '#333', fontWeight: '600', marginBottom: 8 },
  input: { borderWidth: 2, borderColor: '#4CAF50', borderRadius: 12, paddingHorizontal: 16, paddingVertical: 14, fontSize: 16, backgroundColor: '#FFF' },
  inputInvalid: { borderColor: '#E57373' },
  hint: { marginTop: 8, color: '#888' },
  bottom: { padding: 20, borderTopWidth: 1, borderTopColor: '#F0F0F0', backgroundColor: '#FFF' },
  primary: { backgroundColor: '#4CAF50', borderRadius: 12 },
  disabled: { backgroundColor: '#E0E0E0' },
  laterBtn: { alignItems: 'center', marginTop: 12 },
  laterText: { color: '#4CAF50', fontWeight: '600' },
});

export default PanDetailsScreen;
