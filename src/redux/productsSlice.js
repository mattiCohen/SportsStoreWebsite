import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

export const fetchDataAsyncAction = createAsyncThunk(
    "products/fetch",
    async () => {
        console.log("Fetching products...");
        const response = await fetch("https://dummyjson.com/products/category/sports-accessories");
        if (!response.ok) {
            throw new Error("Failed to fetch products");
        }
        const data = await response.json();
        console.log("Products fetched:", data);
        return data.products;
    }
);

const productsSlice = createSlice({
    name: "products",
    initialState: { productsList: [], loading: false, error: null },
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchDataAsyncAction.pending, (state) => {
                state.loading = true;
                state.error = null; 
            })
            .addCase(fetchDataAsyncAction.fulfilled, (state, action) => {
                state.productsList = action.payload;
                state.loading = false;
            })
            .addCase(fetchDataAsyncAction.rejected, (state, action) => {
                state.error = action.error.message;
                state.loading = false;
            });
    }
});

export default productsSlice.reducer;
