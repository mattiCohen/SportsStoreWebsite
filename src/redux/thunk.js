import { createAsyncThunk } from "@reduxjs/toolkit";
import { fetchProducts } from "../api";


export const fetchDataAsyncAction= createAsyncThunk("all products",async()=>{
    const data= await fetchProducts();
    return data;
});