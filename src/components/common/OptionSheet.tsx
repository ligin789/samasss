import React from 'react';
import { FlatList, Pressable, StyleSheet, View } from 'react-native';
import { Check } from 'lucide-react-native';
import { colors, radius, spacing } from '../../theme';
import { AppText } from './AppText';
import { BottomSheet } from './BottomSheet';

export interface Option<T> {
  label: string;
  value: T;
}

interface OptionSheetProps<T> {
  visible: boolean;
  title: string;
  options: Option<T>[];
  selectedValue?: T;
  onSelect: (value: T) => void;
  onClose: () => void;
}

export function OptionSheet<T>({
  visible,
  title,
  options,
  selectedValue,
  onSelect,
  onClose,
}: OptionSheetProps<T>) {
  return (
    <BottomSheet visible={visible} onClose={onClose}>
      <AppText variant="title" style={styles.title}>
        {title}
      </AppText>
      <FlatList
        data={options}
        keyExtractor={item => item.label}
        style={styles.list}
        ItemSeparatorComponent={Separator}
        renderItem={({ item }) => {
          const isSelected = item.value === selectedValue;
          return (
            <Pressable
              accessibilityRole="button"
              accessibilityState={{ selected: isSelected }}
              onPress={() => {
                onSelect(item.value);
                onClose();
              }}
              style={[styles.option, isSelected && styles.optionSelected]}
            >
              <AppText
                variant="bodyMedium"
                color={isSelected ? colors.primary : colors.textPrimary}
              >
                {item.label}
              </AppText>
              {isSelected ? (
                <Check size={18} color={colors.primary} strokeWidth={2.6} />
              ) : null}
            </Pressable>
          );
        }}
      />
    </BottomSheet>
  );
}

function Separator() {
  return <View style={styles.separator} />;
}

const styles = StyleSheet.create({
  title: {
    marginVertical: spacing.md,
  },
  list: {
    maxHeight: 360,
  },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md + 2,
    borderRadius: radius.md,
  },
  optionSelected: {
    backgroundColor: colors.primarySoft,
  },
  separator: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: colors.divider,
  },
});
