import { configureStore } from "@reduxjs/toolkit";
import wishlistReducer from './wishlistSlice';
import cartReducer from './cartSlice';


const store = configureStore({

    reducer: { // Contains all reducers exported from All slices

        wishListItems: wishlistReducer, // wishlist - Final state's key name
        cartItems: cartReducer           // Cart - Final state's key name
    }
})  






export default store

