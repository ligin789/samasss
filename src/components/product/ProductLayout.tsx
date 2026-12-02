import React, { ReactNode } from 'react';
import { ScrollView, StatusBar, StyleSheet, View } from 'react-native';
import { colors, radius, spacing } from '../../theme';

interface ProductLayoutProps {
  hero: ReactNode;
  bottomBar: ReactNode;
  children: ReactNode;
}

/** Shared scaffold for detail screens: hero image, rounded content sheet, fixed bottom bar. */
export function ProductLayout({
  hero,
  bottomBar,
  children,
}: ProductLayoutProps) {
  return (
    <View style={styles.screen}>
      <StatusBar barStyle="dark-content" />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {hero}
        <View style={styles.sheet}>{children}</View>
      </ScrollView>
      {bottomBar}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.surface,
  },
  scrollContent: {
    paddingBottom: spacing.xl,
  },
  sheet: {
    marginTop: -spacing.xxxl,
    borderTopLeftRadius: radius.xxl,
    borderTopRightRadius: radius.xxl,
    backgroundColor: colors.surface,
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.xl,
    backgroundImage: 'linear-gradient(180deg, #FFFFFF 0%, #FBF9FE 100%)',
  },
});
