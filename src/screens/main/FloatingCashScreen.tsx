import React from 'react';
import { View, StyleSheet, StatusBar, TouchableOpacity, ScrollView } from 'react-native';
import { Text } from '../../components/ui';
import { COLORS, SPACING, BORDER_RADIUS } from '../../constants';
import Icon from 'react-native-vector-icons/MaterialIcons';

interface FloatingCashScreenProps {
  navigation: any;
}

const FloatingCashScreen: React.FC<FloatingCashScreenProps> = ({ navigation }) => {
  const renderDepositOption = ({ 
    icon, 
    title, 
    onPress 
  }: {
    icon: React.ReactNode;
    title: string;
    onPress: () => void;
  }) => (
    <TouchableOpacity style={styles.depositOption} onPress={onPress}>
      <View style={styles.optionContent}>
        <View style={styles.optionIcon}>
          {icon}
        </View>
        <Text variant="body" color="TEXT_PRIMARY" weight="medium" style={styles.optionTitle}>
          {title}
        </Text>
      </View>
      <Icon name="chevron-right" size={24} color={COLORS.TEXT_SECONDARY} />
    </TouchableOpacity>
  );

  const renderTransferOption = ({ 
    icon, 
    title, 
    onPress 
  }: {
    icon: React.ReactNode;
    title: string;
    onPress: () => void;
  }) => (
    <TouchableOpacity style={styles.transferOption} onPress={onPress}>
      <View style={styles.optionContent}>
        <View style={styles.optionIcon}>
          {icon}
        </View>
        <Text variant="body" color="TEXT_PRIMARY" weight="medium" style={styles.optionTitle}>
          {title}
        </Text>
      </View>
      <Icon name="chevron-right" size={24} color={COLORS.TEXT_SECONDARY} />
    </TouchableOpacity>
  );

  const renderICICIIcon = () => (
    <View style={styles.iciciIcon}>
      <View style={styles.iciciLogo}>
        <Text style={styles.iciciText}>ICICI</Text>
      </View>
    </View>
  );

  const renderNovopayIcon = () => (
    <View style={styles.novopayIcon}>
      <View style={styles.novopayLogo}>
        <Text style={styles.novopayText}>N</Text>
      </View>
    </View>
  );

  const renderAirtelIcon = () => (
    <View style={styles.airtelIcon}>
      <View style={styles.airtelLogo}>
        <Text style={styles.airtelText}>A</Text>
      </View>
    </View>
  );

  const renderUPIIcon = () => (
    <View style={styles.upiIcon}>
      <View style={styles.upiLogo}>
        <Text style={styles.upiText}>UPI</Text>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <StatusBar backgroundColor={COLORS.WHITE} barStyle="dark-content" />
      
      {/* Header */}
      <View style={styles.header}>
        <Text variant="heading" weight="bold" color="TEXT_PRIMARY">Floating cash</Text>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Current Balance Card */}
        <View style={styles.balanceCard}>
          <Text variant="display" color="TEXT_PRIMARY" weight="bold" align="center" style={styles.balanceAmount}>
            ₹0
          </Text>
          <Text variant="body" color="TEXT_SECONDARY" align="center" style={styles.balanceLabel}>
            Current balance
          </Text>
          <Text variant="body" color="SWIGGY_ORANGE" align="center" style={styles.limitText}>
            Limit : ₹0
          </Text>
          <TouchableOpacity style={styles.depositButton}>
            <Text variant="body" color="WHITE" weight="bold" align="center">
              Deposit Now
            </Text>
          </TouchableOpacity>
        </View>

        {/* Deposit Cash Section */}
        <View style={styles.section}>
          <Text variant="heading" weight="bold" color="TEXT_PRIMARY" style={styles.sectionTitle}>
            Deposit Cash
          </Text>
          
          {renderDepositOption({
            icon: renderICICIIcon(),
            title: 'ICICI Cash Deposit Machine',
            onPress: () => navigation.navigate('ICICIDepositScreen'),
          })}
          
          {renderDepositOption({
            icon: renderNovopayIcon(),
            title: 'Novopay Deposit Center',
            onPress: () => navigation.navigate('NovopayDepositScreen'),
          })}
          
          {renderDepositOption({
            icon: renderAirtelIcon(),
            title: 'Airtel Payment Bank',
            onPress: () => navigation.navigate('AirtelDepositScreen'),
          })}
        </View>

        {/* Transfer Cash Section */}
        <View style={styles.section}>
          <Text variant="heading" weight="bold" color="TEXT_PRIMARY" style={styles.sectionTitle}>
            Transfer Cash
          </Text>
          
          {renderTransferOption({
            icon: renderUPIIcon(),
            title: 'UPI Transfer to Swiggy Account',
            onPress: () => navigation.navigate('UPITransferScreen'),
          })}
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
  header: {
    paddingHorizontal: SPACING.LARGE,
    paddingTop: SPACING.LARGE,
    paddingBottom: SPACING.MEDIUM,
    backgroundColor: COLORS.WHITE,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.CARD_SHADOW,
  },
  scrollView: {
    flex: 1,
  },
  balanceCard: {
    margin: SPACING.LARGE,
    padding: SPACING.LARGE,
    backgroundColor: COLORS.WHITE,
    borderRadius: BORDER_RADIUS.LARGE,
    shadowColor: COLORS.BLACK,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  balanceAmount: {
    fontSize: 48,
    marginBottom: SPACING.SMALL,
  },
  balanceLabel: {
    marginBottom: SPACING.SMALL,
  },
  limitText: {
    marginBottom: SPACING.LARGE,
  },
  depositButton: {
    backgroundColor: COLORS.SWIGGY_ORANGE,
    paddingVertical: SPACING.MEDIUM,
    borderRadius: BORDER_RADIUS.MEDIUM,
  },
  section: {
    marginHorizontal: SPACING.LARGE,
    marginBottom: SPACING.LARGE,
  },
  sectionTitle: {
    marginBottom: SPACING.MEDIUM,
  },
  depositOption: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: COLORS.WHITE,
    padding: SPACING.MEDIUM,
    borderRadius: BORDER_RADIUS.MEDIUM,
    marginBottom: SPACING.SMALL,
    shadowColor: COLORS.BLACK,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  transferOption: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: COLORS.WHITE,
    padding: SPACING.MEDIUM,
    borderRadius: BORDER_RADIUS.MEDIUM,
    marginBottom: SPACING.SMALL,
    shadowColor: COLORS.BLACK,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  optionContent: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  optionIcon: {
    marginRight: SPACING.MEDIUM,
  },
  optionTitle: {
    flex: 1,
  },
  // Bank Icons
  iciciIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#FF6600',
    justifyContent: 'center',
    alignItems: 'center',
  },
  iciciLogo: {
    backgroundColor: '#FF6600',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },
  iciciText: {
    color: COLORS.WHITE,
    fontSize: 12,
    fontWeight: 'bold',
  },
  novopayIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#0066CC',
    justifyContent: 'center',
    alignItems: 'center',
  },
  novopayLogo: {
    backgroundColor: '#0066CC',
    width: 24,
    height: 24,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  novopayText: {
    color: COLORS.WHITE,
    fontSize: 14,
    fontWeight: 'bold',
  },
  airtelIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#FF0000',
    justifyContent: 'center',
    alignItems: 'center',
  },
  airtelLogo: {
    backgroundColor: '#FF0000',
    width: 24,
    height: 24,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  airtelText: {
    color: COLORS.WHITE,
    fontSize: 14,
    fontWeight: 'bold',
  },
  upiIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#00A651',
    justifyContent: 'center',
    alignItems: 'center',
  },
  upiLogo: {
    backgroundColor: '#00A651',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  upiText: {
    color: COLORS.WHITE,
    fontSize: 10,
    fontWeight: 'bold',
  },
});

export default FloatingCashScreen;