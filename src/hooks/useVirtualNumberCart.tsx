import { useState } from "react";



export default function useVirtualNumberCart() {
  const [numberType, setNumberType] = useState<string | null>(null);
  const [locationDetails, setLocationDetails] = useState<any>(null);
  const [selectedNumbers, setSelectedNumbers] = useState<string[]>([]);
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);
  const [deviceType, setDeviceType] = useState<string | null>(null);

  const clearVirtualCart = () => {
    setNumberType(null);
    setLocationDetails(null);
    setSelectedNumbers([]);
    setSelectedPlan(null);
    setDeviceType(null);
  };

  const saveToLocalStorage = () => {
    localStorage.setItem(
      "virtual_number_flow",
      JSON.stringify({
        numberType,
        locationDetails,
        selectedNumbers,
        selectedPlan,
        deviceType,
      })
    );
  };

  return {
    numberType,
    setNumberType,
    locationDetails,
    setLocationDetails,
    selectedNumbers,
    setSelectedNumbers,
    selectedPlan,
    setSelectedPlan,
    deviceType,
    setDeviceType,
    clearVirtualCart,
    saveToLocalStorage,
  };
}
