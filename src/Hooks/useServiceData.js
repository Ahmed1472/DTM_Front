import { useEffect, useState } from "react";
import axios from "axios";
import apiUrl from "../url.config";

export function useServiceData() {
  const [subServices, setSubServices] = useState([]);
  const [priceId, setPriceId] = useState(null);
  const [loading, setLoading] = useState(true);
  

  const initialSubServices = [
    { name: "Driver Medical", key: "Driver_Medical", price: "" },
    { name: "Taxi Medical", key: "Taxi_Medical", price: "" },
    { name: "Ambulance Medical", key: "Ambulance_Medical", price: "" },
    { name: "HGV/LGV Medical", key: "HGV_LGV_Medical", price: "" },
    { name: "Motor Sport", key: "Motor_Sport", price: "" },
    { name: "Boxing Sport", key: "Boxing_Sport", price: "" },
    { name: "Scuba Diving", key: "Scuba_Diving", price: "" },
    { name: "Horse Riding", key: "Horse_Riding", price: "" },
    { name: "Sky Diving", key: "Sky_Diving", price: "" },
    { name: "Fit To Fly", key: "Fit_To_Fly", price: "" },
    { name: "Travel Vaccine", key: "Travel_Vaccine", price: "" },
    { name: "IV Drips", key: "IV_Drip_Medical", price: "" },
    { name: "Vit B12 Injections", key: "Vit_B12_Injections", price: "" },
    { name: "Cupping Therapy", key: "Cupping_Therapy", price: "" },
    { name: "Sports Massage", key: "Sports_Massage", price: "" },
    { name: "Chiropractic Services", key: "Chiropractic_Services", price: "" },
    { name: "Circumcision Services", key: "Circumcision_Services", price: "" },
    { name: "Sexual Health Screens", key: "Sexual_Health_Screens", price: "" },
    { name: "All Blood Tests", key: "All_Blood_Tests", price: "" },
    {name: "Alcohol and Drug Tests",key: "Alcohol_and_Drug_Tests",price: "",},
    { name: "Exercise ECG", key: "Exercise_ECG", price: "" },
    // { name: "IV Drips", key: "IV_Drip_Medical", price: "" },
  ];

  useEffect(() => {
    const fetchPrices = async () => {
      debugger;
      try {
        debugger;
        const res = await axios.get(`${apiUrl}pricing/getprice`);
        const priceData = res.data?.Pricing?.[0] || {};
        const updatedSubServices = initialSubServices.map((item) => ({
          ...item,
          price: priceData[item.key] || "",
        }));
        setSubServices(updatedSubServices);
        setPriceId(priceData._id);
        setLoading(false);
      } catch (err) {
        setSubServices(initialSubServices);
        setLoading(false);
      }
    };
    fetchPrices();
  }, []);

  const updatePrice = async (key, newPrice) => {
    debugger;
    const updated = subServices.map((item) =>
      item.key === key ? { ...item, price: newPrice } : item
    );
    setSubServices(updated);
    const payload = updated.reduce((acc, item) => {
      debugger;
      acc[item.key] = Number(item.price);
      return acc;
    }, {});
    try {
      debugger;
      if (priceId) {
        await axios.put(`${apiUrl}pricing/priceupdate/${priceId}`, payload, {
          headers: { "Content-Type": "application/json" },
        });
      }
    } catch (error) {
      console.error("Error updating price:", error);
    }
  };
  return { subServices, updatePrice, loading };
}
