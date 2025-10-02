// src/redux/settings/reducer.ts
import { SET_UNITS, TOGGLE_CATEGORY, LOAD_SETTINGS } from "./actions";

export type SettingsState = {
  units: "metric" | "imperial"; // metric = Celsius, imperial = Fahrenheit
  categories: string[]; // selected news categories
};

const initialState: SettingsState = {
  units: "metric",
  categories: ["technology", "business"], // default categories
};

export default function settingsReducer(state = initialState, action: any): SettingsState {
  switch (action.type) {
    case LOAD_SETTINGS:
      return { ...state, ...(action.payload || {}) };
    case SET_UNITS:
      return { ...state, units: action.payload };
    case TOGGLE_CATEGORY:
   
      return {
        ...state,
        categories: action.payload,
        
      };
    default:
      return state;
  }
}
