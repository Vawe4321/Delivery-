import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import Icon from 'react-native-vector-icons/MaterialIcons';

// Import main screens
import DashboardScreen from '../screens/main/DashboardScreen';
import HomeScreen from '../screens/main/HomeScreen';
import ProfileScreen from '../screens/main/ProfileScreen';
import SettingsScreen from '../screens/main/SettingsScreen';
import MoreScreen from '../screens/main/MoreScreen';
import WaysToEarnScreen from '../screens/main/WaysToEarnScreen';
import ReferAndEarnScreen from '../screens/main/ReferAndEarnScreen';
import WrongActionScreen from '../screens/main/WrongActionScreen';
import WrongActionDetailsScreen from '../screens/main/WrongActionDetailsScreen';
import WrongActionsHistoryScreen from '../screens/main/WrongActionsHistoryScreen';
import HelpSupportScreen from '../screens/main/HelpSupportScreen';
import FloatingCashScreen from '../screens/main/FloatingCashScreen';
import LegalScreen from '../screens/main/LegalScreen';
import ICICIDepositScreen from '../screens/main/ICICIDepositScreen';
import NovopayDepositScreen from '../screens/main/NovopayDepositScreen';
import AirtelDepositScreen from '../screens/main/AirtelDepositScreen';
import UPITransferScreen from '../screens/main/UPITransferScreen';

// Import order screens
import AvailableOrdersScreen from '../screens/orders/AvailableOrdersScreen';
import OrderDetailsScreen from '../screens/orders/OrderDetailsScreen';
import ActiveOrdersScreen from '../screens/orders/ActiveOrdersScreen';
import OrderHistoryScreen from '../screens/orders/OrderHistoryScreen';
import OrderTrackingScreen from '../screens/orders/OrderTrackingScreen';

// Import earnings screens
import EarningsDashboardScreen from '../screens/earnings/EarningsDashboardScreen';
import DailyEarningsScreen from '../screens/earnings/DailyEarningsScreen';
import WeeklyEarningsScreen from '../screens/earnings/WeeklyEarningsScreen';
import MonthlyEarningsScreen from '../screens/earnings/MonthlyEarningsScreen';
import PayoutHistoryScreen from '../screens/earnings/PayoutHistoryScreen';
import PerformanceScreen from '../screens/earnings/PerformanceScreen';
import RateCardScreen from '../screens/earnings/RateCardScreen';
import IncentiveGuaranteesScreen from '../screens/earnings/IncentiveGuaranteesScreen';

// Import other screens
import CustomerChatScreen from '../screens/communication/CustomerChatScreen';
import SupportChatScreen from '../screens/communication/SupportChatScreen';
import PickupProofScreen from '../screens/proof/PickupProofScreen';
import DeliveryProofScreen from '../screens/proof/DeliveryProofScreen';
import NotificationsScreen from '../screens/notifications/NotificationsScreen';
import NotificationSettingsScreen from '../screens/notifications/NotificationSettingsScreen';
import HelpCenterScreen from '../screens/support/HelpCenterScreen';
import ContactSupportScreen from '../screens/support/ContactSupportScreen';
import ReportIssueScreen from '../screens/support/ReportIssueScreen';
import QRScannerScreen from '../screens/utility/QRScannerScreen';
import EmergencyScreen from '../screens/utility/EmergencyScreen';

// Import account screens
import InsuranceScreen from '../screens/account/InsuranceScreen';
import AppLanguageScreen from '../screens/account/AppLanguageScreen';
import PreferredLanguageScreen from '../screens/account/PreferredLanguageScreen';
import BankDetailsScreen from '../screens/account/BankDetailsScreen';

// Import new delivery partner screens
import OrderRequestScreen from '../screens/orders/OrderRequestScreen';
import OrderAcceptedScreen from '../screens/orders/OrderAcceptedScreen';
import FarFromPickupScreen from '../screens/orders/FarFromPickupScreen';
import TaskListScreen from '../screens/orders/TaskListScreen';
import DeliveryHelpSupportScreen from '../screens/support/HelpSupportScreen';
import DeliveryDashboardScreen from '../screens/main/DeliveryDashboardScreen';

