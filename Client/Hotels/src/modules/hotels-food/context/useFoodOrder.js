import { useContext } from 'react';
import { FoodOrderContext } from './foodOrderContextObject';

export function useFoodOrder() {
  const ctx = useContext(FoodOrderContext);
  if (!ctx) {
    throw new Error('useFoodOrder must be used inside a FoodOrderProvider');
  }
  return ctx;
}
