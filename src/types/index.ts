// User and Authentication Types
export interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  dateOfBirth: string;
  gender: 'male' | 'female' | 'other';
  profilePhoto?: string;
  address: Address;
  emergencyContact: EmergencyContact;
  isVerified: boolean;
  rating: number;
  status: 'active' | 'inactive' | 'suspended';
  createdAt: string;
  updatedAt: string;
}

export interface Address {
  street: string;
  city: string;
  state: string;
  pinCode: string;
  latitude: number;
  longitude: number;
}

export interface EmergencyContact {
  name: string;
  phone: string;
  relationship: string;
}

// Vehicle Types
export interface Vehicle {
  id: string;
  type: 'bike' | 'scooter' | 'bicycle' | 'car';
  number: string;
  model: string;
  color: string;
  photos: VehiclePhotos;
  insurance: InsuranceDetails;
  registration: RegistrationDetails;
  isActive: boolean;
}

export interface VehiclePhotos {
  front: string;
  side: string;
  numberPlate: string;
}

export interface InsuranceDetails {
  policyNumber: string;
  provider: string;
  expiryDate: string;
  documentUrl: string;
}

export interface RegistrationDetails {
  certificateNumber: string;
  expiryDate: string;
  documentUrl: string;
}

// Document Types
export interface Document {
  id: string;
  type: DocumentType;
  status: 'pending' | 'verified' | 'rejected' | 'expired';
  frontImageUrl: string;
  backImageUrl?: string;
  rejectionReason?: string;
  expiryDate?: string;
  uploadedAt: string;
  verifiedAt?: string;
}

export type DocumentType = 
  | 'aadhar'
  | 'pan'
  | 'driving_license'
  | 'vehicle_registration'
  | 'vehicle_insurance'
  | 'bank_passbook';

// Bank Account Types
export interface BankAccount {
  id: string;
  accountNumber: string;
  ifscCode: string;
  bankName: string;
  accountHolderName: string;
  accountType: 'savings' | 'current';
  isVerified: boolean;
  isPrimary: boolean;
}

// Order Types
export interface Order {
  id: string;
  orderNumber: string;
  status: OrderStatus;
  customer: Customer;
  pickupLocation: Location;
  deliveryLocation: Location;
  items: OrderItem[];
  paymentMethod: PaymentMethod;
  totalAmount: number;
  deliveryFee: number;
  estimatedEarnings: number;
  specialInstructions?: string;
  estimatedDistance: number;
  estimatedTime: number;
  createdAt: string;
  acceptedAt?: string;
  pickedUpAt?: string;
  deliveredAt?: string;
  rating?: number;
  feedback?: string;
}

export type OrderStatus = 
  | 'available'
  | 'accepted'
  | 'heading_to_pickup'
  | 'arrived_at_pickup'
  | 'picked_up'
  | 'in_transit'
  | 'arrived_at_delivery'
  | 'delivered'
  | 'cancelled';

export interface Customer {
  id: string;
  name: string;
  phone: string;
  rating: number;
}

export interface Location {
  address: string;
  latitude: number;
  longitude: number;
  landmark?: string;
  contactPerson?: string;
  contactPhone?: string;
}

export interface OrderItem {
  id: string;
  name: string;
  quantity: number;
  price: number;
  category: string;
}

export type PaymentMethod = 'cash' | 'online' | 'card';

// Earnings Types
export interface Earnings {
  id: string;
  orderId: string;
  date: string;
  baseEarnings: number;
  distanceEarnings: number;
  peakHourBonus: number;
  weatherBonus: number;
  tips: number;
  totalEarnings: number;
  deductions: number;
  netEarnings: number;
}

export interface EarningsSummary {
  today: number;
  week: number;
  month: number;
  totalOrders: number;
  totalDistance: number;
  averageRating: number;
  onlineHours: number;
}

export interface Payout {
  id: string;
  amount: number;
  bankAccount: BankAccount;
  status: 'pending' | 'processing' | 'completed' | 'failed';
  transactionId?: string;
  processedAt?: string;
  failureReason?: string;
  createdAt: string;
}

// Performance Types
export interface Performance {
  rating: number;
  completionRate: number;
  onTimeDeliveryRate: number;
  customerSatisfactionScore: number;
  totalOrders: number;
  totalDistance: number;
  averageDeliveryTime: number;
  badges: Badge[];
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  iconUrl: string;
  earnedAt: string;
}

