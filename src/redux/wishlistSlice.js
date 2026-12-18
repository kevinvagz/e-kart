import { createSlice } from "@reduxjs/toolkit";

const wishlistSlice = createSlice({             // Slice 1
    name: 'wishlist',
    initialState: [],
    reducers: {

        addToWishListItem: (state, action) => {       // Reducer 1
            state.push(action.payload)
        },
        
        removeItemFromWishList: (state, action) => {   // Reducer 2
            return state.filter((item) => item.id !== action.payload);  
             // Returns the items which are not equal to the ID passed
        }


    }
})

export default wishlistSlice.reducer;    // Enroute to store
export const { addToWishListItem , removeItemFromWishList } = wishlistSlice.actions  // Enroute to React Components