import CustomHeader from './CustomHeader';
import { COLORS, SPACING, BORDER_RADIUS } from '../constants';
import { RootStackParamList } from '../types';
import { StyleSheet } from 'react-native';
import ReferralBonusScreen from '../screens/main/ReferralBonusScreen';

const Tab = createBottomTabNavigator();
const Stack = createStackNavigator<RootStackParamList>();

// Home Stack Navigator
const HomeStackNavigator = () => (
  <Stack.Navigator screenOptions={{ header: (props) => <CustomHeader {...props} /> }}>
    <Stack.Screen 
      name="Dashboard" 
      component={HomeScreen}
      options={{ title: 'Delivery Dashboard' }}
    />
    <Stack.Screen 
      name="Home" 
      component={HomeScreen}
      options={{ title: 'Delivery Partner' }}
    />
    <Stack.Screen 
      name="DeliveryDashboard" 
      component={DeliveryDashboardScreen}
      options={{ title: 'Delivery Dashboard' }}
    />
    <Stack.Screen 
      name="AvailableOrders" 
      component={AvailableOrdersScreen}
      options={{ title: 'Available Orders' }}
    />
    <Stack.Screen 
      name="OrderDetails" 
      component={OrderDetailsScreen}
      options={{ title: 'Order Details' }}
    />
    <Stack.Screen 
      name="ActiveOrders" 
      component={ActiveOrdersScreen}
      options={{ title: 'Active Orders' }}
    />
    <Stack.Screen 
      name="OrderTracking" 
      component={OrderTrackingScreen}
      options={{ title: 'Order Tracking' }}
    />
    <Stack.Screen 
      name="PickupProof" 
      component={PickupProofScreen}
      options={{ title: 'Pickup Proof' }}
    />
    <Stack.Screen 
      name="DeliveryProof" 
      component={DeliveryProofScreen}
      options={{ title: 'Delivery Proof' }}
    />
    <Stack.Screen 
      name="CustomerChat" 
      component={CustomerChatScreen}
      options={{ title: 'Customer Chat' }}
    />
    <Stack.Screen 
      name="QRScanner" 
      component={QRScannerScreen}
      options={{ title: 'QR Scanner' }}
    />
    <Stack.Screen 
      name="Emergency" 
      component={EmergencyScreen}
      options={{ title: 'Emergency' }}
    />
    {/* New Delivery Partner Screens */}
    <Stack.Screen 
      name="OrderRequest" 
      component={OrderRequestScreen}
      options={{ title: 'New Order' }}
    />
    <Stack.Screen 
      name="OrderAccepted" 
      component={OrderAcceptedScreen}
      options={{ title: 'Order Accepted' }}
    />
    <Stack.Screen 
      name="FarFromPickup" 
      component={FarFromPickupScreen}
      options={{ title: 'Far From Pickup' }}
    />
    <Stack.Screen 
      name="TaskList" 
      component={TaskListScreen}
      options={{ title: 'Task List' }}
    />
    <Stack.Screen 
      name="DeliveryHelpSupport" 
      component={DeliveryHelpSupportScreen}
      options={{ title: 'Help & Support' }}
    />
  </Stack.Navigator>
);

// Orders Stack Navigator
const OrdersStackNavigator = () => (
  <Stack.Navigator screenOptions={{ header: (props) => <CustomHeader {...props} /> }}>
    <Stack.Screen 
      name="AvailableOrders" 
      component={AvailableOrdersScreen}
      options={{ title: 'Available Orders' }}
    />
    <Stack.Screen 
      name="OrderDetails" 
      component={OrderDetailsScreen}
      options={{ title: 'Order Details' }}
    />
    <Stack.Screen 
      name="ActiveOrders" 
      component={ActiveOrdersScreen}
      options={{ title: 'Active Orders' }}
    />
    <Stack.Screen 
      name="OrderHistory" 
      component={OrderHistoryScreen}
      options={{ title: 'Order History' }}
    />
    <Stack.Screen 
      name="OrderTracking" 
      component={OrderTrackingScreen}
      options={{ title: 'Order Tracking' }}
    />
  </Stack.Navigator>
);

