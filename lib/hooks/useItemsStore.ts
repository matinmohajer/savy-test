/**
 * Items store using useReducer for state management with localStorage persistence
 * Refactored to separate business logic into service layer (SRP)
 */

import { useReducer, useEffect, useCallback } from 'react';
import { Item } from '../types';
import { readItems, writeItems } from '../localStorage';
import { titleExists as checkTitleExists } from '../services/itemService';

type State = {
  items: Item[];
  loaded: boolean;
};

type Action =
  | { type: 'LOAD'; payload: Item[] }
  | { type: 'ADD'; payload: Item }
  | { type: 'UPDATE'; payload: Item }
  | { type: 'DELETE'; payload: string };

/**
 * Reducer for items state management
 * Pure function following functional programming principles
 */
function itemsReducer(state: State, action: Action): State {
  switch (action.type) {
    case 'LOAD':
      return { items: action.payload, loaded: true };
    
    case 'ADD':
      return { ...state, items: [action.payload, ...state.items] };
    
    case 'UPDATE':
      return {
        ...state,
        items: state.items.map((item) =>
          item.id === action.payload.id ? action.payload : item
        ),
      };
    
    case 'DELETE':
      return {
        ...state,
        items: state.items.filter((item) => item.id !== action.payload),
      };
    
    default:
      return state;
  }
}

const initialState: State = {
  items: [],
  loaded: false,
};

/**
 * Custom hook for items state management
 * Handles loading, persisting, and CRUD operations
 */
export function useItemsStore() {
  const [state, dispatch] = useReducer(itemsReducer, initialState);

  // Load items on mount
  useEffect(() => {
    const items = readItems();
    dispatch({ type: 'LOAD', payload: items });
  }, []);

  // Persist to localStorage whenever items change (after initial load)
  useEffect(() => {
    if (state.loaded) {
      writeItems(state.items);
    }
  }, [state.items, state.loaded]);

  // Action creators - memoized for performance
  const addItem = useCallback((item: Item) => {
    dispatch({ type: 'ADD', payload: item });
  }, []);

  const updateItem = useCallback((item: Item) => {
    dispatch({ type: 'UPDATE', payload: item });
  }, []);

  const deleteItem = useCallback((id: string) => {
    dispatch({ type: 'DELETE', payload: id });
  }, []);

  /**
   * Check if a title already exists (case-insensitive)
   * Delegates to service layer for business logic
   */
  const titleExists = useCallback(
    (title: string, excludeId?: string): boolean => {
      return checkTitleExists(state.items, title, excludeId);
    },
    [state.items]
  );

  return {
    items: state.items,
    loaded: state.loaded,
    addItem,
    updateItem,
    deleteItem,
    titleExists,
  };
}

