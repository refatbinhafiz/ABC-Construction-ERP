import { createSlice } from "@reduxjs/toolkit";
import data from "../data/data.json";

const initialState = data;

const companySlice = createSlice({
  name: "company",
  initialState,
  reducers: {},
});

export default companySlice.reducer;
