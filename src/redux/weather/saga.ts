import { call, put, takeLatest } from "redux-saga/effects";

import {
  FETCH_WEATHER_REQUEST,
  fetchWeatherSuccess,
  fetchWeatherFailure,
} from "./actions";
import { fetchForecast, fetchWeather } from "../../api/WeatherApi";

function* handleFetchWeather(action: ReturnType<typeof fetchWeatherRequest>) {
  try {
    const { lat, lon, units } = action.payload;
    console.log(units, 'units')
    const weather = yield call(fetchWeather, lat, lon, units);
    const forecast = yield call(fetchForecast, lat, lon, units);
    yield put(fetchWeatherSuccess({ weather, forecast }));
  } catch (error: any) {
    yield put(fetchWeatherFailure(error.message));
  }
}

export default function* weatherSaga() {
  yield takeLatest(FETCH_WEATHER_REQUEST, handleFetchWeather); // ✅ use string type
}
