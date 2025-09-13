// import { useContext, createContext, useState } from "react";

// const ServiceContext = createContext();
// const initialServices = [
//   {
//     name: "Drive Medical",
//     subServices: [
//       { name: "Wheelchair", price: "40" },
//       { name: "Walker", price: "40" },
//       { name: "Scooter", price: "100" },
//       { name: "Crutches", price: "20" },
//     ],
//   },
//   { name: "Sport", subServices: [{ name: "Football", price: "50" }] },
//   { name: "Travel", subServices: [{ name: "Flights", price: "300" }] },
//   { name: "H&W", subServices: [{ name: "Nutrition Plan", price: "80" }] },
//   { name: "Tests", subServices: [{ name: "Blood Test", price: "25" }] },
// ];

// export const ServiceProvider = ({ children }) => {
//   const [services, setServices] = useState(initialServices);
//   return (
//     <ServiceContext.Provider value={{ services, setServices }}>
//       {children}
//     </ServiceContext.Provider>
//   );
// };

// export default ServiceContext;

