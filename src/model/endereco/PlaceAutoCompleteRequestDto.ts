export interface PlaceAutoCompleteRequestDto {
  input: string;
  sessionToken: string;
  locationBias: LocationBias;
}

export interface LocationBias {
  radius: number;
  center: Center;
}

export interface Center {
  lat: number;
  lng: number;
}
