import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
  Alert,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { COLORS, SPACING, TYPOGRAPHY, BORDER_RADIUS } from '../../constants';

interface HelpSupportScreenProps {
  navigation: any;
}

const HelpSupportScreen: React.FC<HelpSupportScreenProps> = ({ navigation }) => {
  const handleIssueSelect = (issue: string) => {
    Alert.alert(
      'Issue Reported',
      'Thanks for reporting. Our team will look into this and assist you shortly.',
      [
        {
          text: 'OK',
          onPress: () => navigation.goBack(),
        },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <StatusBar backgroundColor={COLORS.WHITE} barStyle="dark-content" />
      
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Icon name="arrow-back" size={24} color={COLORS.BLACK} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Live Help for this order</Text>
        <View style={{ width: 24 }} />
      </View>

      {/* Main Content */}
      <View style={styles.content}>
        <Text style={styles.sectionTitle}>Select Your Issue</Text>
        
        <View style={styles.issuesCard}>
          <TouchableOpacity 
            style={styles.issueItem} 
            onPress={() => handleIssueSelect('unassign')}
          >
            <Text style={styles.issueText}>I want to unassign my order</Text>
            <Icon name="chevron-right" size={20} color={COLORS.SWIGGY_ORANGE} />
          </TouchableOpacity>
          
          <View style={styles.divider} />
          
          <TouchableOpacity 
            style={styles.issueItem} 
            onPress={() => handleIssueSelect('location')}
          >
            <Text style={styles.issueText}>Issue with Restaurant location</Text>
            <Icon name="chevron-right" size={20} color={COLORS.SWIGGY_ORANGE} />
          </TouchableOpacity>
          
          <View style={styles.divider} />
          
          <TouchableOpacity 
            style={styles.issueItem} 
            onPress={() => handleIssueSelect('closed')}
          >
            <Text style={styles.issueText}>Restaurant is closed</Text>
            <Icon name="chevron-right" size={20} color={COLORS.SWIGGY_ORANGE} />
          </TouchableOpacity>
          
          <View style={styles.divider} />
          
          <TouchableOpacity 
            style={styles.issueItem} 
            onPress={() => handleIssueSelect('barcode')}
          >
            <Text style={styles.issueText}>Unable to scan barcode/passcode</Text>
            <Icon name="chevron-right" size={20} color={COLORS.SWIGGY_ORANGE} />
          </TouchableOpacity>
        </View>
      </View>

      {/* Background Illustration */}
      <View style={styles.backgroundIllustration}>
        <View style={styles.buildings}>
          <View style={styles.building1} />
          <View style={styles.building2} />
          <View style={styles.building3} />
        </View>
        <View style={styles.bird} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: SPACING.LARGE,
    paddingVertical: SPACING.MEDIUM,
    backgroundColor: COLORS.WHITE,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.CARD_SHADOW,
  },
  headerTitle: {
    ...TYPOGRAPHY.H3,
    color: COLORS.BLACK,
    fontWeight: 'bold',
  },
  content: {
    flex: 1,
    padding: SPACING.LARGE,
  },
  sectionTitle: {
    ...TYPOGRAPHY.H2,
    color: COLORS.BLACK,
    fontWeight: 'bold',
    marginBottom: SPACING.LARGE,
  },
  issuesCard: {
    backgroundColor: COLORS.WHITE,
    borderRadius: BORDER_RADIUS.LARGE,
    elevation: 2,
    shadowColor: COLORS.BLACK,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  issueItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: SPACING.LARGE,
    paddingVertical: SPACING.MEDIUM,
  },
  issueText: {
    ...TYPOGRAPHY.BODY_MEDIUM,
    color: COLORS.BLACK,
    flex: 1,
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.CARD_SHADOW,
    marginHorizontal: SPACING.LARGE,
  },
  backgroundIllustration: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 200,
    justifyContent: 'flex-end',
    alignItems: 'center',
  },
  buildings: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: SPACING.MEDIUM,
  },
  building1: {
    width: 40,
    height: 80,
    backgroundColor: '#E0E0E0',
    borderRadius: 4,
  },
  building2: {
    width: 60,
    height: 120,
    backgroundColor: '#D0D0D0',
    borderRadius: 4,
  },
  building3: {
    width: 50,
    height: 100,
    backgroundColor: '#E8E8E8',
    borderRadius: 4,
  },
  bird: {
    position: 'absolute',
    top: 50,
    right: 50,
    width: 20,
    height: 10,
    backgroundColor: '#BDBDBD',
    borderRadius: 5,
  },
});

export default HelpSupportScreen; 