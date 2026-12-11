import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { INITIAL_MENU_ITEMS } from '../data/menuData';

const STORAGE_KEY_MENU = 'lwb_menu_v1';
const STORAGE_KEY_ORDERS = 'lwb_orders_v1';
const STORAGE_KEY_RESERVATIONS = 'lwb_reservations_v1';

export const ORDER_STATUSES = ['Received', 'Confirmed', 'Preparing', 'Ready', 'Completed'];

const INITIAL_ORDERS = [
  {
    id: 'LWB-2612',
    customerName: 'Ananya Kapoor',
    phone: '+91 98201 44210',
    email: 'ananya@wintermail.in',
    orderType: 'dine-in',
    tableNumber: '07',
    paymentMethod: 'UPI',
    paymentStatus: 'Paid',
    status: 'Preparing',
    etaMinutes: 10,
    createdAt: '2026-12-10T22:55:00+05:30',
    items: [
      { name: 'Gingerbread Cookie Latte', quantity: 2, unitPrice: 345, customizationText: 'Oat Milk · Extra Ginger Spice' },
      { name: 'Cinnamon Roll with Vanilla Glaze', quantity: 1, unitPrice: 260, customizationText: 'Warmed in Oven' },
    ],
    subtotal: 950,
    packaging: 45,
    tax: 48,
    total: 1043,
    giftNote: 'Extra nutmeg please!',
  },
  {
    id: 'LWB-2611',
    customerName: 'Rohan & Meera',
    phone: '+91 98204 71230',
    email: 'rohan@example.in',
    orderType: 'pickup',
    tableNumber: null,
    paymentMethod: 'Card',
    paymentStatus: 'Paid',
    status: 'Ready',
    etaMinutes: 2,
    createdAt: '2026-12-10T22:38:00+05:30',
    items: [
      { name: 'Christmas Cookie & Pastry Hamper', quantity: 1, unitPrice: 780, customizationText: 'Cranberry Satin Ribbon' },
      { name: 'Peppermint Hot Chocolate', quantity: 2, unitPrice: 295, customizationText: 'Whole Milk · Regular Mug' },
    ],
    subtotal: 1370,
    packaging: 45,
    tax: 69,
    total: 1484,
    giftNote: 'Merry Christmas from Bandra!',
  },
  {
    id: 'LWB-2610',
    customerName: 'Tara Deshmukh',
    phone: '+91 98192 88341',
    email: 'tara@example.in',
    orderType: 'pickup',
    tableNumber: null,
    paymentMethod: 'UPI',
    paymentStatus: 'Paid',
    status: 'Completed',
    etaMinutes: 0,
    createdAt: '2026-12-10T21:40:00+05:30',
    items: [
      { name: 'Raspberry Glazed Croissant', quantity: 2, unitPrice: 265, customizationText: 'Warmed in Oven' },
    ],
    subtotal: 530,
    packaging: 45,
    tax: 27,
    total: 602,
    giftNote: '',
  },
];

const INITIAL_RESERVATIONS = [
  {
    id: 'LWB-1220',
    seatingArea: 'Window Nook',
    date: '2026-12-20',
    time: '6:30 PM',
    guests: '2 Guests',
    name: 'Ananya Sharma',
    phone: '+91 98201 44210',
    email: 'ananya@example.in',
    notes: 'Celebrating a Christmas get-together',
    status: 'Confirmed',
    createdAt: '2026-12-10T18:10:00+05:30',
  },
  {
    id: 'LWB-1219',
    seatingArea: 'Fireplace Corner',
    date: '2026-12-20',
    time: '8:00 PM',
    guests: '4 Guests',
    name: 'Kabir Malhotra',
    phone: '+91 98211 90312',
    email: 'kabir@example.in',
    notes: 'Warm cinnamon roll candle surprise',
    status: 'Confirmed',
    createdAt: '2026-12-10T16:45:00+05:30',
  },
];

const CafeContext = createContext(null);

export function CafeProvider({ children }) {
  const [menuItems] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_MENU);
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore
    }
    return INITIAL_MENU_ITEMS;
  });

  const [orders, setOrders] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_ORDERS);
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore
    }
    return INITIAL_ORDERS;
  });

  const [reservations, setReservations] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_RESERVATIONS);
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore
    }
    return INITIAL_RESERVATIONS;
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_ORDERS, JSON.stringify(orders));
    } catch {
      // ignore
    }
  }, [orders]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_RESERVATIONS, JSON.stringify(reservations));
    } catch {
      // ignore
    }
  }, [reservations]);

  const placeOrder = useCallback((orderInput) => {
    const num = 2613 + Math.floor(Math.random() * 800);
    const id = `LWB-${num}`;
    const newOrder = {
      id,
      status: 'Received',
      etaMinutes: orderInput.orderType === 'dine-in' ? 12 : 15,
      createdAt: new Date().toISOString(),
      ...orderInput,
    };
    setOrders((prev) => [newOrder, ...prev]);
    return newOrder;
  }, []);

  const addReservation = useCallback((resInput) => {
    const id = `LWB-${Math.floor(1221 + Math.random() * 700)}`;
    const newRes = {
      id,
      status: 'Confirmed',
      createdAt: new Date().toISOString(),
      ...resInput,
    };
    setReservations((prev) => [newRes, ...prev]);
    return newRes;
  }, []);

  const value = useMemo(
    () => ({
      menuItems,
      orders,
      reservations,
      placeOrder,
      addReservation,
    }),
    [menuItems, orders, reservations, placeOrder, addReservation]
  );

  return <CafeContext.Provider value={value}>{children}</CafeContext.Provider>;
}

export function useCafe() {
  const ctx = useContext(CafeContext);
  if (!ctx) throw new Error('useCafe must be used within CafeProvider');
  return ctx;
}
