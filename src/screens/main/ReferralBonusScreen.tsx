import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  StatusBar,
  Alert,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { useNavigation } from '@react-navigation/native';
import { COLORS, FONTS, FONT_SIZES, SPACING, BORDER_RADIUS } from '../../constants';
import Header from '../../components/ui/Header';

const ReferralBonusScreen: React.FC = () => {
  const navigation = useNavigation();
  
  const [friendData, setFriendData] = useState({
    name: '',
    mobile: '',
    city: '',
  });

  const [focusedField, setFocusedField] = useState<string | null>(null);

  const handleReferNow = () => {
    if (!friendData.name || !friendData.mobile || !friendData.city) {
      Alert.alert('Error', 'Please fill all friend details');
      return;
    }
    Alert.alert('Success', 'Referral sent successfully!');
  };

  const FormField = ({ 
    label, 
    value, 
    onChangeText, 
    placeholder,
    fieldKey,
    keyboardType = 'default' 
  }: { 
    label: string; 
    value: string; 
    onChangeText: (text: string) => void;
    placeholder: string;
    fieldKey: string;
    keyboardType?: 'default' | 'phone-pad';
  }) => (
    <View style={styles.formField}>
      <Text style={styles.fieldLabel}>{label}</Text>
      <TextInput
        style={[
          styles.textInput,
          focusedField === fieldKey && styles.focusedInput
        ]}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        keyboardType={keyboardType}
        placeholderTextColor={COLORS.SECONDARY_TEXT}
        onFocus={() => setFocusedField(fieldKey)}
        onBlur={() => setFocusedField(null)}
      />
    </View>
  );

  const ReferralStep = ({ 
    step, 
    title, 
    icon 
  }: { 
    step: number; 
    title: string; 
    icon: string; 
  }) => (
    <View style={styles.stepContainer}>
      <View style={styles.stepNumber}>
        <Text style={styles.stepNumberText}>{step}</Text>
      </View>
      <View style={styles.stepIcon}>
        <Icon name={icon} size={20} color={COLORS.SWIGGY_ORANGE} />
      </View>
      <Text style={styles.stepTitle}>{title}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <StatusBar backgroundColor={COLORS.WHITE} barStyle="dark-content" />
      
      {/* Header */}
      <Header
        title="Refer a Friend"
        onBackPress={() => navigation.goBack()}
      />

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Banner */}
        <View style={styles.banner}>
          <View style={styles.bannerContent}>
            <Text style={styles.bannerTitle}>Refer friends to Grooso</Text>
            <Text style={styles.bannerSubtitle}>
              Earn rewards when your friends join and complete their first delivery
            </Text>
            <TouchableOpacity style={styles.bannerButton} onPress={handleReferNow}>
              <Text style={styles.bannerButtonText}>Refer & Earn now</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.bannerIcon}>
            <Icon name="card-giftcard" size={48} color={COLORS.SWIGGY_ORANGE} />
          </View>
        </View>

        {/* Friend Details Form */}
        <View style={styles.formContainer}>
          <Text style={styles.sectionTitle}>Enter your friend's details</Text>
          
          <FormField
            label="Friend Name"
            value={friendData.name}
            onChangeText={(text) => setFriendData(prev => ({ ...prev, name: text }))}
            placeholder="Enter friend's full name"
            fieldKey="name"
          />
          
          <FormField
            label="Mobile Number"
            value={friendData.mobile}
            onChangeText={(text) => setFriendData(prev => ({ ...prev, mobile: text }))}
            placeholder="Enter friend's mobile number"
            fieldKey="mobile"
            keyboardType="phone-pad"
          />
          
          <FormField
            label="City"
            value={friendData.city}
            onChangeText={(text) => setFriendData(prev => ({ ...prev, city: text }))}
            placeholder="Enter friend's city"
            fieldKey="city"
          />
        </View>

        {/* Referral Earnings Card */}
        <View style={styles.earningsCard}>
          <Text style={styles.earningsTitle}>Referral Earnings</Text>
          <View style={styles.earningsRow}>
            <Text style={styles.earningsLabel}>You earn:</Text>
            <Text style={styles.earningsAmount}>₹500</Text>
          </View>
          <View style={styles.earningsRow}>
            <Text style={styles.earningsLabel}>Your friend earns:</Text>
            <Text style={styles.earningsAmount}>₹300</Text>
          </View>
        </View>

        {/* Referral Steps */}
        <View style={styles.stepsContainer}>
          <Text style={styles.sectionTitle}>How it works</Text>
          
          <ReferralStep
            step={1}
            title="Enter your friend's details"
            icon="person-add"
          />
          
          <ReferralStep
            step={2}
            title="Complete the target"
            icon="flag"
          />
          
          <ReferralStep
            step={3}
            title="Enjoy the bonus"
            icon="celebration"
          />
        </View>

        {/* Refer Button */}
        <TouchableOpacity style={styles.referButton} onPress={handleReferNow}>
          <Text style={styles.referButtonText}>Refer & Earn now</Text>
        </TouchableOpacity>

        {/* Bottom Banner */}
        <View style={styles.bottomBanner}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <Text style={styles.scrollingText}>
              🎉 Limited time offer! Earn up to ₹500 for each successful referral • 
              Your friends get ₹300 bonus on joining • 
              No limit on referrals • 
              Start earning today with Grooso! 🚀
            </Text>
          </ScrollView>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.WHITE,
  },
  content: {
    flex: 1,
  },
  banner: {
    flexDirection: 'row',
    backgroundColor: '#FFF4E6',
    margin: SPACING.MEDIUM,
    padding: SPACING.MEDIUM,
    borderRadius: BORDER_RADIUS.LARGE,
    alignItems: 'center',
  },
  bannerContent: {
    flex: 1,
  },
  bannerTitle: {
    fontSize: FONT_SIZES.LARGE,
    fontFamily: FONTS.BOLD,
    color: COLORS.BLACK,
    marginBottom: SPACING.SMALL,
  },
  bannerSubtitle: {
    fontSize: FONT_SIZES.SMALL,
    fontFamily: FONTS.REGULAR,
    color: COLORS.SECONDARY_TEXT,
    marginBottom: SPACING.MEDIUM,
  },
  bannerButton: {
    backgroundColor: COLORS.SWIGGY_ORANGE,
    paddingHorizontal: SPACING.MEDIUM,
    paddingVertical: SPACING.SMALL,
    borderRadius: BORDER_RADIUS.MEDIUM,
    alignSelf: 'flex-start',
  },
  bannerButtonText: {
    fontSize: FONT_SIZES.SMALL,
    fontFamily: FONTS.BOLD,
    color: COLORS.WHITE,
  },
  bannerIcon: {
    marginLeft: SPACING.MEDIUM,
  },
  formContainer: {
    padding: SPACING.MEDIUM,
  },
  sectionTitle: {
    fontSize: FONT_SIZES.LARGE,
    fontFamily: FONTS.BOLD,
    color: COLORS.BLACK,
    marginBottom: SPACING.MEDIUM,
  },
  formField: {
    marginBottom: SPACING.MEDIUM,
  },
  fieldLabel: {
    fontSize: FONT_SIZES.MEDIUM,
    fontFamily: FONTS.BOLD,
    color: COLORS.BLACK,
    marginBottom: SPACING.SMALL,
  },
  textInput: {
    borderWidth: 1,
    borderColor: COLORS.CARD_SHADOW,
    borderRadius: BORDER_RADIUS.MEDIUM,
    paddingHorizontal: SPACING.MEDIUM,
    paddingVertical: SPACING.MEDIUM,
    fontSize: FONT_SIZES.MEDIUM,
    fontFamily: FONTS.REGULAR,
    color: COLORS.BLACK,
    backgroundColor: COLORS.WHITE,
  },
  focusedInput: {
    borderColor: COLORS.SWIGGY_ORANGE,
    borderWidth: 2,
  },
  earningsCard: {
    backgroundColor: '#E8F5E8',
    margin: SPACING.MEDIUM,
    padding: SPACING.MEDIUM,
    borderRadius: BORDER_RADIUS.LARGE,
  },
  earningsTitle: {
    fontSize: FONT_SIZES.LARGE,
    fontFamily: FONTS.BOLD,
    color: COLORS.BLACK,
    marginBottom: SPACING.MEDIUM,
  },
  earningsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: SPACING.SMALL,
  },
  earningsLabel: {
    fontSize: FONT_SIZES.MEDIUM,
    fontFamily: FONTS.REGULAR,
    color: COLORS.BLACK,
  },
  earningsAmount: {
    fontSize: FONT_SIZES.MEDIUM,
    fontFamily: FONTS.BOLD,
    color: '#2E7D32',
  },
  stepsContainer: {
    padding: SPACING.MEDIUM,
  },
  stepContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.MEDIUM,
  },
  stepNumber: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: COLORS.SWIGGY_ORANGE,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: SPACING.SMALL,
  },
  stepNumberText: {
    fontSize: FONT_SIZES.SMALL,
    fontFamily: FONTS.BOLD,
    color: COLORS.WHITE,
  },
  stepIcon: {
    marginRight: SPACING.SMALL,
  },
  stepTitle: {
    fontSize: FONT_SIZES.MEDIUM,
    fontFamily: FONTS.REGULAR,
    color: COLORS.BLACK,
    flex: 1,
  },
  referButton: {
    backgroundColor: COLORS.SWIGGY_ORANGE,
    marginHorizontal: SPACING.MEDIUM,
    paddingVertical: SPACING.MEDIUM,
    borderRadius: BORDER_RADIUS.MEDIUM,
    alignItems: 'center',
    marginBottom: SPACING.MEDIUM,
  },
  referButtonText: {
    fontSize: FONT_SIZES.LARGE,
    fontFamily: FONTS.BOLD,
    color: COLORS.WHITE,
  },
  bottomBanner: {
    backgroundColor: '#FFF4E6',
    paddingVertical: SPACING.SMALL,
    marginBottom: SPACING.MEDIUM,
  },
  scrollingText: {
    fontSize: FONT_SIZES.SMALL,
    fontFamily: FONTS.MEDIUM,
    color: COLORS.SWIGGY_ORANGE,
    paddingHorizontal: SPACING.MEDIUM,
  },
});

export default ReferralBonusScreen;