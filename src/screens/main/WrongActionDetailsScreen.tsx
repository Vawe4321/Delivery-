import React from 'react';
import { View, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Text } from '../../components/ui';
import { COLORS, SPACING, BORDER_RADIUS, FONT_SIZES, FONTS } from '../../constants';
import Icon from 'react-native-vector-icons/MaterialIcons';

interface WrongActionDetailsScreenProps {
  navigation: any;
}

const WrongActionDetailsScreen: React.FC<WrongActionDetailsScreenProps> = ({ navigation }) => {
  const handleSeeHistory = () => {
    navigation.navigate('WrongActionsHistory');
  };

  return (
    <View style={styles.container}>
      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Main Card */}
        <View style={styles.mainCard}>
          {/* Green Background Section */}
          <View style={styles.greenSection}>
            <View style={styles.profileImageContainer}>
              <View style={styles.profileImage}>
                {/* Delivery Partner with Dark Skin and Curly Hair */}
                <View style={styles.face}>
                  <View style={styles.eyes}>
                    <View style={styles.eye} />
                    <View style={styles.eye} />
                  </View>
                  <View style={styles.smile} />
                </View>
                
                {/* Curly Hair */}
                <View style={styles.curlyHair} />
                
                {/* Orange Helmet with Lightning Bolt */}
                <View style={styles.helmet}>
                  <View style={styles.helmetBody} />
                  <View style={styles.lightningBolt} />
                </View>
              </View>
            </View>
          </View>
          
          {/* White Section */}
          <View style={styles.whiteSection}>
            <Text style={styles.wrongActionsCount}>
              0
            </Text>
            <Text style={styles.subtext}>
              Wrong actions in last 30 days
            </Text>
            
            {/* Decorative elements */}
            <View style={styles.star1} />
            <View style={styles.star2} />
            <View style={styles.dot1} />
            <View style={styles.dot2} />
          </View>
        </View>

        {/* History Link */}
        <TouchableOpacity style={styles.historyLink} onPress={handleSeeHistory}>
          <Text variant="body" color="SWIGGY_ORANGE" weight="medium">
            See wrong actions history
          </Text>
          <Icon name="chevron-right" size={20} color={COLORS.SWIGGY_ORANGE} />
        </TouchableOpacity>

        {/* Ways to Avoid Section */}
        <View style={styles.avoidSection}>
          <Text variant="title" weight="bold" color="TEXT_PRIMARY" align="center" style={styles.sectionTitle}>
            Ways to avoid wrong actions
          </Text>
          
          <View style={styles.checklist}>
            <View style={styles.checklistItem}>
              <View style={styles.checkIcon}>
                <Icon name="check" size={16} color={COLORS.WHITE} />
              </View>
              <Text variant="body" color="TEXT_PRIMARY" style={styles.checklistText}>
                Always wear your t-shirt while making a delivery.
              </Text>
            </View>
            
            <View style={styles.checklistItem}>
              <View style={styles.checkIcon}>
                <Icon name="check" size={16} color={COLORS.WHITE} />
              </View>
              <Text variant="body" color="TEXT_PRIMARY" style={styles.checklistText}>
                Make sure to always deliver the package to the customer.
              </Text>
            </View>
            
            <View style={styles.checklistItem}>
              <View style={styles.checkIcon}>
                <Icon name="check" size={16} color={COLORS.WHITE} />
              </View>
              <Text variant="body" color="TEXT_PRIMARY" style={styles.checklistText}>
                Make sure to not cancel the order after accepting.
              </Text>
            </View>
          </View>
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
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: SPACING.LARGE,
  },
  mainCard: {
    margin: SPACING.LARGE,
    borderRadius: BORDER_RADIUS.LARGE,
    backgroundColor: COLORS.WHITE,
    elevation: 4,
    shadowColor: COLORS.BLACK,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    overflow: 'hidden',
  },
  greenSection: {
    backgroundColor: COLORS.LOGO_GREEN,
    paddingTop: SPACING.LARGE,
    paddingBottom: SPACING.MEDIUM,
    alignItems: 'center',
  },
  profileImageContainer: {
    marginBottom: -30,
  },
  profileImage: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#8B4513', // Dark skin tone
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 4,
    shadowColor: COLORS.BLACK,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    position: 'relative',
  },
  face: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#8B4513', // Dark skin tone
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  eyes: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: 30,
    marginTop: 15,
  },
  eye: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#2C2C2C',
  },
  smile: {
    width: 20,
    height: 10,
    borderBottomWidth: 3,
    borderBottomColor: '#2C2C2C',
    borderRadius: 20,
    marginTop: 8,
  },
  curlyHair: {
    position: 'absolute',
    top: 8,
    left: 12,
    width: 56,
    height: 20,
    borderRadius: 20,
    backgroundColor: '#2C2C2C',
    // Curly hair effect
    borderWidth: 2,
    borderColor: '#2C2C2C',
  },
  helmet: {
    position: 'absolute',
    top: -5,
    left: 8,
    width: 55,
    height: 28,
    borderRadius: 28,
    backgroundColor: COLORS.SWIGGY_ORANGE,
    elevation: 2,
    shadowColor: COLORS.BLACK,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  helmetBody: {
    width: 55,
    height: 28,
    borderRadius: 28,
    backgroundColor: COLORS.SWIGGY_ORANGE,
  },
  lightningBolt: {
    position: 'absolute',
    top: 8,
    left: 15,
    width: 25,
    height: 12,
    backgroundColor: COLORS.WHITE,
    borderRadius: 2,
    transform: [{ rotate: '45deg' }],
  },
  whiteSection: {
    padding: SPACING.LARGE,
    alignItems: 'center',
    position: 'relative',
  },
  wrongActionsCount: {
    fontSize: 64,
    fontWeight: 'bold',
    color: COLORS.BLACK,
    marginBottom: SPACING.SMALL,
  },
  subtext: {
    fontSize: FONT_SIZES.SMALL,
    color: COLORS.LOGO_GREEN,
    textAlign: 'center',
  },
  star1: {
    position: 'absolute',
    top: 20,
    left: 30,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#FFD700', // Yellow star
    opacity: 0.8,
  },
  star2: {
    position: 'absolute',
    top: 40,
    right: 40,
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#FFD700', // Yellow star
    opacity: 0.6,
  },
  dot1: {
    position: 'absolute',
    bottom: 30,
    left: 50,
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#D3D3D3', // Light gray dot
    opacity: 0.7,
  },
  dot2: {
    position: 'absolute',
    bottom: 50,
    right: 60,
    width: 5,
    height: 5,
    borderRadius: 2.5,
    backgroundColor: '#D3D3D3', // Light gray dot
    opacity: 0.5,
  },
  historyLink: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: SPACING.MEDIUM,
    marginHorizontal: SPACING.LARGE,
    marginBottom: SPACING.LARGE,
  },
  avoidSection: {
    paddingHorizontal: SPACING.LARGE,
  },
  sectionTitle: {
    marginBottom: SPACING.LARGE,
  },
  checklist: {
    gap: SPACING.MEDIUM,
  },
  checklistItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  checkIcon: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: COLORS.LOGO_GREEN,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: SPACING.MEDIUM,
    marginTop: 2,
  },
  checklistText: {
    flex: 1,
    lineHeight: 22,
  },
});

export default WrongActionDetailsScreen; 