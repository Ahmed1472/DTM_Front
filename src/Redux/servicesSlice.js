import { createSlice } from "@reduxjs/toolkit";

const initialState = [
  {
    name: "Drive Medical",
    subServices: [
      { name: "Wheelchair", price: "400" },
      { name: "Walker", price: "40" },
      { name: "Scooter", price: "100" },
      { name: "Crutches", price: "20" },
    ],
  },
  { name: "Sport", subServices: [{ name: "Football", price: "50" }] },
  { name: "Travel", subServices: [{ name: "Flights", price: "300" }] },
  { name: "H&W", subServices: [{ name: "Nutrition Plan", price: "80" }] },
  { name: "Tests", subServices: [{ name: "Blood Test", price: "25" }] },
];

const serviceSlice = createSlice({
  name: "Services",
  initialState,
  reducers: {
    updatePrice: (state, action) => {
      const { serviceName, subServiceName, newPrice } = action.payload;
      const service = state.find((s) => s.name === serviceName);
      if (service) {
        const sub = service.subServices.find((s) => s.name === subServiceName);
        if (sub) {
          sub.price = newPrice;
        }
      }
    },
  },
});

export const { updatePrice } = serviceSlice.actions;
export default serviceSlice.reducer;
