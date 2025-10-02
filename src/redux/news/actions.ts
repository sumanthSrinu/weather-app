export const FETCH_NEWS_REQUEST = "FETCH_NEWS_REQUEST";
export const FETCH_NEWS_SUCCESS = "FETCH_NEWS_SUCCESS";
export const FETCH_NEWS_FAILURE = "FETCH_NEWS_FAILURE";

export const fetchNewsRequest = (query: string) => ({
  type: FETCH_NEWS_REQUEST,
  payload: query,
});

export const fetchNewsSuccess = (data: any) => ({
  type: FETCH_NEWS_SUCCESS,
  payload: data,
});

export const fetchNewsFailure = (error: string) => ({
  type: FETCH_NEWS_FAILURE,
  payload: error,
});
