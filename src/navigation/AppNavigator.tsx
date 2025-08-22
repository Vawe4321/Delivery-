import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { useAppSelector } from '../store';
import AuthNavigator from './AuthNavigator';
import MainNavigator from './MainNavigator';
import { RootStackParamList } from '../types';
import SplashScreen from '../screens/auth/SplashScreen';
import AppLanguageScreen from '../screens/auth/AppLanguageScreen';
import OnboardingScreen from '../screens/auth/OnboardingScreen';
import VehicleTypeSelectionScreen from '../screens/auth/VehicleTypeSelectionScreen';
import CitySelectionScreen from '../screens/auth/CitySelectionScreen';
import OrderTypeSelectionScreen from '../screens/auth/OrderTypeSelectionScreen';
import StoreSelectionScreen from '../screens/auth/StoreSelectionScreen';
import CreateProfileScreen from '../screens/auth/CreateProfileScreen';
import BankDetailsScreen from '../screens/auth/BankDetailsScreen';
import AadharVerificationScreen from '../screens/auth/AadharVerificationScreen';
import AadharOTPVerificationScreen from '../screens/auth/AadharOTPVerificationScreen';
import PanDetailsScreen from '../screens/auth/PanDetailsScreen';
import PanVerifiedScreen from '../screens/auth/PanVerifiedScreen';
import SelfieCaptureScreen from '../screens/auth/SelfieCaptureScreen';
import ShippingAddressScreen from '../screens/auth/ShippingAddressScreen';
import TshirtSizeScreen from '../screens/auth/TshirtSizeScreen';
import AddressConfirmScreen from '../screens/auth/AddressConfirmScreen';
import OrderSummaryScreen from '../screens/auth/OrderSummaryScreen';
import OrderSuccessScreen from '../screens/auth/OrderSuccessScreen';

const Stack = createStackNavigator<RootStackParamList>();

const AppNavigator: React.FC = () => {
  const { isAuthenticated, user } = useAppSelector(state => state.auth);

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }} initialRouteName="Splash">
        <Stack.Screen name="Splash" component={SplashScreen} />
        <Stack.Screen name="Auth" component={AuthNavigator} />
        <Stack.Screen name="AppLanguage" component={AppLanguageScreen} />
        <Stack.Screen name="Onboarding" component={OnboardingScreen} />
        <Stack.Screen name="VehicleTypeSelection" component={VehicleTypeSelectionScreen} />
        <Stack.Screen name="CitySelection" component={CitySelectionScreen} />
        <Stack.Screen name="OrderTypeSelection" component={OrderTypeSelectionScreen} />
        <Stack.Screen name="StoreSelection" component={StoreSelectionScreen} />
        <Stack.Screen name="CreateProfile" component={CreateProfileScreen} />
        <Stack.Screen name="BankDetails" component={BankDetailsScreen} />
        <Stack.Screen name="AadharVerification" component={AadharVerificationScreen} />
        <Stack.Screen name="AadharOTPVerification" component={AadharOTPVerificationScreen} />
        <Stack.Screen name="PanDetails" component={PanDetailsScreen} />
        <Stack.Screen name="PanVerified" component={PanVerifiedScreen} />
        <Stack.Screen name="SelfieCapture" component={SelfieCaptureScreen} />
        <Stack.Screen name="ShippingAddress" component={ShippingAddressScreen} />
        <Stack.Screen name="TshirtSize" component={TshirtSizeScreen} />
        <Stack.Screen name="AddressConfirm" component={AddressConfirmScreen} />
        <Stack.Screen name="OrderSummary" component={OrderSummaryScreen} />
        <Stack.Screen name="OrderSuccess" component={OrderSuccessScreen} />
        <Stack.Screen name="Main" component={MainNavigator} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;