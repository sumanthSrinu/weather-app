// src/redux/settings/actions.ts
export const SET_UNITS = "settings/SET_UNITS";
export const TOGGLE_CATEGORY = "settings/TOGGLE_CATEGORY";
export const LOAD_SETTINGS = "settings/LOAD_SETTINGS";

export const setUnits = (units: "metric" | "imperial") => ({
  type: SET_UNITS,
  payload: units,
});

export const toggleCategory = (category: string[]) => ({
  type: TOGGLE_CATEGORY,
  payload: category,
});

export const loadSettings = (settings: any) => ({
  type: LOAD_SETTINGS,
  payload: settings,
});
