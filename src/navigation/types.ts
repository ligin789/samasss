import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { CartItem, ServiceCategoryId } from '../types';

export interface ConfirmedOrder {
  reference: string;
  pnr: string;
  items: CartItem[];
  /** e.g. "$147.20 + £95". */
  totalLabel: string;
  placedAt: number;
}

export type RootStackParamList = {
  RetrieveBooking: undefined;
  TravellerHome: undefined;
  AirportHub: undefined;
  Trip: undefined;
  Services: undefined;
  ServiceList: { legId: string; categoryId: ServiceCategoryId };
  Explore: undefined;
  Profile: undefined;
  CarDetail: { productId: string; openBooking?: boolean };
  MealDetail: { productId: string };
  LoungeDetail: { productId: string };
  ExperienceDetail: { productId: string };
  ServiceInfo: { productId: string };
  LoungeAmenities: { productId: string };
  Cart: undefined;
  Notifications: undefined;
  BookingConfirmation: { order: ConfirmedOrder };
};

export type ProductScreenName =
  | 'CarDetail'
  | 'MealDetail'
  | 'LoungeDetail'
  | 'LoungeAmenities';

export function useAppNavigation() {
  return useNavigation<NativeStackNavigationProp<RootStackParamList>>();
}

export function useOpenAirportHub() {
  const navigation = useAppNavigation();
  return () => navigation.navigate('AirportHub');
}
