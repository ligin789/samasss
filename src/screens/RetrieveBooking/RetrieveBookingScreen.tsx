import React, { useState } from 'react';
import {
  Animated,
  Image,
  KeyboardAvoidingView,
  ScrollView,
  StatusBar,
  StyleSheet,
  View,
  useWindowDimensions,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ArrowRight, Ticket, TicketsPlane, User } from 'lucide-react-native';
import { AppButton, AppInput, AppText } from '../../components/common';
import { booking } from '../../data/itinerary';
import { images } from '../../data/mockData';
import { useAppDispatch } from '../../redux/hooks';
import { bookingRetrieved } from '../../redux/slices/authSlice';
import { colors, radius, shadows, spacing } from '../../theme';
import { AnimatedHero } from './components/AnimatedHero';
import { useLoginEntrance } from './components/useLoginEntrance';

const HERO_ASPECT = 738 / 668;
const SKYLINE_ASPECT = 678 / 180;
const PNR_PATTERN = /^[A-Z0-9]{6}$/;
const NAME_PATTERN = /^[A-Za-z][A-Za-z' -]+$/;

interface FormErrors {
  pnr?: string;
  lastName?: string;
}

function validate(pnr: string, lastName: string): FormErrors {
  const errors: FormErrors = {};
  if (!PNR_PATTERN.test(pnr)) {
    errors.pnr = 'Enter your 6-character booking reference.';
  }
  if (!NAME_PATTERN.test(lastName.trim())) {
    errors.lastName = 'Enter the last name on your booking.';
  }
  return errors;
}

export function RetrieveBookingScreen() {
  const dispatch = useAppDispatch();
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  // Prefilled with the demo booking; both fields stay editable.
  const [pnr, setPnr] = useState(booking.pnr);
  const [lastName, setLastName] = useState(booking.lastName);
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const entrance = useLoginEntrance();

  const handleContinue = () => {
    const nextErrors = validate(pnr, lastName);
    setErrors(nextErrors);
    if (nextErrors.pnr || nextErrors.lastName) {
      return;
    }
    // No booking API yet: simulate the lookup and accept any well-formed PNR.
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      dispatch(bookingRetrieved({ pnr, lastName: lastName.trim() }));
    }, 700);
  };

  const heroHeight = width / HERO_ASPECT;
  const cardWidth = width - spacing.lg * 2;
  const cardEntrance = {
    opacity: entrance.card,
    transform: [
      {
        translateY: entrance.card.interpolate({
          inputRange: [0, 1],
          outputRange: [40, 0],
        }),
      },
    ],
  };

  return (
    <KeyboardAvoidingView style={styles.screen} behavior="padding">
      <StatusBar barStyle="dark-content" />
      <ScrollView
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: insets.bottom + spacing.xl }}
      >
        <AnimatedHero
          width={width}
          height={heroHeight}
          sky={entrance.sky}
          mark={entrance.mark}
          wordmark={entrance.wordmark}
        />

        <Animated.View style={[styles.card, styles.cardOverlap, cardEntrance]}>
          <View style={styles.cardBody}>
            <View style={styles.header}>
              <View style={styles.headerIcon}>
                <Ticket
                  size={30}
                  color={colors.primaryDark}
                  strokeWidth={1.8}
                />
              </View>
              <View style={styles.headerText}>
                <AppText variant="title" style={styles.title}>
                  Retrieve Your Booking
                </AppText>
                <AppText variant="body">
                  View or manage your flight with your PNR and last name
                </AppText>
              </View>
            </View>

            <AppInput
              label="Booking Reference (PNR)"
              placeholder="Enter PNR"
              value={pnr}
              onChangeText={text =>
                setPnr(text.toUpperCase().replace(/[^A-Z0-9]/g, ''))
              }
              autoCapitalize="characters"
              autoCorrect={false}
              maxLength={6}
              returnKeyType="next"
              error={errors.pnr}
              leftIcon={
                <TicketsPlane
                  size={24}
                  color={colors.primaryDark}
                  strokeWidth={1.6}
                />
              }
            />
            <AppInput
              label="Last Name"
              placeholder="Enter last name"
              value={lastName}
              onChangeText={setLastName}
              autoCapitalize="words"
              autoComplete="family-name"
              returnKeyType="done"
              onSubmitEditing={handleContinue}
              error={errors.lastName}
              leftIcon={
                <User
                  size={24}
                  color={colors.textSecondary}
                  strokeWidth={1.6}
                />
              }
            />

            <AppButton
              label="Continue"
              onPress={handleContinue}
              loading={isSubmitting}
              height={50}
              rightIcon={
                <ArrowRight
                  size={22}
                  color={colors.textOnPrimary}
                  strokeWidth={2.2}
                />
              }
              style={styles.button}
            />
          </View>
          <Image
            source={images.loginSkyline}
            style={[styles.skyline, { height: cardWidth / SKYLINE_ASPECT }]}
            resizeMode="cover"
          />
        </Animated.View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#F1EFFD',
  },
  cardOverlap: {
    marginTop: -spacing.lg,
  },
  card: {
    marginHorizontal: spacing.lg,
    borderRadius: radius.xxl,
    backgroundColor: '#F8F5FE',
    borderWidth: 1,
    borderColor: colors.surface,
    overflow: 'hidden',
    boxShadow: shadows.card,
  },
  cardBody: {
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.xl + 4,
    gap: spacing.lg + 2,
  },
  header: {
    flexDirection: 'row',
    gap: spacing.md + 2,
    marginBottom: spacing.xs,
  },
  headerIcon: {
    width: 56,
    height: 56,
    borderRadius: radius.lg,
    backgroundColor: colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerText: {
    flex: 1,
    gap: spacing.xs,
  },
  title: {
    fontSize: 20,
  },
  button: {
    marginTop: spacing.md,
  },
  skyline: {
    width: '100%',
    marginTop: spacing.lg,
  },
});
