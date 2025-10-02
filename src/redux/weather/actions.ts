// src/redux/weather/actions.ts

// Action Types
export const FETCH_WEATHER_REQUEST = 'FETCH_WEATHER_REQUEST';
export const FETCH_WEATHER_SUCCESS = 'FETCH_WEATHER_SUCCESS';
export const FETCH_WEATHER_FAILURE = 'FETCH_WEATHER_FAILURE';

// Action Creators
export const fetchWeatherRequest = (lat: number, lon: number, units: string) => {
  console.log(units, 'units in action');
  return {
    type: FETCH_WEATHER_REQUEST,
    payload: { lat, lon, units },
  };
};

export const fetchWeatherSuccess = (data: any) => {
  return {
    type: FETCH_WEATHER_SUCCESS,
    payload: data,
  };
};

export const fetchWeatherFailure = (error: string) => {
  return {
    type: FETCH_WEATHER_FAILURE,
    payload: error,
  };
};
