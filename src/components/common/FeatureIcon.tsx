import React from 'react';
import {
  Armchair,
  BatteryCharging,
  Car,
  CarFront,
  Castle,
  ConciergeBell,
  CupSoda,
  Gauge,
  Hotel,
  Joystick,
  Leaf,
  Luggage,
  LucideIcon,
  Martini,
  NutOff,
  Route,
  ShowerHead,
  Smile,
  Snowflake,
  Sofa,
  Utensils,
  Wifi,
  Users,
  Zap,
} from 'lucide-react-native';
import { colors } from '../../theme';

// Maps icon keys used in mock data to icon components.
const icons: Record<string, LucideIcon> = {
  battery: BatteryCharging,
  road: Route,
  users: Users,
  car: Car,
  snowflake: Snowflake,
  engine: Gauge,
  luggage: Luggage,
  gear: Joystick,
  zap: Zap,
  leaf: Leaf,
  kid: Smile,
  cloche: ConciergeBell,
  dining: Utensils,
  wifi: Wifi,
  shower: ShowerHead,
  beverages: CupSoda,
  cocktail: Martini,
  comfort: Armchair,
  lounge: Sofa,
  evCar: CarFront,
  hotel: Hotel,
  castle: Castle,
  nutFree: NutOff,
};

interface FeatureIconProps {
  name: string;
  size?: number;
  color?: string;
  strokeWidth?: number;
}

export function FeatureIcon({
  name,
  size = 22,
  color = colors.primary,
  strokeWidth = 1.8,
}: FeatureIconProps) {
  const Icon = icons[name] ?? Smile;
  return <Icon size={size} color={color} strokeWidth={strokeWidth} />;
}