// Earnings Stack Navigator
const EarningsStackNavigator = () => (
  <Stack.Navigator screenOptions={{ header: (props) => <CustomHeader {...props} /> }}>
    <Stack.Screen 
      name="EarningsDashboard" 
      component={EarningsDashboardScreen}
      options={{ title: 'Earnings Dashboard' }}
    />
    <Stack.Screen 
      name="DailyEarnings" 
      component={DailyEarningsScreen}
      options={{ title: 'Daily Earnings' }}
    />
    <Stack.Screen 
      name="WeeklyEarnings" 
      component={WeeklyEarningsScreen}
      options={{ title: 'Weekly Earnings' }}
    />
    <Stack.Screen 
      name="MonthlyEarnings" 
      component={MonthlyEarningsScreen}
      options={{ title: 'Monthly Earnings' }}
    />
    <Stack.Screen 
      name="PayoutHistory" 
      component={PayoutHistoryScreen}
      options={{ title: 'Payout History' }}
    />
    <Stack.Screen 
      name="Performance" 
      component={PerformanceScreen}
      options={{ title: 'Performance' }}
    />
    <Stack.Screen 
      name="RateCardScreen" 
      component={RateCardScreen}
      options={{ title: 'Rate Card' }}
    />
    <Stack.Screen 
      name="IncentiveGuaranteesScreen" 
      component={IncentiveGuaranteesScreen}
      options={{ title: 'Incentive & Guarantees' }}
    />
  </Stack.Navigator>
);

// Notifications Stack Navigator
const NotificationsStackNavigator = () => (
  <Stack.Navigator screenOptions={{ header: (props) => <CustomHeader {...props} /> }}>
    <Stack.Screen 
      name="Notifications" 
      component={NotificationsScreen}
      options={{ title: 'Notifications' }}
    />
    <Stack.Screen 
      name="NotificationSettings" 
      component={NotificationSettingsScreen}
      options={{ title: 'Notification Settings' }}
    />
  </Stack.Navigator>
);

// Profile Stack Navigator (for More tab)
const ProfileStackNavigator = () => (
  <Stack.Navigator screenOptions={{ header: (props) => <CustomHeader {...props} /> }}>
    <Stack.Screen name="Profile" component={ProfileScreen} />
    <Stack.Screen name="Settings" component={SettingsScreen} />
    <Stack.Screen name="HelpCenter" component={HelpCenterScreen} />
    <Stack.Screen name="ContactSupport" component={ContactSupportScreen} />
    <Stack.Screen name="SupportChat" component={SupportChatScreen} />
    <Stack.Screen name="ReportIssue" component={ReportIssueScreen} />
  </Stack.Navigator>
);

