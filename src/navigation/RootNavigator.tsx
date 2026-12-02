import React from 'react';
import { DefaultTheme, NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useAppSelector } from '../redux/hooks';
import { AirportHubScreen } from '../screens/AirportHub/AirportHubScreen';
import { BookScreen } from '../screens/Book/BookScreen';
import { CarDetailScreen } from '../screens/CarDetail/CarDetailScreen';
import { CartScreen } from '../screens/Cart/CartScreen';
import { LoungeAmenitiesScreen } from '../screens/LoungeAmenities/LoungeAmenitiesScreen';
import { LoungeDetailScreen } from '../screens/LoungeDetail/LoungeDetailScreen';
import { MealDetailScreen } from '../screens/MealDetail/MealDetailScreen';
import { NotificationsScreen } from '../screens/Notifications/NotificationsScreen';
import { BookingConfirmationScreen } from '../screens/BookingConfirmation/BookingConfirmationScreen';
import { ExploreScreen } from '../screens/Explore/ExploreScreen';
import { ExperienceDetailScreen } from '../screens/ExperienceDetail/ExperienceDetailScreen';
import { ProfileScreen } from '../screens/Profile/ProfileScreen';
import { RetrieveBookingScreen } from '../screens/RetrieveBooking/RetrieveBookingScreen';
import { ServiceInfoScreen } from '../screens/ServiceInfo/ServiceInfoScreen';
import { ServiceListScreen } from '../screens/ServiceList/ServiceListScreen';
import { ServicesScreen } from '../screens/Services/ServicesScreen';
import { TravellerHomeScreen } from '../screens/TravellerHome/TravellerHomeScreen';
import { colors } from '../theme';
import { RootStackParamList } from './types';

const Stack = createNativeStackNavigator<RootStackParamList>();

const navigationTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    background: colors.background,
    primary: colors.primary,
  },
};

export function RootNavigator() {
  const isSignedIn = useAppSelector(state => state.auth.isSignedIn);

  return (
    <NavigationContainer theme={navigationTheme}>
      <Stack.Navigator
        screenOptions={{ headerShown: false, animation: 'slide_from_right' }}
      >
        {isSignedIn ? (
          <>
            <Stack.Screen
              name="TravellerHome"
              component={TravellerHomeScreen}
            />
            <Stack.Screen name="AirportHub" component={AirportHubScreen} />
            <Stack.Screen name="Trip" component={BookScreen} />
            <Stack.Screen name="Services" component={ServicesScreen} />
            <Stack.Screen name="ServiceList" component={ServiceListScreen} />
            <Stack.Screen name="ServiceInfo" component={ServiceInfoScreen} />
            <Stack.Screen name="Explore" component={ExploreScreen} />
            <Stack.Screen name="Profile" component={ProfileScreen} />
            <Stack.Screen name="CarDetail" component={CarDetailScreen} />
            <Stack.Screen name="MealDetail" component={MealDetailScreen} />
            <Stack.Screen name="LoungeDetail" component={LoungeDetailScreen} />
            <Stack.Screen
              name="ExperienceDetail"
              component={ExperienceDetailScreen}
            />
            <Stack.Screen
              name="LoungeAmenities"
              component={LoungeAmenitiesScreen}
            />
            <Stack.Screen name="Cart" component={CartScreen} />
            <Stack.Screen
              name="Notifications"
              component={NotificationsScreen}
            />
            <Stack.Screen
              name="BookingConfirmation"
              component={BookingConfirmationScreen}
              options={{ gestureEnabled: false, animation: 'fade' }}
            />
          </>
        ) : (
          <Stack.Screen
            name="RetrieveBooking"
            component={RetrieveBookingScreen}
          />
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}
