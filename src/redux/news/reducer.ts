import { FETCH_NEWS_REQUEST, FETCH_NEWS_SUCCESS, FETCH_NEWS_FAILURE } from "./actions";

const initialState = {
  data: null,
  loading: false,
  error: null,
};

export default function newsReducer(state = initialState, action: any) {
  switch (action.type) {
    case FETCH_NEWS_REQUEST:
      return { ...state, loading: true, error: null };
    case FETCH_NEWS_SUCCESS:
      return { ...state, loading: false, data: action.payload };
    case FETCH_NEWS_FAILURE:
      return { ...state, loading: false, error: action.payload };
    default:
      return state;
  }
}