// More Stack Navigator
const MoreStackNavigator = () => (
  <Stack.Navigator screenOptions={{ header: (props) => <CustomHeader {...props} /> }}>
    <Stack.Screen 
      name="More" 
      component={MoreScreen}
      options={{ title: 'More' }}
    />
    <Stack.Screen 
      name="Profile" 
      component={ProfileScreen}
      options={{ title: 'Profile' }}
    />
    <Stack.Screen 
      name="WaysToEarn" 
      component={WaysToEarnScreen}
      options={{ title: 'Ways to Earn' }}
    />
    <Stack.Screen 
      name="ReferralBonusScreen" 
      component={ReferralBonusScreen}
      options={{ title: 'Refer a Friend' }}
    />
    <Stack.Screen 
      name="ReferAndEarn" 
      component={ReferAndEarnScreen}
      options={{ title: 'Refer a Friend' }}
    />
    <Stack.Screen 
      name="WrongAction" 
      component={WrongActionScreen}
      options={{ title: 'Wrong Action' }}
    />
    <Stack.Screen 
      name="WrongActionDetails" 
      component={WrongActionDetailsScreen}
      options={{ title: 'Wrong action details' }}
    />
    <Stack.Screen 
      name="WrongActionsHistory" 
      component={WrongActionsHistoryScreen}
      options={{ title: 'Wrong actions history' }}
    />
    <Stack.Screen 
      name="HelpSupport" 
      component={HelpSupportScreen}
      options={{ title: 'Help & Support' }}
    />
    <Stack.Screen 
      name="FloatingCash" 
      component={FloatingCashScreen}
      options={{ title: 'Floating Cash' }}
    />
    <Stack.Screen 
      name="Legal" 
      component={LegalScreen}
      options={{ title: 'Legal' }}
    />
    <Stack.Screen 
      name="ICICIDepositScreen" 
      component={ICICIDepositScreen}
      options={{ title: 'ICICI Deposit' }}
    />
    <Stack.Screen 
      name="NovopayDepositScreen" 
      component={NovopayDepositScreen}
      options={{ title: 'Novopay Deposit' }}
    />
    <Stack.Screen 
      name="AirtelDepositScreen" 
      component={AirtelDepositScreen}
      options={{ title: 'Airtel Deposit' }}
    />
    <Stack.Screen 
      name="UPITransferScreen" 
      component={UPITransferScreen}
      options={{ title: 'UPI Transfer' }}
    />
    <Stack.Screen 
      name="Settings" 
      component={SettingsScreen}
      options={{ title: 'Settings' }}
    />
    <Stack.Screen 
      name="HelpCenter" 
      component={HelpCenterScreen}
      options={{ title: 'Help Center' }}
    />
    <Stack.Screen 
      name="ContactSupport" 
      component={ContactSupportScreen}
      options={{ title: 'Contact Support' }}
    />
    <Stack.Screen 
      name="SupportChat" 
      component={SupportChatScreen}
      options={{ title: 'Support Chat' }}
    />
    <Stack.Screen 
      name="ReportIssue" 
      component={ReportIssueScreen}
      options={{ title: 'Report Issue' }}
    />
    <Stack.Screen 
      name="IncentiveGuaranteesScreen" 
      component={IncentiveGuaranteesScreen}
      options={{ title: 'Incentive & Guarantees' }}
    />
    <Stack.Screen 
      name="RateCardScreen" 
      component={RateCardScreen}
      options={{ title: 'Rate Card' }}
    />
  </Stack.Navigator>
);

const MainNavigator: React.FC = () => {
  const renderTabIcon = ({ focused, route }: { focused: boolean; route: any }) => {
    let iconName: string;

    switch (route.name) {
      case 'Home':
        iconName = 'home';
        break;
      case 'Earnings':
        iconName = 'account-balance-wallet';
        break;
      case 'MyShifts':
        iconName = 'schedule';
        break;
      case 'Notifications':
        iconName = 'notifications';
        break;
      case 'MoreTab':
        iconName = 'more-horiz';
        break;
      default:
        iconName = 'home';
    }

    return (
      <Icon
        name={iconName}
        size={24}
        color={focused ? COLORS.SWIGGY_ORANGE : COLORS.BLACK}
      />
    );
  };

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused }) => renderTabIcon({ focused, route }),
        tabBarActiveTintColor: COLORS.SWIGGY_ORANGE,
        tabBarInactiveTintColor: COLORS.BLACK,
        tabBarStyle: {
          backgroundColor: COLORS.WHITE,
          borderTopColor: COLORS.CARD_SHADOW,
          borderTopWidth: 1,
          paddingBottom: 8,
          paddingTop: 8,
          height: 70,
          elevation: 8,
          shadowColor: COLORS.BLACK,
          shadowOffset: { width: 0, height: -2 },
          shadowOpacity: 0.1,
          shadowRadius: 4,
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontFamily: 'Roboto-Medium',
          marginTop: 4,
        },
        headerShown: false,
      })}
    >
      <Tab.Screen
        name="Earnings"
        component={EarningsStackNavigator}
        options={{ tabBarLabel: 'Earnings' }}
      />
      <Tab.Screen
        name="MyShifts"
        component={OrdersStackNavigator}
        options={{ tabBarLabel: 'My Shifts' }}
      />
      <Tab.Screen
        name="Home"
        component={HomeStackNavigator}
        options={{ tabBarLabel: 'Dashboard' }}
      />
      <Tab.Screen
        name="Notifications"
        component={NotificationsStackNavigator}
        options={{ tabBarLabel: 'Notification' }}
      />
      <Tab.Screen
        name="MoreTab"
        component={MoreStackNavigator}
        options={{ tabBarLabel: 'More' }}
      />
    </Tab.Navigator>
  );
};

const styles = StyleSheet.create({});

export default MainNavigator;