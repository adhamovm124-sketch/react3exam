import { configureStore } from "@reduxjs/toolkit";

import Shopreducer from './ShopSlice'

export const store = configureStore({
    reducer:{
        shop:Shopreducer,
    }
})