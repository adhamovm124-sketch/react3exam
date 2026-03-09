import { createSlice } from '@reduxjs/toolkit';

const shopSlice = createSlice({
  name: "shop",
  initialState: {
  wishlist: [], 
  cart: [],
  },
  reducers: {
    addToCart: (state, action) => {
      const isExist = state.cart.find((item) => item.id === action.payload.id);
      if (isExist) {
        isExist.quantity += 1;
      } else {
        state.cart.push({ ...action.payload, quantity: 1 });
      }
    },
    removeFromCart: (state, action) => {
      state.cart = state.cart.filter((item) => item.id !== action.payload);
    },
    incrementQuantity: (state, action) => {
      const item = state.cart.find((item) => item.id === action.payload);
      if (item) {
        item.quantity += 1;
      }
    },
    decrementQuantity: (state, action) => {
      const item = state.cart.find((item) => item.id === action.payload);
      if (item && item.quantity > 1) {
        item.quantity -= 1;
      }
    },
    addtoWishlist: (state, action) => {
      const isExist = state.wishlist.find((item) => item.id === action.payload.id);
      if (!isExist) {
        state.wishlist.push(action.payload);
      }
    },
    removeFromWish: (state, action) => {
      state.wishlist = state.wishlist.filter((item) => item.id !== action.payload);
    }
  },
});

export const { 
  addToCart, 
  removeFromCart, 
  incrementQuantity, 
  decrementQuantity, 
  addtoWishlist, 
  removeFromWish 
} = shopSlice.actions;

export default shopSlice.reducer;