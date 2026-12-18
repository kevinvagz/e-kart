import { createSlice } from "@reduxjs/toolkit";

export const cartSlice = createSlice({
    name: 'cart',
    initialState: [],
    reducers: {

        addToCart : (state, action) => {
            state.push(action.payload)
        },

        removeFromCart : (state, action) => {
            state.splice(action.payload, 1)
        },

        clearCart : (state) => {
            state = []
        }
    }
})

export default cartSlice.reducer
export const { addToCart , removeFromCart , clearCart } = cartSlice.actions
