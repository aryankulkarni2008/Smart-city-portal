import React, { useCallback, useMemo } from 'react';
import { FoodOrderContext } from './foodOrderContextObject';
import { useLocalStorage } from '../hooks/useLocalStorage';
import {
  FOOD_ORDER_CONFIG,
  buildCartEntryKey,
  calculateOrderTotals,
  formatPaymentDateTime,
  generateFoodOrderId,
  generateFoodTransactionId,
} from '../data/foodOrderConfig';

const EMPTY_CUSTOMER = {
  fullName: '',
  address: '',
  pincode: '',
  phone: '',
  email: '',
};

export function FoodOrderProvider({ children }) {
  const [cartsByHotel, setCartsByHotel] = useLocalStorage('hf_food_carts_v1', {});
  const [customersByHotel, setCustomersByHotel] = useLocalStorage('hf_food_customers_v1', {});
  const [sessionsByHotel, setSessionsByHotel] = useLocalStorage('hf_food_sessions_v1', {});
  const [completedOrders, setCompletedOrders] = useLocalStorage('hf_food_orders_v1', []);

  const getCartMap = useCallback(
    (hotelId) => {
      if (!hotelId) return {};
      return cartsByHotel[hotelId] || {};
    },
    [cartsByHotel]
  );

  const getCartItems = useCallback(
    (hotelId) => {
      const map = getCartMap(hotelId);
      return Object.values(map).filter((entry) => Number(entry.quantity) > 0);
    },
    [getCartMap]
  );

  const setItemQuantity = useCallback(
    (hotelId, item, variant, nextQty) => {
      if (!hotelId || !item) return;
      const entryKey = buildCartEntryKey(item.id, variant);
      const safeQty = Math.max(0, Math.min(50, Math.floor(Number(nextQty) || 0)));
      const unitPrice = Number(variant ? variant.price : item.price);
      const displayName = variant?.cartLabel || (variant ? `${item.name} (${variant.label})` : item.name);

      setCartsByHotel((prev) => {
        const hotelCart = { ...(prev[hotelId] || {}) };
        if (safeQty <= 0) {
          delete hotelCart[entryKey];
        } else {
          hotelCart[entryKey] = {
            entryKey,
            itemId: item.id,
            variantId: variant?.id || 'default',
            variantLabel: variant?.label || null,
            name: displayName,
            baseName: item.name,
            unitPrice,
            quantity: safeQty,
            dietType: item.dietType,
            isVeg: item.isVeg,
            thumbnailKey: item.thumbnailKey,
          };
        }
        return { ...prev, [hotelId]: hotelCart };
      });
    },
    [setCartsByHotel]
  );

  const toggleItemSelection = useCallback(
    (hotelId, item, variant) => {
      const map = getCartMap(hotelId);
      const entryKey = buildCartEntryKey(item.id, variant);
      const existing = map[entryKey];
      if (existing && existing.quantity > 0) {
        setItemQuantity(hotelId, item, variant, 0);
      } else {
        setItemQuantity(hotelId, item, variant, 1);
      }
    },
    [getCartMap, setItemQuantity]
  );

  const clearHotelCart = useCallback(
    (hotelId) => {
      if (!hotelId) return;
      setCartsByHotel((prev) => {
        const next = { ...prev };
        delete next[hotelId];
        return next;
      });
    },
    [setCartsByHotel]
  );

  const getCustomerDetails = useCallback(
    (hotelId) => {
      if (!hotelId) return EMPTY_CUSTOMER;
      return { ...EMPTY_CUSTOMER, ...(customersByHotel[hotelId] || {}) };
    },
    [customersByHotel]
  );

  const saveCustomerDetails = useCallback(
    (hotelId, details) => {
      if (!hotelId) return;
      setCustomersByHotel((prev) => ({
        ...prev,
        [hotelId]: { ...EMPTY_CUSTOMER, ...details },
      }));
    },
    [setCustomersByHotel]
  );

  const getPaymentSession = useCallback(
    (hotelId) => {
      if (!hotelId) return null;
      return sessionsByHotel[hotelId] || null;
    },
    [sessionsByHotel]
  );

  const startPaymentSession = useCallback(
    (hotel, items, customer, gstPercent = FOOD_ORDER_CONFIG.defaultGstPercent) => {
      if (!hotel || !items?.length) return null;
      const totals = calculateOrderTotals(items, gstPercent);
      const orderId = generateFoodOrderId();
      const expiresAt = Date.now() + FOOD_ORDER_CONFIG.paymentSessionSeconds * 1000;

      const session = {
        orderId,
        hotelId: hotel.id,
        hotel: {
          id: hotel.id,
          name: hotel.name,
          address: hotel.address,
          area: hotel.area,
          contact: hotel.contact || '',
          rating: hotel.rating,
          hours: hotel.hours,
          lat: hotel.lat,
          lng: hotel.lng,
          image: hotel.image,
        },
        items: items.map((entry) => ({
          ...entry,
          lineTotal: Number((Number(entry.unitPrice) * Number(entry.quantity)).toFixed(2)),
        })),
        totals,
        customer: { ...customer },
        status: 'pending',
        expiresAt,
        createdAt: new Date().toISOString(),
      };

      setCustomersByHotel((prev) => ({
        ...prev,
        [hotel.id]: { ...customer },
      }));

      setSessionsByHotel((prev) => ({
        ...prev,
        [hotel.id]: session,
      }));

      return session;
    },
    [setCustomersByHotel, setSessionsByHotel]
  );

  const expirePaymentSession = useCallback(
    (hotelId) => {
      if (!hotelId) return;
      setSessionsByHotel((prev) => {
        const current = prev[hotelId];
        if (!current || current.status !== 'pending') return prev;
        return {
          ...prev,
          [hotelId]: { ...current, status: 'expired' },
        };
      });
    },
    [setSessionsByHotel]
  );

  const retryPaymentSession = useCallback(
    (hotelId) => {
      if (!hotelId) return null;
      let updated = null;
      setSessionsByHotel((prev) => {
        const current = prev[hotelId];
        if (!current) return prev;
        updated = {
          ...current,
          status: 'pending',
          expiresAt: Date.now() + FOOD_ORDER_CONFIG.paymentSessionSeconds * 1000,
        };
        return {
          ...prev,
          [hotelId]: updated,
        };
      });
      return updated;
    },
    [setSessionsByHotel]
  );

  const completePaymentSession = useCallback(
    (hotelId, pinValue) => {
      const session = sessionsByHotel[hotelId];
      if (!session) {
        return { ok: false, reason: 'missing_session' };
      }
      if (session.status === 'expired' || Date.now() > session.expiresAt) {
        expirePaymentSession(hotelId);
        return { ok: false, reason: 'expired' };
      }
      if (String(pinValue || '').trim() !== FOOD_ORDER_CONFIG.demoPin) {
        return { ok: false, reason: 'invalid_pin' };
      }

      const now = new Date();
      const completedOrder = {
        orderId: session.orderId,
        transactionId: generateFoodTransactionId(),
        paymentDateTime: formatPaymentDateTime(now),
        paymentIso: now.toISOString(),
        paymentMethod: 'Demo Payment',
        paymentStatus: 'DEMO SUCCESSFUL',
        hotelId: session.hotelId,
        hotel: session.hotel,
        customer: session.customer,
        items: session.items,
        subtotal: session.totals.subtotal,
        gstPercent: session.totals.gstPercent,
        gstAmount: session.totals.gstAmount,
        grandTotal: session.totals.grandTotal,
        totalQuantity: session.totals.totalQuantity,
      };

      setCompletedOrders((prev) => [completedOrder, ...prev.filter((o) => o.orderId !== completedOrder.orderId)]);
      setSessionsByHotel((prev) => {
        const next = { ...prev };
        delete next[hotelId];
        return next;
      });
      setCartsByHotel((prev) => {
        const next = { ...prev };
        delete next[hotelId];
        return next;
      });

      return { ok: true, order: completedOrder };
    },
    [sessionsByHotel, expirePaymentSession, setCompletedOrders, setSessionsByHotel, setCartsByHotel]
  );

  const findCompletedOrder = useCallback(
    (orderId, hotelId) => {
      if (orderId) {
        const byOrder = completedOrders.find((o) => o.orderId === orderId);
        if (byOrder) return byOrder;
      }
      if (hotelId) {
        return completedOrders.find((o) => o.hotelId === hotelId) || null;
      }
      return null;
    },
    [completedOrders]
  );

  const value = useMemo(
    () => ({
      cartsByHotel,
      completedOrders,
      getCartMap,
      getCartItems,
      setItemQuantity,
      toggleItemSelection,
      clearHotelCart,
      getCustomerDetails,
      saveCustomerDetails,
      getPaymentSession,
      startPaymentSession,
      expirePaymentSession,
      retryPaymentSession,
      completePaymentSession,
      findCompletedOrder,
    }),
    [
      cartsByHotel,
      completedOrders,
      getCartMap,
      getCartItems,
      setItemQuantity,
      toggleItemSelection,
      clearHotelCart,
      getCustomerDetails,
      saveCustomerDetails,
      getPaymentSession,
      startPaymentSession,
      expirePaymentSession,
      retryPaymentSession,
      completePaymentSession,
      findCompletedOrder,
    ]
  );

  return <FoodOrderContext.Provider value={value}>{children}</FoodOrderContext.Provider>;
}
