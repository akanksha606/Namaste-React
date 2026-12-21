import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
    name: "cart",
    initialState: {
        items: [],
    },
    reducers: {
        addItem :  (state, action) => {
            //We have to mutate the state here because redux toolkit uses immer library which allows us to mutate the state directly
            state.items.push(action.payload);
        },
        removeItem : (state) => {
            state.items.pop();
        },
        clearCart: (state) => {
            state.items.length = 0;
        }
    }
});

export default cartSlice.reducer;
export const { addItem, removeItem, clearCart } = cartSlice.actions;