import {
  useEffect,
  useRef,
  useState,
  useCallback,
  Dispatch,
  SetStateAction,
} from "react";
import { getCurrentLocalization, getLocalization } from "@/api/localization";
import { useProfileStore } from "@/store/profile/useProfileStore";
import { City } from "@/types";
import { handleApiError } from "@/utils/apiErrorHandler";

interface Props {
  setIsButtonDisabled: Dispatch<SetStateAction<boolean>>;
  token: string | null;
}

export const useLocationLogic = ({ setIsButtonDisabled, token }: Props) => {
  const [inputValue, setInputValue] = useState<string>("");
  const [citiesList, setCitiesList] = useState<City[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [skipLoading, setSkipLoading] = useState<boolean>(false);
  const [skipInitialGeo, setSkipInitialGeo] = useState<boolean>(false);
  const cityId = useProfileStore((state) => state.cityId);
  const latitude = useProfileStore((state) => state.latitude);
  const longitude = useProfileStore((state) => state.longitude);
  const setFields = useProfileStore((state) => state.setFields);
  const cityName = useProfileStore((state) => state.cityName);
  const hasInitialized = useRef(false);

  const handleInputChange = useCallback(
    (value: string) => {
      setSkipLoading(false);
      setSkipInitialGeo(false);
      setInputValue(value);

      if (!value.trim()) {
        setFields({
          cityId: "",
          latitude: null,
          longitude: null,
          cityName: "",
        });
      }
    },
    [setFields],
  );

  useEffect(() => {
    setIsButtonDisabled(false);
    if (!cityId || !latitude || !longitude) setIsButtonDisabled(true);
  }, [cityId, latitude, longitude, setIsButtonDisabled]);

  useEffect(() => {
    if (cityName && !hasInitialized.current) {
      handleInputChange(cityName);
      setSkipLoading(true);
      hasInitialized.current = true;
    }
  }, [cityName, handleInputChange, setSkipLoading]);

  const handleCitySelect = (city: City) => {
    setInputValue(city.fullName);
    setSkipLoading(true);
    setCitiesList([]);
    setFields({
      cityId: city.id,
      latitude: city.coords.latitude,
      longitude: city.coords.longitude,
      cityName: city.fullName,
    });
  };

  const handleUseGeolocation = () => {
    setIsLoading(true);
    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const latitude = position.coords.latitude;
        const longitude = position.coords.longitude;
        try {
          const data = await getCurrentLocalization(latitude, longitude);
          setInputValue(data.fullName);
          setFields({
            cityId: data.id,
            latitude,
            longitude,
            cityName: data.fullName,
          });
          setSkipInitialGeo(true);
          setCitiesList([]);
        } catch (err) {
          handleApiError(err);
        } finally {
          setIsLoading(false);
        }
      },
      (error) => {
        console.error("Błąd geolokalizacji:", error);
        setIsLoading(false);

        switch (error.code) {
          case error.PERMISSION_DENIED:
            alert("Nie przyznano zgody na lokalizację.");
            break;
          case error.POSITION_UNAVAILABLE:
            alert("Pozycja niedostępna.");
            break;
          case error.TIMEOUT:
            alert("Przekroczono czas oczekiwania na lokalizację.");
            break;
          default:
            alert("Wystąpił nieznany błąd lokalizacji.");
        }
      },
      {
        enableHighAccuracy: false,
        timeout: 10000,
        maximumAge: 0,
      },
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
  }, [inputValue, token, skipLoading, skipInitialGeo]);

  return {
    token,
    inputValue,
    citiesList,
    isLoading,
    setSkipLoading,
    handleCitySelect,
    handleUseGeolocation,
    handleInputChange,
    cityId,
    latitude,
    longitude,
    setFields,
  };
};
