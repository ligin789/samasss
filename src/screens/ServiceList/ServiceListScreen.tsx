import React from 'react';
import { FlatList, StyleSheet, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { SearchX } from 'lucide-react-native';
import { EmptyState } from '../../components/common';
import { ScreenContainer } from '../../components/layout/ScreenContainer';
import { ScreenHeader } from '../../components/layout/ScreenHeader';
import { ItemCard } from '../../components/services/ItemCard';
import { useOpenItem } from '../../components/services/useOpenItem';
import {
  findLegService,
  itemsForLegService,
  serviceCategories,
  serviceLocationLabel,
} from '../../data/catalog';
import { findLeg } from '../../data/itinerary';
import { RootStackParamList } from '../../navigation/types';
import { colors, spacing } from '../../theme';

type Props = NativeStackScreenProps<RootStackParamList, 'ServiceList'>;

/** Every option a leg offers for one category; the user picks one to see its detail. */
export function ServiceListScreen({ route }: Props) {
  const { legId, categoryId } = route.params;
  const openItem = useOpenItem();
  const leg = findLeg(legId);
  const service = findLegService(legId, categoryId);
  const items = service ? itemsForLegService(service) : [];
  const title = serviceCategories[categoryId].label.replace('\n', ' ');
  const subtitle = [
    leg ? `${leg.flightNumber} · ${leg.from}–${leg.to}` : undefined,
    service ? serviceLocationLabel(service) : undefined,
    `${items.length} ${items.length === 1 ? 'option' : 'options'}`,
  ]
    .filter(Boolean)
    .join(' · ');

  return (
    <ScreenContainer edges={['top', 'bottom']}>
      <FlatList
        data={items}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.content}
        ItemSeparatorComponent={Spacer}
        ListHeaderComponent={
          <ScreenHeader title={toTitleCase(title)} subtitle={subtitle} />
        }
        ListEmptyComponent={
          <EmptyState
            icon={<SearchX size={30} color={colors.primary} />}
            title="Nothing here for this leg"
            message="This service is not offered on the selected flight."
          />
        }
        renderItem={({ item }) => (
          <ItemCard item={item} onPress={() => openItem(item)} />
        )}
      />
    </ScreenContainer>
  );
}

function toTitleCase(text: string) {
  return text
    .toLowerCase()
    .replace(/\b(ev)\b/g, 'EV')
    .replace(/(^|\s)\S/g, letter => letter.toUpperCase());
}

function Spacer() {
  return <View style={styles.spacer} />;
}

const styles = StyleSheet.create({
  content: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.xxxl,
  },
  spacer: {
    height: spacing.md,
  },
});
