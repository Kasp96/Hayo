export interface Coordinates {
  latitude: number;
  longitude: number;
}

export interface City {
  fullName: string;
  id: string;
  coords: Coordinates;
}

export interface GetLocalizationResponse {
  id: string;
  cityName: string;
  administrativeName: string;
  fullName: string;
  coordinates: Coordinates;
}

export interface GetCurrentLocalizationResponse {
  id: string;
  fullName: string;
  cityName: string;
  administrativeName: string;
}
