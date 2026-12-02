import { useAddToCart } from '../../hooks/useAddToCart';
import { LoungeProduct } from '../../types';
import { formatPrice } from '../../utils/format';

/** Adds lounge access as one cart line with quantity = guests, priced per guest. */
export function useLoungeCart(lounge: LoungeProduct) {
  const addToCart = useAddToCart();
  return (guests: number) =>
    addToCart({
      productId: lounge.id,
      title: lounge.title,
      priceLabel:
        lounge.access === 'Membership'
          ? `${lounge.priceLabel} · per guest`
          : `${formatPrice(lounge.price ?? 0)} per guest`,
      unitTotal: lounge.price ?? 0,
      quantity: guests,
    });
}
