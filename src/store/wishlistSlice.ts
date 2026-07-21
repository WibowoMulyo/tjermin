import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { Product } from "@/types/product";

export interface WishlistState {
  items: Product[];
}

const initialState: WishlistState = {
  items: [],
};

const wishlistSlice = createSlice({
  name: "wishlist",
  initialState,
  reducers: {
    toggleWishlist: (state, action: PayloadAction<Product>) => {
      const exists = state.items.some((p) => p.id === action.payload.id);
      state.items = exists
        ? state.items.filter((p) => p.id !== action.payload.id)
        : [...state.items, action.payload];
    },
    removeWishlist: (state, action: PayloadAction<number>) => {
      state.items = state.items.filter((p) => p.id !== action.payload);
    },
    clearWishlist: (state) => {
      state.items = [];
    },
  },
});

export const { toggleWishlist, removeWishlist, clearWishlist } =
  wishlistSlice.actions;

type WithWishlist = { wishlist: WishlistState };

export const selectWishlistItems = (state: WithWishlist) => state.wishlist.items;

export const selectWishlistCount = (state: WithWishlist) =>
  state.wishlist.items.length;

export const selectIsWishlisted =
  (id: number) => (state: WithWishlist) =>
    state.wishlist.items.some((p) => p.id === id);

export default wishlistSlice.reducer;
