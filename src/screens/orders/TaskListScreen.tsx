import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { COLORS, SPACING, TYPOGRAPHY, BORDER_RADIUS } from '../../constants';

interface TaskListScreenProps {
  navigation: any;
}

const TaskListScreen: React.FC<TaskListScreenProps> = ({ navigation }) => {
  const handleGoToHomepage = () => {
    navigation.navigate('Home');
  };

  return (
    <View style={styles.container}>
      <StatusBar backgroundColor={COLORS.WHITE} barStyle="dark-content" />
      
      {/* Map Background */}
      <View style={styles.mapBackground}>
        <View style={styles.mapPlaceholder}>
          <Icon name="map" size={48} color={COLORS.TEXT_GRAY} />
          <Text style={styles.mapText}>Map View</Text>
        </View>
      </View>

      {/* Task List Modal */}
      <View style={styles.taskListModal}>
        {/* Header */}
        <View style={styles.modalHeader}>
          <Text style={styles.modalTitle}>Task List</Text>
          <View style={styles.headerControls}>
            <TouchableOpacity style={styles.closeButton}>
              <Icon name="close" size={24} color={COLORS.BLACK} />
            </TouchableOpacity>
            <TouchableOpacity style={styles.helpButton}>
              <Icon name="help" size={24} color={COLORS.BLACK} />
            </TouchableOpacity>
          </View>
        </View>

        {/* Map View within Modal */}
        <View style={styles.modalMapContainer}>
          <View style={styles.modalMap}>
            <View style={styles.mapContent}>
              <View style={styles.routeLine} />
              <View style={styles.pickupMarker}>
                <Icon name="restaurant" size={16} color={COLORS.WHITE} />
              </View>
              <View style={styles.deliveryMarker}>
                <Icon name="person" size={16} color={COLORS.WHITE} />
              </View>
            </View>
            <View style={styles.mapControls}>
              <TouchableOpacity style={styles.mapControlButton}>
                <Icon name="unfold-more" size={20} color={COLORS.SWIGGY_ORANGE} />
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* Task Details */}
        <View style={styles.taskDetails}>
          <View style={styles.taskItem}>
            <View style={styles.taskIcon}>
              <Icon name="restaurant" size={20} color={COLORS.BLACK} />
            </View>
            <View style={styles.taskInfo}>
              <Text style={styles.taskLabel}>Pickup from</Text>
              <Text style={styles.taskLocation}>Bengaluru Bhavan</Text>
            </View>
            <TouchableOpacity style={styles.taskArrow}>
              <Icon name="chevron-right" size={20} color={COLORS.SWIGGY_ORANGE} />
            </TouchableOpacity>
          </View>

          <View style={styles.taskDivider} />

          <View style={styles.taskItem}>
            <View style={styles.taskIcon}>
              <Icon name="person" size={20} color={COLORS.TEXT_GRAY} />
            </View>
            <View style={styles.taskInfo}>
              <Text style={styles.taskLabel}>Deliver to</Text>
              <Text style={styles.taskLocation}>Raj</Text>
            </View>
            <TouchableOpacity style={styles.taskArrow}>
              <Icon name="chevron-right" size={20} color={COLORS.SWIGGY_ORANGE} />
            </TouchableOpacity>
          </View>
        </View>

        {/* Bottom Action */}
        <View style={styles.bottomAction}>
          <TouchableOpacity style={styles.homepageButton} onPress={handleGoToHomepage}>
            <Icon name="home" size={20} color={COLORS.SWIGGY_ORANGE} />
            <Text style={styles.homepageText}>Go to homepage</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.WHITE,
  },
  mapBackground: {
    flex: 1,
  },
  mapPlaceholder: {
    flex: 1,
    backgroundColor: '#F5F5F5',
    justifyContent: 'center',
    alignItems: 'center',
  },
  mapText: {
    ...TYPOGRAPHY.BODY_MEDIUM,
    color: COLORS.TEXT_GRAY,
    marginTop: SPACING.SMALL,
  },
  taskListModal: {
    position: 'absolute',
    top: 50,
    left: 20,
    right: 20,
    backgroundColor: COLORS.WHITE,
    borderRadius: BORDER_RADIUS.LARGE,
    elevation: 8,
    shadowColor: COLORS.BLACK,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: SPACING.LARGE,
    paddingVertical: SPACING.MEDIUM,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.CARD_SHADOW,
  },
  modalTitle: {
    ...TYPOGRAPHY.H3,
    color: COLORS.BLACK,
    fontWeight: 'bold',
  },
  headerControls: {
    flexDirection: 'row',
    gap: SPACING.MEDIUM,
  },
  closeButton: {
    padding: SPACING.SMALL,
  },
  helpButton: {
    padding: SPACING.SMALL,
  },
  modalMapContainer: {
    padding: SPACING.LARGE,
  },
  modalMap: {
    height: 150,
    backgroundColor: '#F8F9FA',
    borderRadius: BORDER_RADIUS.MEDIUM,
    position: 'relative',
    overflow: 'hidden',
  },
  mapContent: {
    flex: 1,
    position: 'relative',
  },
  routeLine: {
    position: 'absolute',
    top: 50,
    left: 30,
    right: 30,
    height: 2,
    backgroundColor: '#2196F3',
    borderRadius: 1,
  },
  pickupMarker: {
    position: 'absolute',
    top: 40,
    left: 20,
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: COLORS.BLACK,
    justifyContent: 'center',
    alignItems: 'center',
  },
  deliveryMarker: {
    position: 'absolute',
    top: 40,
    right: 20,
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: COLORS.TEXT_GRAY,
    justifyContent: 'center',
    alignItems: 'center',
  },
  mapControls: {
    position: 'absolute',
    top: SPACING.SMALL,
    right: SPACING.SMALL,
  },
  mapControlButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: COLORS.WHITE,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 2,
    shadowColor: COLORS.BLACK,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  taskDetails: {
    paddingHorizontal: SPACING.LARGE,
    paddingBottom: SPACING.LARGE,
  },
  taskItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: SPACING.MEDIUM,
  },
  taskIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#F0F0F0',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: SPACING.MEDIUM,
  },
  taskInfo: {
    flex: 1,
  },
  taskLabel: {
    ...TYPOGRAPHY.BODY_SMALL,
    color: COLORS.TEXT_GRAY,
    marginBottom: 2,
  },
  taskLocation: {
    ...TYPOGRAPHY.BODY_MEDIUM,
    color: COLORS.BLACK,
    fontWeight: '600',
  },
  taskArrow: {
    padding: SPACING.SMALL,
  },
  taskDivider: {
    height: 1,
    backgroundColor: COLORS.CARD_SHADOW,
    marginVertical: SPACING.SMALL,
  },
  bottomAction: {
    paddingHorizontal: SPACING.LARGE,
    paddingBottom: SPACING.LARGE,
  },
  homepageButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: SPACING.MEDIUM,
    gap: SPACING.SMALL,
  },
  homepageText: {
    ...TYPOGRAPHY.BODY_MEDIUM,
    color: COLORS.SWIGGY_ORANGE,
    fontWeight: '600',
  },
});

export default TaskListScreen; 