// Navigation Types
export type RootStackParamList = {
  // Root Level
  Auth: undefined;
  Main: undefined;
  AppLanguage: undefined;
  Onboarding: undefined;
  VehicleTypeSelection: undefined;
  CitySelection: undefined;
  OrderTypeSelection: undefined;
  StoreSelection: undefined;
  CreateProfile: undefined;
  BankDetails: undefined;
  AadharVerification: undefined;
  AadharOTPVerification: undefined;
  PanDetails: undefined;
  PanVerified: undefined;
  SelfieCapture: undefined;
  ShippingAddress: undefined;
  TshirtSize: undefined;
  AddressConfirm: undefined;
  OrderSummary: undefined;
  OrderSuccess: undefined;
  
  // Auth Stack
  Splash: undefined;
  Welcome: undefined;
  Login: undefined;
  PhoneEntry: undefined;
  OTPVerification: { phoneNumber: string };
  Registration: undefined;
  VehicleInfo: undefined;
  DocumentUpload: undefined;
  BankDetails: undefined;
  ApplicationStatus: undefined;
  
  // Main Stack
  MainTabs: undefined;
  Dashboard: undefined;
  Home: undefined;
  DeliveryDashboard: undefined;
  Profile: undefined;
  Settings: undefined;
  More: undefined;
  
  // More Screen Navigation
  WaysToEarn: undefined;
  IncentiveGuaranteesScreen: undefined;
  RateCardScreen: undefined;
  ReferralBonusScreen: undefined;
  ReferAndEarn: undefined;
  WrongAction: undefined;
  WrongActionDetails: undefined;
  WrongActionsHistory: undefined;
  HelpSupport: undefined;
  FloatingCash: undefined;
  Legal: undefined;
  ICICIDepositScreen: undefined;
  NovopayDepositScreen: undefined;
  AirtelDepositScreen: undefined;
  UPITransferScreen: undefined;

  // Order Stack
  AvailableOrders: undefined;
  OrderDetails: { orderId: string };
  ActiveOrders: undefined;
  OrderHistory: undefined;
  OrderTracking: { orderId: string };
  
  // Earnings Stack
  EarningsDashboard: undefined;
  DailyEarnings: { date?: string };
  WeeklyEarnings: { week?: string };
  MonthlyEarnings: { month?: string };
  PayoutHistory: undefined;
  Performance: undefined;
  
  // Other Screens
  CustomerChat: { orderId: string };
  SupportChat: undefined;
  PickupProof: { orderId: string };
  DeliveryProof: { orderId: string };
  QRScanner: undefined;
  Emergency: undefined;
  HelpCenter: undefined;
  ContactSupport: undefined;
  ReportIssue: undefined;
  Notifications: undefined;
  NotificationSettings: undefined;
  
  // Account Screens
  InsuranceScreen: undefined;
  EmergencyScreen: undefined;
  AppLanguageScreen: undefined;
  PreferredLanguageScreen: undefined;
  BankDetailsScreen: undefined;
  HelpSupportScreen: undefined;
  
  // Delivery Partner Screens (New)
  OrderRequest: undefined;
  OrderAccepted: undefined;
  FarFromPickup: undefined;
  TaskList: undefined;
  DeliveryHelpSupport: undefined;
};

// API Response Types
export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message: string;
  error?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

// Redux State Types
export interface AuthState {
  user: User | null;
  token: string | null;
  refreshToken: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
  registrationStep: number;
}

export interface OrderState {
  availableOrders: Order[];
  activeOrders: Order[];
  orderHistory: Order[];
  currentOrder: Order | null;
  isLoading: boolean;
  error: string | null;
}

export interface EarningsState {
  summary: EarningsSummary | null;
  dailyEarnings: Earnings[];
  payouts: Payout[];
  isLoading: boolean;
  error: string | null;
}

export interface AppState {
  isOnline: boolean;
  currentLocation: Location | null;
  notifications: Notification[];
  settings: AppSettings;
}

export interface AppSettings {
  notifications: {
    pushEnabled: boolean;
    soundEnabled: boolean;
    vibrationEnabled: boolean;
    quietHours: {
      enabled: boolean;
      startTime: string;
      endTime: string;
    };
  };
  location: {
    accuracyLevel: 'high' | 'medium' | 'low';
    backgroundLocation: boolean;
  };
  app: {
    language: string;
    theme: 'light' | 'dark' | 'auto';
  };
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'order' | 'earnings' | 'system' | 'performance';
  isRead: boolean;
  createdAt: string;
  data?: any;
}

// Form Types
export interface RegistrationFormData {
  firstName: string;
  lastName: string;
  email: string;
  dateOfBirth: string;
  gender: 'male' | 'female' | 'other';
  profilePhoto?: string;
  address: Address;
  emergencyContact: EmergencyContact;
}

export interface VehicleFormData {
  type: 'bike' | 'scooter' | 'bicycle' | 'car';
  number: string;
  model: string;
  color: string;
  photos: VehiclePhotos;
  insurance: InsuranceDetails;
  registration: RegistrationDetails;
}

export interface BankDetailsFormData {
  accountNumber: string;
  ifscCode: string;
  accountHolderName: string;
  accountType: 'savings' | 'current';
}