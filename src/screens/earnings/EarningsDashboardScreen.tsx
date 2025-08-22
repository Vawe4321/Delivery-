import React from 'react';
import {
  View,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Text from '../../components/ui/Text';
import { theme } from '../../theme';
import { COLORS, SPACING, BORDER_RADIUS } from '../../constants';

const { width } = Dimensions.get('window');

interface EarningsDashboardScreenProps {
  navigation: any;
}

const EarningsDashboardScreen: React.FC<EarningsDashboardScreenProps> = ({ navigation }) => {
  const renderCurvedArrow = () => (
    <View style={styles.arrowContainer}>
      <View style={styles.curvedArrow}>
        <View style={styles.arrowHead} />
      </View>
    </View>
  );

  const renderActionCard = ({ icon, title, onPress }: {
    icon: React.ReactNode;
    title: string;
    onPress: () => void;
  }) => (
    <TouchableOpacity style={styles.actionCard} onPress={onPress}>
      <View style={styles.cardIcon}>
        {icon}
      </View>
      <Text variant="body" color="TEXT_PRIMARY" align="center" weight="medium" style={styles.cardTitle}>
        {title}
      </Text>
    </TouchableOpacity>
  );

  const renderCoinsIcon = () => (
    <View style={styles.coinsContainer}>
      {/* Realistic 3D Rupee Coin Stack */}
      <View style={styles.coinStack}>
        {/* Back coins with depth and shadows */}
        <View style={[styles.stackCoin, styles.stackCoin1, styles.realistic3D]}>
          <View style={styles.coinRim} />
          <View style={styles.coinFace} />
        </View>
        <View style={[styles.stackCoin, styles.stackCoin2, styles.realistic3D]}>
          <View style={styles.coinRim} />
          <View style={styles.coinFace} />
        </View>
        <View style={[styles.stackCoin, styles.stackCoin3, styles.realistic3D]}>
          <View style={styles.coinRim} />
          <View style={styles.coinFace} />
        </View>
        <View style={[styles.stackCoin, styles.stackCoin4, styles.realistic3D]}>
          <View style={styles.coinRim} />
          <View style={styles.coinFace} />
        </View>
        
        {/* Front coin with ₹ symbol */}
        <View style={[styles.stackCoin, styles.stackCoin5, styles.realistic3D, styles.frontCoin]}>
          <View style={styles.coinRim} />
          <View style={styles.coinFace}>
            <Text variant="caption" color="WHITE" weight="bold" style={styles.rupeeSymbol}>
              ₹
            </Text>
          </View>
          <View style={styles.coinHighlight} />
        </View>
      </View>
    </View>
  );

  const renderNotepadIcon = () => (
    <View style={styles.notepadContainer}>
      <View style={styles.notepadBase}>
        <View style={styles.notepadPage1} />
        <View style={styles.notepadPage2} />
        <View style={styles.notepadPage3} />
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="transparent" translucent />
      
      {/* Main Content */}
      <View style={styles.mainContainer}>
        {/* Gradient Background with Curved Bottom */}
        <LinearGradient
          colors={['#C2FFD8', '#FFFFFF']}
          style={styles.gradientContainer}
          start={{ x: 0, y: 0 }}
          end={{ x: 0, y: 1 }}
        >
          {/* Curved Bottom Edge */}
          <View style={styles.curvedBottom} />
          
          {/* Welcome Section */}
          <View style={styles.welcomeSection}>
            {/* 3D Coins Image */}
            <View style={styles.coinsImageContainer}>
              {renderCoinsIcon()}
            </View>
            
            {/* Text Content */}
            <Text variant="label" color="TEXT_PRIMARY" weight="bold" align="center" style={styles.welcomeText}>
              WELCOME TO
            </Text>
            <Text variant="display" color="LOGO_GREEN" weight="bold" align="center" style={styles.mainHeading}>
              Earnings Centre
            </Text>
            <Text variant="body" color="TEXT_PRIMARY" align="center" style={styles.subtitle}>
              Deliver your first order today to track your earnings here!
            </Text>
          </View>

          {/* Informational Text with Arrow */}
          <View style={styles.infoSection}>
            <Text variant="body" color="TEXT_PRIMARY" align="center" style={styles.infoText}>
              Meanwhile, learn how to earn more with Incentives and Rate card
            </Text>
            {renderCurvedArrow()}
          </View>
        </LinearGradient>

        {/* Action Cards Section */}
        <View style={styles.cardsSection}>
          <View style={styles.cardsContainer}>
            {renderActionCard({
              icon: renderCoinsIcon(),
              title: 'Incentives & Guarantees',
              onPress: () => navigation.navigate('IncentiveGuaranteesScreen'),
            })}
            {renderActionCard({
              icon: renderNotepadIcon(),
              title: 'Rate Card',
              onPress: () => navigation.navigate('RateCardScreen'),
            })}
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.WHITE,
  },
  mainContainer: {
    flex: 1,
  },
  gradientContainer: {
    flex: 1,
    position: 'relative',
  },
  curvedBottom: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 40,
    backgroundColor: COLORS.WHITE,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
  },
  welcomeSection: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: SPACING.LARGE,
    paddingTop: SPACING.EXTRA_LARGE,
  },
  coinsImageContainer: {
    marginBottom: SPACING.LARGE,
    alignItems: 'center',
    justifyContent: 'center',
  },
  welcomeText: {
    marginBottom: SPACING.SMALL,
    letterSpacing: 1,
  },
  mainHeading: {
    marginBottom: SPACING.MEDIUM,
  },
  subtitle: {
    textAlign: 'center',
    lineHeight: 22,
    paddingHorizontal: SPACING.LARGE,
  },
  infoSection: {
    alignItems: 'center',
    paddingBottom: SPACING.MEDIUM,
    paddingHorizontal: SPACING.LARGE,
  },
  infoText: {
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: SPACING.MEDIUM,
  },
  arrowContainer: {
    position: 'relative',
    width: 60,
    height: 40,
  },
  curvedArrow: {
    position: 'absolute',
    right: -20,
    top: 0,
    width: 40,
    height: 40,
    borderRightWidth: 3,
    borderBottomWidth: 3,
    borderColor: '#FF6600',
    borderBottomRightRadius: 20,
  },
  arrowHead: {
    position: 'absolute',
    right: -2,
    bottom: -2,
    width: 0,
    height: 0,
    borderLeftWidth: 6,
    borderRightWidth: 0,
    borderBottomWidth: 3,
    borderTopWidth: 3,
    borderLeftColor: '#FF6600',
    borderBottomColor: 'transparent',
    borderTopColor: 'transparent',
  },
  cardsSection: {
    backgroundColor: COLORS.WHITE,
    paddingHorizontal: SPACING.LARGE,
    paddingBottom: SPACING.EXTRA_LARGE,
    paddingTop: SPACING.MEDIUM,
  },
  cardsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: SPACING.MEDIUM,
  },
  actionCard: {
    flex: 1,
    backgroundColor: COLORS.WHITE,
    borderRadius: BORDER_RADIUS.LARGE,
    padding: SPACING.LARGE,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 140,
    ...theme.shadows.small,
    borderWidth: 1,
    borderColor: '#F0F0F0',
  },
  cardIcon: {
    marginBottom: SPACING.MEDIUM,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardTitle: {
    textAlign: 'center',
    lineHeight: 20,
  },
  // Enhanced Coins Icon Styles
  coinsContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    width: 60,
    height: 100,
  },
  coinStack: {
    position: 'relative',
    width: 48,
    height: 100,
    alignItems: 'center',
  },
  stackCoin: {
    position: 'absolute',
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stackCoin1: {
    top: 0,
    left: 4,
    zIndex: 1,
    backgroundColor: '#DAA520',
  },
  stackCoin2: {
    top: 8,
    left: 4,
    zIndex: 2,
    backgroundColor: '#FFD700',
  },
  stackCoin3: {
    top: 16,
    left: 4,
    zIndex: 3,
    backgroundColor: '#FFD700',
  },
  stackCoin4: {
    top: 24,
    left: 4,
    zIndex: 4,
    backgroundColor: '#FFD700',
  },
  stackCoin5: {
    top: 32,
    left: 4,
    zIndex: 5,
    backgroundColor: '#FFD700',
  },
  rupeeSymbol: {
    fontSize: 18,
    color: COLORS.WHITE,
    fontWeight: 'bold',
    textShadowColor: '#000',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
  // Enhanced Notepad Icon Styles
  notepadContainer: {
    width: 50,
    height: 50,
    alignItems: 'center',
    justifyContent: 'center',
  },
  notepadBase: {
    position: 'relative',
    width: 40,
    height: 50,
  },
  notepadPage1: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: 36,
    height: 46,
    backgroundColor: '#E8EAFF',
    borderRadius: 3,
    borderWidth: 1,
    borderColor: '#465EFB',
  },
  notepadPage2: {
    position: 'absolute',
    top: 2,
    left: 2,
    width: 36,
    height: 46,
    backgroundColor: '#FFE6E6',
    borderRadius: 3,
    borderWidth: 1,
    borderColor: '#FF5252',
  },
  notepadPage3: {
    position: 'absolute',
    top: 4,
    left: 4,
    width: 36,
    height: 46,
    backgroundColor: '#FFF8E1',
    borderRadius: 3,
    borderWidth: 1,
    borderColor: '#F2C94C',
  },
  // New styles for 3D metallic effect
  cylindrical3D: {
    shadowColor: '#8B6914',
    shadowOffset: { width: 2, height: 6 },
    shadowOpacity: 0.6,
    shadowRadius: 8,
    elevation: 12,
    borderWidth: 2,
    borderColor: '#DAA520',
  },
  coinHighlight: {
    position: 'absolute',
    top: 2,
    left: 2,
    width: 12,
    height: 12,
    backgroundColor: '#FFF8DC',
    borderRadius: 6,
    opacity: 0.8,
  },
  largeCoinHighlight: {
    position: 'absolute',
    top: 8,
    left: 8,
    width: 15,
    height: 15,
    backgroundColor: '#FFF8DC',
    borderRadius: 7.5,
    opacity: 0.7,
  },
  // New styles for realistic 3D coin
  realistic3D: {
    shadowColor: '#8B6914',
    shadowOffset: { width: 3, height: 8 },
    shadowOpacity: 0.7,
    shadowRadius: 12,
    elevation: 15,
    borderWidth: 3,
    borderColor: '#DAA520',
  },
  coinRim: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    borderRadius: 18,
    borderWidth: 2,
    borderColor: '#DAA520',
    backgroundColor: '#FFD700',
  },
  coinFace: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    borderRadius: 18,
    backgroundColor: '#DAA520',
    alignItems: 'center',
    justifyContent: 'center',
  },
  frontCoin: {
    zIndex: 10,
    backgroundColor: '#FFD700',
    borderWidth: 3,
    borderColor: '#DAA520',
  },
});

export default EarningsDashboardScreen;
