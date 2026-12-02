import { Alert } from 'react-native';
import { useAppNavigation } from '../../navigation/types';
import { CatalogItem, ServiceCategoryId } from '../../types';

/** Opens the list of every option a leg offers for one category. */
export function useOpenCategory() {
  const navigation = useAppNavigation();
  return (legId: string, categoryId: ServiceCategoryId) =>
    navigation.navigate('ServiceList', { legId, categoryId });
}

/** Opens an item's detail screen, or explains that its details are not available yet. */
export function useOpenItem() {
  const navigation = useAppNavigation();
  return (item: CatalogItem) => {
    switch (item.kind) {
      case 'lounge':
        navigation.navigate('LoungeDetail', { productId: item.id });
        return;
      case 'meal':
        navigation.navigate('MealDetail', { productId: item.id });
        return;
      case 'car':
        navigation.navigate('CarDetail', { productId: item.id });
        return;
      case 'experience':
        navigation.navigate('ExperienceDetail', { productId: item.id });
        return;
      case 'playZone':
        navigation.navigate('ServiceInfo', { productId: item.id });
        return;
      default:
        Alert.alert(
          item.title,
          'Details for this service are not in the booking data yet.',
        );
    }
  };
}
