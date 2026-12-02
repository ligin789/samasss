import { legIdForItem } from '../data/catalog';
import { Currency } from '../types';
import { useAppNavigation } from '../navigation/types';
import { useAppDispatch, useAppSelector } from '../redux/hooks';
import { itemAdded } from '../redux/slices/cartSlice';

interface AddToCartInput {
  productId: string;
  title: string;
  priceLabel: string;
  unitTotal: number;
  quantity?: number;
  currency?: Currency;
  passengerNames?: string[];
  note?: string;
}

/** Adds an item to the cart under the leg it is offered on (or the selected leg), then opens the cart. */
export function useAddToCart() {
  const dispatch = useAppDispatch();
  const navigation = useAppNavigation();
  const selectedLegId = useAppSelector(state => state.trip.selectedLegId);

  return (input: AddToCartInput) => {
    const legId = legIdForItem(input.productId) ?? selectedLegId;
    dispatch(itemAdded({ ...input, legId }));
    navigation.navigate('Cart');
  };
}
