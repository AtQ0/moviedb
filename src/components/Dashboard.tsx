import { getMoviesFromUpstream } from "@/lib/server/movies";
import MovieSection from "./MovieSection";

export default async function Dashboard() {
  let trendingMovies;
  let topRatedMovie;
  let nowPlayingMovies;

  try {
    trendingMovies = await getMoviesFromUpstream("trending");
    topRatedMovie = await getMoviesFromUpstream("rated");
    nowPlayingMovies = await getMoviesFromUpstream("playing");
  } catch (err) {
    console.error("Failed to fetch movies data", err);
    return <div>Failed to load movies data</div>;
  }


  return (
    <div className="flex flex-col">
      <MovieSection title="Trending" movies={trendingMovies} limit={2} type="backdrop" />
      <MovieSection title="Now Playing" movies={nowPlayingMovies} limit={5} />
      <MovieSection title="Top Rated" movies={topRatedMovie} limit={5} />
    </div>);
}
