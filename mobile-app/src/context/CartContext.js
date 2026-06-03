import React, { createContext, useContext, useReducer, useCallback } from 'react';

const CartContext = createContext();

const initialState = {
  items: [],
  promoCode: null,
  promoDiscount: 0,
  deliveryType: 'pickup',
  selectedLocation: null,
  specialInstructions: '',
};

function cartReducer(state, action) {
  switch (action.type) {
    case 'ADD_ITEM': {
      const existingIndex = state.items.findIndex(
        (item) =>
          item.id === action.payload.id &&
          JSON.stringify(item.customizations) === JSON.stringify(action.payload.customizations)
      );

      if (existingIndex >= 0) {
        const newItems = [...state.items];
        newItems[existingIndex] = {
          ...newItems[existingIndex],
          quantity: newItems[existingIndex].quantity + 1,
        };
        return { ...state, items: newItems };
      }

      return {
        ...state,
        items: [...state.items, { ...action.payload, quantity: 1 }],
      };
    }

    case 'REMOVE_ITEM':
      return {
        ...state,
        items: state.items.filter((_, index) => index !== action.payload),
      };

    case 'UPDATE_QUANTITY': {
      const newItems = [...state.items];
      if (action.payload.quantity <= 0) {
        return { ...state, items: newItems.filter((_, i) => i !== action.payload.index) };
      }
      newItems[action.payload.index] = {
        ...newItems[action.payload.index],
        quantity: action.payload.quantity,
      };
      return { ...state, items: newItems };
    }

    case 'CLEAR_CART':
      return { ...initialState };

    case 'SET_PROMO':
      return {
        ...state,
        promoCode: action.payload.code,
        promoDiscount: action.payload.discount,
      };

    case 'REMOVE_PROMO':
      return { ...state, promoCode: null, promoDiscount: 0 };

    case 'SET_DELIVERY_TYPE':
      return { ...state, deliveryType: action.payload };

    case 'SET_LOCATION':
      return { ...state, selectedLocation: action.payload };

    case 'SET_SPECIAL_INSTRUCTIONS':
      return { ...state, specialInstructions: action.payload };

    default:
      return state;
  }
}

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(cartReducer, initialState);

  const addItem = useCallback((item) => {
    dispatch({ type: 'ADD_ITEM', payload: item });
  }, []);

  const removeItem = useCallback((index) => {
    dispatch({ type: 'REMOVE_ITEM', payload: index });
  }, []);

  const updateQuantity = useCallback((index, quantity) => {
    dispatch({ type: 'UPDATE_QUANTITY', payload: { index, quantity } });
  }, []);

  const clearCart = useCallback(() => {
    dispatch({ type: 'CLEAR_CART' });
  }, []);

  const applyPromo = useCallback((code, discount) => {
    dispatch({ type: 'SET_PROMO', payload: { code, discount } });
  }, []);

  const removePromo = useCallback(() => {
    dispatch({ type: 'REMOVE_PROMO' });
  }, []);

  const setDeliveryType = useCallback((type) => {
    dispatch({ type: 'SET_DELIVERY_TYPE', payload: type });
  }, []);

  const setSelectedLocation = useCallback((location) => {
    dispatch({ type: 'SET_LOCATION', payload: location });
  }, []);

  const setSpecialInstructions = useCallback((instructions) => {
    dispatch({ type: 'SET_SPECIAL_INSTRUCTIONS', payload: instructions });
  }, []);

  const subtotal = state.items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const tax = subtotal * 0.0825;
  const deliveryFee = state.deliveryType === 'delivery' ? 3.99 : 0;
  const discount = state.promoDiscount;
  const total = subtotal + tax + deliveryFee - discount;
  const itemCount = state.items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        ...state,
        addItem,
        removeItem,
        updateQuantity,
        clearCart,
        applyPromo,
        removePromo,
        setDeliveryType,
        setSelectedLocation,
        setSpecialInstructions,
        subtotal,
        tax,
        deliveryFee,
        discount,
        total,
        itemCount,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}
