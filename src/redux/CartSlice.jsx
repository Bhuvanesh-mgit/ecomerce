import { createSlice } from '@reduxjs/toolkit';

const getSavedCart = () => {
  try {
    const saved = localStorage.getItem('cart');
    if (!saved) return [];
    const parsed = JSON.parse(saved);
    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    console.error("Error reading cart from localStorage:", error);
    return [];
  }
};

const cartSlice = createSlice({
  name: 'cart',
  initialState: getSavedCart(), 
  reducers: {
    addToCart(state, action) {
      state.push(action.payload);
      localStorage.setItem('cart', JSON.stringify(state));
    },
    
    deleteFromCart(state, action) {
      const targetId = action.payload?.id || action.payload?.item?.id;

      const updatedCart = state.filter(item => {
        const itemId = item?.id || item?.item?.id;
        return itemId !== targetId;
      });

      localStorage.setItem('cart', JSON.stringify(updatedCart));
      return updatedCart;
    },
    
    // 🟢 UPDATED: Clears both Redux application state AND the localStorage disk cache
    clearCart() {
      localStorage.removeItem('cart'); // Wipes persistent browser tracking disk records
      return []; // Instantly resets global Redux runtime state back to an empty array
    }
  }
});

export const { addToCart, deleteFromCart, clearCart} = cartSlice.actions;
export default cartSlice.reducer;