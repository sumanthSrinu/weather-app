// src/redux/rootSaga.ts
import { all } from "redux-saga/effects";
import weatherSaga from "./weather/saga"; // ✅ default import
import newsSaga from "./news/saga";

export default function* rootSaga() {
  yield all([weatherSaga(), newsSaga()]);
}
