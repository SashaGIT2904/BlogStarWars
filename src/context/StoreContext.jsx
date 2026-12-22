/* eslint-disable react-refresh/only-export-components */
// Estado global de favoritos, guardado en localStorage.
import { createContext, useContext, useEffect, useReducer } from "react";
import PropTypes from "prop-types";

export const STORAGE_KEY = "sw-favorites";

const StoreContext = createContext(null);

const isSame = (a, b) => a.uid === b.uid && a.type === b.type;

export function reducer(state, action) {
  switch (action.type) {
    case "ADD_FAV":
      if (state.favorites.some((f) => isSame(f, action.payload))) return state;
      return { ...state, favorites: [...state.favorites, action.payload] };
    case "REMOVE_FAV":
      return {
        ...state,
        favorites: state.favorites.filter((f) => !isSame(f, action.payload)),
      };
    default:
      return state;
  }
}

// localStorage puede contener datos corruptos o estar bloqueado:
// en ambos casos la app arranca sin favoritos en lugar de romperse.
export function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return {
      favorites: Array.isArray(saved)
        ? saved.filter((f) => f?.uid && f?.type && f?.name)
        : [],
    };
  } catch {
    return { favorites: [] };
  }
}

export function StoreProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, undefined, loadState);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.favorites));
    } catch {
      // Sin almacenamiento, los favoritos duran lo que dure la sesión.
    }
  }, [state.favorites]);

  return (
    <StoreContext.Provider value={{ state, dispatch }}>
      {children}
    </StoreContext.Provider>
  );
}

StoreProvider.propTypes = { children: PropTypes.node };

export function useStore() {
  return useContext(StoreContext);
}

/** Estado y acción de favorito para una entidad. */
export function useFavorite({ uid, name, type }) {
  const { state, dispatch } = useStore();
  const isFavorite = state.favorites.some((f) => isSame(f, { uid, type }));
  const toggle = () =>
    dispatch({
      type: isFavorite ? "REMOVE_FAV" : "ADD_FAV",
      payload: { uid, name, type },
    });
  return [isFavorite, toggle];
}
