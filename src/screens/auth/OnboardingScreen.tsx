import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  StatusBar,
  Dimensions,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Text, Button } from '../../components/ui';
import { theme } from '../../theme';

const { width, height } = Dimensions.get('window');

interface OnboardingStep {
  id: number;
  title: string;
  description?: string;
  isActive: boolean;
  isCompleted: boolean;
}

const OnboardingScreen: React.FC = () => {
  const navigation = useNavigation();
  const [currentStep, setCurrentStep] = useState(1);

  const steps: OnboardingStep[] = [
    {
      id: 1,
      title: 'Work Settings',
      isActive: true,
      isCompleted: false,
    },
    {
      id: 2,
      title: 'Profile',
      description: 'Upload Aadhar, PAN & Bank details',
      isActive: false,
      isCompleted: false,
    },
    {
      id: 3,
      title: 'Order Swiggy delivery kit',
      isActive: false,
      isCompleted: false,
    },
  ];

  const handleStartNow = () => {
    // Navigate to profile creation flow
    navigation.navigate('CreateProfile' as never);
  };

  const handleHelp = () => {
    // Navigate to help/support screen
    console.log('Help pressed');
  };

  const handleMenu = () => {
    // Show menu options
    console.log('Menu pressed');
  };

  return (
    <View style={styles.container}>
      <StatusBar
        barStyle="dark-content"
        backgroundColor="#F5F5F5"
        translucent
      />
      
      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerLeft} />
          <View style={styles.headerRight}>
            <TouchableOpacity onPress={handleHelp} style={styles.helpButton}>
              <Text style={styles.helpText}>Help</Text>
              <Text style={styles.helpIcon}>🎧</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={handleMenu} style={styles.menuButton}>
              <Text style={styles.menuIcon}>⋮</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Main Illustration */}
        <View style={styles.illustrationContainer}>
          <View style={styles.deliveryPerson}>
            {/* Delivery Person Illustration */}
            <View style={styles.personBody}>
              {/* Head */}
              <View style={styles.head}>
                <View style={styles.face} />
              </View>
              
              {/* Body */}
              <View style={styles.body}>
                {/* Shirt */}
                <View style={styles.shirt} />
                {/* Pants */}
                <View style={styles.pants} />
              </View>
              
              {/* Arms */}
              <View style={styles.arms}>
                <View style={styles.leftArm} />
                <View style={styles.rightArm} />
              </View>
              
              {/* Bag */}
              <View style={styles.bag}>
                <View style={styles.bagBody} />
                <View style={styles.bagLogo}>G</View>
              </View>
              
              {/* Paper Bag */}
              <View style={styles.paperBag} />
            </View>
          </View>
        </View>

        {/* Title */}
        <Text style={styles.mainTitle}>
          Become a delivery partner in 3 easy steps!
        </Text>

        {/* Steps Container */}
        <View style={styles.stepsContainer}>
          {steps.map((step) => (
            <View
              key={step.id}
              style={[
                styles.stepCard,
                step.isActive && styles.activeStepCard,
                step.isCompleted && styles.completedStepCard,
              ]}
            >
              {/* Step Header */}
              <View style={styles.stepHeader}>
                <View style={styles.stepIconContainer}>
                  {step.isActive ? (
                    <View style={styles.activeIcon}>
                      <Text style={styles.activeIconText}>🔓</Text>
                    </View>
                  ) : step.isCompleted ? (
                    <View style={styles.completedIcon}>
                      <Text style={styles.completedIconText}>✓</Text>
                    </View>
                  ) : (
                    <View style={styles.lockedIcon}>
                      <Text style={styles.lockedIconText}>🔒</Text>
                    </View>
                  )}
                </View>
                
                <View style={styles.stepInfo}>
                  <Text style={styles.stepNumber}>STEP {step.id}</Text>
                  <Text style={[
                    styles.stepTitle,
                    step.isActive && styles.activeStepTitle,
                  ]}>
                    {step.title}
                  </Text>
                  {step.description && (
                    <Text style={styles.stepDescription}>
                      {step.description}
                    </Text>
                  )}
                </View>
              </View>

              {/* Step Content */}
              {step.isActive && (
                <View style={styles.stepContent}>
                  <Button
                    title="Start now >"
                    onPress={handleStartNow}
                    variant="primary"
                    size="medium"
                    style={styles.startButton}
                  />
                  <View style={styles.helmetIcon}>
                    <Text style={styles.helmetEmoji}>🪖</Text>
                  </View>
                </View>
              )}

              {/* Step Icons for locked steps */}
              {!step.isActive && step.id === 2 && (
                <View style={styles.stepIcon}>
                  <View style={styles.documentIcon}>
                    <Text style={styles.documentText}>📄</Text>
                  </View>
                </View>
              )}

              {!step.isActive && step.id === 3 && (
                <View style={styles.stepIcon}>
                  <View style={styles.deliveryBagIcon}>
                    <Text style={styles.bagText}>👜</Text>
                  </View>
                </View>
              )}
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 40,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 30,
  },
  headerLeft: {
    flex: 1,
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  helpButton: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 15,
  },
  helpText: {
    fontSize: 16,
    color: '#333',
    marginRight: 5,
  },
  helpIcon: {
    fontSize: 16,
  },
  menuButton: {
    padding: 5,
  },
  menuIcon: {
    fontSize: 20,
    color: '#333',
  },
  illustrationContainer: {
    alignItems: 'center',
    marginBottom: 30,
  },
  deliveryPerson: {
    width: 200,
    height: 200,
    alignItems: 'center',
    justifyContent: 'center',
  },
  personBody: {
    position: 'relative',
    alignItems: 'center',
  },
  head: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#FFB366',
    marginBottom: 10,
  },
  face: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#FFB366',
    alignSelf: 'center',
    marginTop: 5,
  },
  body: {
    alignItems: 'center',
  },
  shirt: {
    width: 60,
    height: 40,
    backgroundColor: '#FF6B35',
    borderRadius: 8,
  },
  pants: {
    width: 50,
    height: 30,
    backgroundColor: '#333',
    borderRadius: 4,
  },
  arms: {
    position: 'absolute',
    top: 50,
    flexDirection: 'row',
    width: 80,
    justifyContent: 'space-between',
  },
  leftArm: {
    width: 15,
    height: 25,
    backgroundColor: '#FFB366',
    borderRadius: 8,
  },
  rightArm: {
    width: 15,
    height: 25,
    backgroundColor: '#FFB366',
    borderRadius: 8,
  },
  bag: {
    position: 'absolute',
    right: -30,
    top: 20,
    width: 40,
    height: 50,
    backgroundColor: '#FF6B35',
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bagBody: {
    width: 35,
    height: 45,
    backgroundColor: '#FF6B35',
    borderRadius: 6,
  },
  bagLogo: {
    position: 'absolute',
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FFF',
  },
  paperBag: {
    position: 'absolute',
    left: -25,
    top: 30,
    width: 25,
    height: 30,
    backgroundColor: '#8B4513',
    borderRadius: 4,
  },
  mainTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    textAlign: 'center',
    marginBottom: 40,
    lineHeight: 32,
  },
  stepsContainer: {
    gap: 20,
  },
  stepCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
     activeStepCard: {
     borderWidth: 2,
     borderColor: '#4CAF50',
     backgroundColor: '#F8FFF8',
   },
  completedStepCard: {
    borderWidth: 2,
    borderColor: '#4CAF50',
    backgroundColor: '#F8FFF8',
  },
  stepHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 15,
  },
  stepIconContainer: {
    marginRight: 15,
    marginTop: 2,
  },
     activeIcon: {
     width: 24,
     height: 24,
     borderRadius: 12,
     backgroundColor: '#4CAF50',
     alignItems: 'center',
     justifyContent: 'center',
   },
  activeIconText: {
    fontSize: 12,
  },
  completedIcon: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#4CAF50',
    alignItems: 'center',
    justifyContent: 'center',
  },
  completedIconText: {
    fontSize: 14,
    color: '#FFF',
    fontWeight: 'bold',
  },
  lockedIcon: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#E0E0E0',
    alignItems: 'center',
    justifyContent: 'center',
  },
  lockedIconText: {
    fontSize: 12,
  },
  stepInfo: {
    flex: 1,
  },
  stepNumber: {
    fontSize: 12,
    color: '#666',
    marginBottom: 4,
  },
  stepTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
     activeStepTitle: {
     color: '#4CAF50',
   },
  stepDescription: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
  },
  stepContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
     startButton: {
     backgroundColor: '#4CAF50',
     borderRadius: 8,
     paddingHorizontal: 20,
     paddingVertical: 12,
   },
  helmetIcon: {
    width: 30,
    height: 30,
    alignItems: 'center',
    justifyContent: 'center',
  },
  helmetEmoji: {
    fontSize: 24,
  },
  stepIcon: {
    alignItems: 'flex-end',
    marginTop: 10,
  },
  documentIcon: {
    width: 30,
    height: 30,
    backgroundColor: '#E0E0E0',
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
  },
  documentText: {
    fontSize: 16,
  },
  deliveryBagIcon: {
    width: 30,
    height: 30,
    backgroundColor: '#E0E0E0',
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bagText: {
    fontSize: 16,
  },
});

export default OnboardingScreen;
