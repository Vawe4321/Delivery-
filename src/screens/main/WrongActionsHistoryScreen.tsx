import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { Text } from '../../components/ui';
import { COLORS, SPACING, BORDER_RADIUS, FONT_SIZES, FONTS } from '../../constants';
import Icon from 'react-native-vector-icons/MaterialIcons';

interface WrongActionsHistoryScreenProps {
  navigation: any;
}

const WrongActionsHistoryScreen: React.FC<WrongActionsHistoryScreenProps> = ({ navigation }) => {
  const handleOkayGreat = () => {
    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      {/* Main Content */}
      <View style={styles.content}>
        {/* Illustration */}
        <View style={styles.illustrationContainer}>
          <View style={styles.platform}>
            {/* Fallen Pill Bottle */}
            <View style={styles.pillBottle}>
              <View style={styles.bottleBody} />
              <View style={styles.bottleCap} />
            </View>
            
            {/* Scattered Tablets */}
            <View style={styles.tablet1} />
            <View style={styles.tablet2} />
          </View>
        </View>

        {/* Text Content */}
        <View style={styles.textContainer}>
          <Text variant="title" weight="bold" color="TEXT_PRIMARY" align="center" style={styles.mainText}>
            No wrong action reported.
          </Text>
          <Text variant="body" color="TEXT_PRIMARY" align="center" style={styles.subText}>
            Keep it up! 👍
          </Text>
        </View>
      </View>

      {/* Bottom Button */}
      <View style={styles.buttonContainer}>
        <TouchableOpacity style={styles.button} onPress={handleOkayGreat}>
          <Text variant="body" color="WHITE" weight="medium">
            Okay, great!
          </Text>
        </TouchableOpacity>
      </View>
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
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: SPACING.LARGE,
  },
  illustrationContainer: {
    alignItems: 'center',
    marginBottom: SPACING.XLARGE,
  },
  platform: {
    width: 200,
    height: 120,
    backgroundColor: '#E8E4F5',
    borderRadius: BORDER_RADIUS.LARGE,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    elevation: 2,
    shadowColor: COLORS.BLACK,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  pillBottle: {
    position: 'relative',
    alignItems: 'center',
  },
  bottleBody: {
    width: 40,
    height: 60,
    backgroundColor: '#D4C7F7',
    borderRadius: 20,
    borderWidth: 2,
    borderColor: '#C4B5F0',
    elevation: 3,
    shadowColor: COLORS.BLACK,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
  },
  bottleCap: {
    position: 'absolute',
    top: -8,
    left: -15,
    width: 30,
    height: 8,
    backgroundColor: '#C4B5F0',
    borderRadius: 4,
    elevation: 2,
    shadowColor: COLORS.BLACK,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  tablet1: {
    position: 'absolute',
    top: 20,
    left: 30,
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: COLORS.SWIGGY_ORANGE,
    elevation: 1,
    shadowColor: COLORS.BLACK,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 1,
  },
  tablet2: {
    position: 'absolute',
    top: 40,
    right: 35,
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: COLORS.SWIGGY_ORANGE,
    elevation: 1,
    shadowColor: COLORS.BLACK,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 1,
  },
  textContainer: {
    alignItems: 'center',
    marginBottom: SPACING.XLARGE,
  },
  mainText: {
    marginBottom: SPACING.SMALL,
  },
  subText: {
    fontSize: FONT_SIZES.MEDIUM,
  },
  buttonContainer: {
    paddingHorizontal: SPACING.LARGE,
    paddingBottom: SPACING.LARGE,
  },
  button: {
    backgroundColor: COLORS.SWIGGY_ORANGE,
    paddingVertical: SPACING.LARGE,
    borderRadius: BORDER_RADIUS.MEDIUM,
    alignItems: 'center',
    elevation: 2,
    shadowColor: COLORS.BLACK,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
});

export default WrongActionsHistoryScreen; 