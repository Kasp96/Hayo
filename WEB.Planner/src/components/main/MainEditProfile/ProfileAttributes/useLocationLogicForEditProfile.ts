import { useCallback, useEffect, useRef, useState, Dispatch, SetStateAction } from "react";
import { getCurrentLocalization, getLocalization } from "@/api/localization";
import { EditProfileState } from "@/types";
import { City } from "@/types";
import { handleApiError } from "@/utils/apiErrorHandler";

export type { City };

export const useLocationLogicForEditProfile = (
  initialValues: EditProfileState,
  setInitialValues: Dispatch<SetStateAction<EditProfileState>>
) => {
  const [inputValue, setInputValue] = useState("");
  const [citiesList, setCitiesList] = useState<City[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [skipLoading, setSkipLoading] = useState(false);
  const [skipInitialGeo, setSkipInitialGeo] = useState(false);
  const hasInitialized = useRef(false);

  const handleInputChange = useCallback(
    (value: string) => {
      setSkipLoading(false);
      setSkipInitialGeo(false);
      setInputValue(value);

      if (!value.trim()) {
        setInitialValues((prev) => ({
          ...prev,
          latitude: null,
          longitude: null,
          cityName: "",
          cityId: null,
        }));
      }
    },
    [setInitialValues]
  );

  useEffect(() => {
    const initialCityLabel = initialValues.cityName || initialValues.city;
    if (initialCityLabel && !hasInitialized.current) {
      handleInputChange(initialCityLabel);
      setSkipLoading(true);
      hasInitialized.current = true;
    }
  }, [initialValues.cityName, initialValues.city, handleInputChange, setSkipLoading]);

  const handleCitySelect = (city: City) => {
    setInputValue(city.fullName);
    setSkipLoading(true);
    setCitiesList([]);
    setInitialValues((prev) => ({
      ...prev,
      latitude: city.coords.latitude,
      longitude: city.coords.longitude,
      cityName: city.fullName,
      cityId: city.id ?? prev.cityId,
    }));
  };

  const handleUseGeolocation = () => {
    if (!navigator.geolocation) {
      alert("Geolokalizacja nie jest dostepna w tej przegladarce.");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const latitude = position.coords.latitude;
        const longitude = position.coords.longitude;
        setIsLoading(true);
        try {
          const data = await getCurrentLocalization(latitude, longitude);
          setInputValue(data.fullName);
          setInitialValues((prev) => ({
            ...prev,
            latitude,
            longitude,
            cityName: data.fullName,
            cityId: data.id ?? prev.cityId,
          }));
          setSkipInitialGeo(true);
          setCitiesList([]);
        } catch (err) {
          handleApiError(err)
        } finally {
          setIsLoading(false);
        }
      },
      (error) => {
        setIsLoading(false);

        switch (error.code) {
          case error.PERMISSION_DENIED:
            alert("Nie przyznano zgody na lokalizacje.");
            break;
          case error.POSITION_UNAVAILABLE:
            alert("Pozycja niedostepna.");
            break;
          case error.TIMEOUT:
            alert("Przekroczono czas oczekiwania na lokalizacje.");
            break;
          default:
            alert("Wystapil nieznany blad lokalizacji.");
        }
      },
      {
        enableHighAccuracy: false,
        timeout: 10000,
        maximumAge: 0,
      }
    );
  };

  useEffect(() => {
    if (skipLoading || skipInitialGeo) return;
    if (inputValue.length <= 3) {
      setCitiesList([]);
      return;
    }

    const debounce = setTimeout(async () => {
      try {
        setIsLoading(true);
        const data = await getLocalization(inputValue);
        const cities = data.map((city) => ({
          fullName: city.fullName,
          id: city.id,
          coords: city.coordinates,
        }));
        setCitiesList(cities);
      } catch (err) {
        handleApiError(err)
      } finally {
        setIsLoading(false);
      }
    }, 800);

    return () => clearTimeout(debounce);
  }, [inputValue, skipLoading, skipInitialGeo]);

  return {
    inputValue,
    citiesList,
    isLoading,
    handleCitySelect,
    handleUseGeolocation,
    handleInputChange,
  };
};
