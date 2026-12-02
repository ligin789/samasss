import React, { ReactNode } from 'react';
import {
  StatusBar,
  StyleProp,
  StyleSheet,
  View,
  ViewStyle,
} from 'react-native';
import { Edge, SafeAreaView } from 'react-native-safe-area-context';
import { colors } from '../../theme';

interface ScreenContainerProps {
  children: ReactNode;
  edges?: Edge[];
  statusBarStyle?: 'light-content' | 'dark-content';
  backgroundColor?: string;
  style?: StyleProp<ViewStyle>;
}

export function ScreenContainer({
  children,
  edges = ['top'],
  statusBarStyle = 'dark-content',
  backgroundColor = colors.background,
  style,
}: ScreenContainerProps) {
  return (
    <View style={[styles.flex, { backgroundColor }]}>
      <StatusBar barStyle={statusBarStyle} />
      <SafeAreaView edges={edges} style={[styles.flex, style]}>
        {children}
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
});
