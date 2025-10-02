import { call, put, takeLatest } from "redux-saga/effects";
import { fetchNewsRequest, fetchNewsSuccess, fetchNewsFailure, FETCH_NEWS_REQUEST } from "./actions";
import { fetchNews } from "../../api/NewsApi";

function* handleFetchNews(action: ReturnType<typeof fetchNewsRequest>) {
  try {
    const newsData = yield call(fetchNews, action.payload);
    yield put(fetchNewsSuccess(newsData));
  } catch (error: any) {
    yield put(fetchNewsFailure(error.message));
  }
}

export default function* newsSaga() {
  yield takeLatest(FETCH_NEWS_REQUEST, handleFetchNews);
}
