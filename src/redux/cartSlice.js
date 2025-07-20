import { createSlice } from "@reduxjs/toolkit";
import { fetchDataAsyncAction } from "./thunk";


const cartSlice= createSlice({
    name:"cart",
    initialState:{ItemsCart:[],loading:false,error:false,sumForPayment:0,count:0},
    reducers:{
        addItem: (state, action) => {
            const existingItem1 = state.ItemsCart.find(item => item.id === action.payload.id);
            if (!existingItem1) {
                state.ItemsCart.push({ ...action.payload, amount: 1 }); 
                state.sumForPayment += action.payload.price;
                state.count++;
            }       
        },
        deleteItem:(state,action)=>{
            const existingItem2 = state.ItemsCart.find(item => item.id === action.payload);
            if (existingItem2) {
                state.sumForPayment -= existingItem2.price * existingItem2.amount;
                state.ItemsCart = state.ItemsCart.filter(item => item.id !== action.payload)
                state.count--;
           }
        },
        plusAmount: (state, action) => {
            const existingItem3 = state.ItemsCart.find(item => item.id === action.payload.id);
            if (existingItem3) {
                existingItem3.amount += 1;
            }
        },
        minusAmount: (state,action) => {
            const existingItem4 = state.ItemsCart.find(item => item.id === action.payload.id);
            if (existingItem4 && existingItem4.amount>1) {
                existingItem4.amount -= 1;
            }
        },
        setPlusSumForPayment:(state,action)=>{
            state.sumForPayment=state.sumForPayment+action.payload;
        },
        setMinusSumForPayment:(state,action)=>{
            const existingItem5 = state.ItemsCart.find(item => item.id === action.payload.id);
            if (existingItem5 && existingItem5.amount>1) {
                state.sumForPayment=state.sumForPayment-action.payload.price;
            }
        },
        setSumForPayment:(state,action)=>{
            state.sumForPayment=action.payload;
        },
        deleteAll:(state)=>{
            state.ItemsCart=[];
        },
        setMinusSumForPaymentChecked:(state)=>{
            state.sumForPayment-=45;
        }
        
    },
    extraReducers:(builder)=>{
        builder
        .addCase(fetchDataAsyncAction.pending,(state)=>{
            state.loading=true;
        })
        .addCase(fetchDataAsyncAction.fulfilled,(state)=>{
            state.error=false;
            state.loading=false;
        })
        .addCase(fetchDataAsyncAction.rejected,(state)=>{
            state.error=true;
            state.loading=false;
        })
    }
})

export const {addItem, deleteItem, plusAmount,minusAmount,setPlusSumForPayment,setMinusSumForPayment,setSumForPayment,deleteAll,setMinusSumForPaymentChecked} = cartSlice.actions;
export default cartSlice.reducer;