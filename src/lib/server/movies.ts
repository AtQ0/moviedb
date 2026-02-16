import "server-only";
import { MovieDTO } from "../shared/movies";

type TmdbMovieResult = {
  id: number;
  title: string;
  overview: string | null;
  release_date: string | null;
  poster_path: string | null;
  backdrop_path: string | null;
  vote_average: number;
  vote_count: number;
  popularity: number;
  genre_ids: number[];
};

export type TmdbGenre = {
  id: number;
  name: string;
}

type TmdbGenreListResponse = {
  genres: TmdbGenre[];
}

const TMDB_IMAGE_BASE = "https://image.tmdb.org/t/p/w500";
const GENRE_LIST_URL = "https://api.themoviedb.org/3/genre/movie/list";

function mapTmdbToDto(raw: TmdbMovieResult): MovieDTO {
  return {
    id: raw.id,
    title: raw.title,
    overview: raw.overview ?? "",
    releaseDate: raw.release_date ?? null,
    posterUrl: raw.poster_path ? `${TMDB_IMAGE_BASE}${raw.poster_path}` : null,
    backdropUrl: raw.backdrop_path ? `${TMDB_IMAGE_BASE}${raw.backdrop_path}` : null,
    ratingAverage: raw.vote_average,
    ratingCount: raw.vote_count,
    popularity: raw.popularity,
    genreIds: raw.genre_ids,
  };
}

type MovieFeedType = "trending" | "rated" | "playing" | "discover" | "search";

export class HttpError extends Error {
  status: number;
  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

const endpointFor = (type: MovieFeedType): string => {
  switch (type) {
    case "trending":
      return "https://api.themoviedb.org/3/trending/movie/week";
    case "rated":
      return "https://api.themoviedb.org/3/movie/top_rated";
    case "playing":
      return "https://api.themoviedb.org/3/movie/now_playing";
    case "discover":
      return "https://api.themoviedb.org/3/discover/movie";
    case "search":
      return "https://api.themoviedb.org/3/search/movie";
    default: {
      const _exhaustive: never = type;
      return _exhaustive;
    }
  }
};

export function mapStatusToMessage(status: number): string {
  if (status === 404) return "Data not found";
  if (status >= 400 && status < 500) return "Bad request when fetching data";
  if (status >= 500) return "Upstream server error while fetching data";
  return "Failed to fetch data";
}
export async function getMoviesFromUpstream(
  type: MovieFeedType,
  options?: { genreId?: number; query?: string }
): Promise<MovieDTO[]> {

  const genreId = options?.genreId;
  const token = process.env.TMDB_READ_ACCESS_TOKEN;
  if (!token) throw new HttpError(500, "TMDB_READ_ACCESS_TOKEN is missing");

  const url = new URL(endpointFor(type));
  url.searchParams.set("language", "en-US");
  url.searchParams.set("page", "1");

  if (type === "discover" && genreId != null) {
    url.searchParams.set("with_genres", genreId.toString());
  }

  if (type === "search" && options?.query?.trim()) {
    url.searchParams.set("query", options.query.trim());
  }

  let res: Response;

  try {
    res = await fetch(url.toString(), {
      headers: {
        accept: "application/json",
        Authorization: `Bearer ${token}`,
      },
      cache: "no-store",
    });
  } catch (err) {
    console.error("Failed to fetch data from upstream", err);
    throw new HttpError(502, "Network error while fetching upstream data");
  }

  if (!res.ok) {
    throw new HttpError(res.status, mapStatusToMessage(res.status));
  }

  const data = await res.json() as { results: TmdbMovieResult[] };
  return data.results.map(mapTmdbToDto);
}


export async function getGenresFromUpstream(): Promise<TmdbGenre[]> {
  const token = process.env.TMDB_READ_ACCESS_TOKEN;
  if (!token) throw new HttpError(500, "TMDB_READ_ACCESS_TOKEN is missing");

  const url = new URL(GENRE_LIST_URL);
  url.searchParams.set("language", "en-US");

  let res: Response;

  try {
    res = await fetch(url.toString(), {
      headers: {
        accept: "application/json",
        Authorization: `Bearer ${token}`,
      },
      cache: "no-store",
    });
  } catch (err) {
    console.error("Failed to fetch data from upstream", err);
    throw new HttpError(502, "Network error while fetching upstream data");
  }

  if (!res.ok) {
    throw new HttpError(res.status, mapStatusToMessage(res.status));
  }

  const data = await res.json() as TmdbGenreListResponse;
  return data.genres;
}