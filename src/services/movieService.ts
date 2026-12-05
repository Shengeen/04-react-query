import axios from "axios";
import type { Movie } from "../types/movie";

interface TMDBResponse {
  page: number;
  results: Movie[];
  total_pages: number;
  total_results: number;
}

const tmdbApi = axios.create({
  baseURL: "https://api.themoviedb.org/3",
  headers: {
    Authorization: `Bearer ${import.meta.env.VITE_TMDB_TOKEN}`,
    accept: "application/json",
  },
});

export const fetchMovies = async (
  query: string,
  page: number,
): Promise<TMDBResponse> => {
  const response = await tmdbApi.get<TMDBResponse>("/search/movie", {
    params: { query, page },
  });

  return response.data;
};
