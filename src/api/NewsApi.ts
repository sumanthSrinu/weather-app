import axios from "axios";
import {
  NEWS_API_KEY
} from '@env';
// get it from newsapi.org
const BASE_URL = "https://newsapi.org/v2";

export const fetchNews = async (query: string) => {
  try {
    const response = await axios.get(`${BASE_URL}/everything`, {
      params: {
        q: query,
        language: "en",
        pageSize: 10,
        apiKey: NEWS_API_KEY,
      },
    });
    return response.data;
  } catch (error: any) {
    throw new Error(error.message || "Failed to fetch news");
  }
};
