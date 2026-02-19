import React, { createContext, useReducer, useCallback } from 'react';
import { cartAPI } from '../utils/api';

export const CartContext = createContext();

const initialState = {
  items: [],
  totalPrice: 0,
  totalItems: 0,
  isLoading: false,
  error: null,
};

const cartReducer = (state, action) => {
  switch (action.type) {
    case 'LOAD_CART':
      return {
        ...state,
        items: action.payload.items,
        totalPrice: action.payload.totalPrice,
        totalItems: action.payload.totalItems,
      };

    case 'ADD_ITEM':
      return {
        ...state,
        items: action.payload.items,
        totalPrice: action.payload.totalPrice,
        totalItems: action.payload.totalItems,
      };

    case 'UPDATE_ITEM':
      return {
        ...state,
        items: action.payload.items,
        totalPrice: action.payload.totalPrice,
        totalItems: action.payload.totalItems,
      };

    case 'REMOVE_ITEM':
      return {
        ...state,
        items: action.payload.items,
        totalPrice: action.payload.totalPrice,
        totalItems: action.payload.totalItems,
      };

    case 'CLEAR_CART':
      return {
        ...state,
        items: [],
        totalPrice: 0,
        totalItems: 0,
      };

    case 'SET_LOADING':
      return { ...state, isLoading: action.payload };

    case 'SET_ERROR':
      return { ...state, error: action.payload };

    default:
      return state;
  }
};

export const CartProvider = ({ children }) => {
  const [state, dispatch] = useReducer(cartReducer, initialState);

  const loadCart = useCallback(async () => {
    dispatch({ type: 'SET_LOADING', payload: true });
    try {
      const response = await cartAPI.get();
      dispatch({
        type: 'LOAD_CART',
        payload: {
          items: response.data.data.items || [],
          totalPrice: response.data.data.totalPrice || 0,
          totalItems: response.data.data.totalItems || 0,
        },
      });
    } catch (error) {
      dispatch({
        type: 'SET_ERROR',
        payload: error.response?.data?.message || 'Failed to load cart',
      });
    } finally {
      dispatch({ type: 'SET_LOADING', payload: false });
    }
  }, []);

  const addItem = useCallback(async (productId, quantity) => {
    try {
      const response = await cartAPI.add({ productId, quantity });
      dispatch({
        type: 'ADD_ITEM',
        payload: {
          items: response.data.data.items,
          totalPrice: response.data.data.totalPrice,
          totalItems: response.data.data.totalItems,
        },
      });
    } catch (error) {
      dispatch({
        type: 'SET_ERROR',
        payload: error.response?.data?.message || 'Failed to add item',
      });
      throw error;
    }
  }, []);

  const updateItem = useCallback(async (productId, quantity) => {
    try {
      const response = await cartAPI.update({ productId, quantity });
      dispatch({
        type: 'UPDATE_ITEM',
        payload: {
          items: response.data.data.items,
          totalPrice: response.data.data.totalPrice,
          totalItems: response.data.data.totalItems,
        },
      });
    } catch (error) {
      dispatch({
        type: 'SET_ERROR',
        payload: error.response?.data?.message || 'Failed to update cart',
      });
      throw error;
    }
  }, []);

  const removeItem = useCallback(async (itemId) => {
    try {
      const response = await cartAPI.removeItem(itemId);
      dispatch({
        type: 'REMOVE_ITEM',
        payload: {
          items: response.data.data.items,
          totalPrice: response.data.data.totalPrice,
          totalItems: response.data.data.totalItems,
        },
      });
    } catch (error) {
      dispatch({
        type: 'SET_ERROR',
        payload: error.response?.data?.message || 'Failed to remove item',
      });
      throw error;
    }
  }, []);

  const clearCart = useCallback(async () => {
    try {
      await cartAPI.clear();
      dispatch({ type: 'CLEAR_CART' });
    } catch (error) {
      dispatch({
        type: 'SET_ERROR',
        payload: error.response?.data?.message || 'Failed to clear cart',
      });
      throw error;
    }
  }, []);

  return (
    <CartContext.Provider
      value={{
        ...state,
        loadCart,
        addItem,
        updateItem,
        removeItem,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};
