
import cartReducer from "./cartSlice";
import productsReducer from "./productsSlice";
import { configureStore} from "@reduxjs/toolkit";

const store = configureStore({
    reducer: {
        cart: cartReducer ,
        products: productsReducer
    }
});

export default store;
