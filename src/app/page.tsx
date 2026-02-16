import Dashboard from "@/components/Dashboard";
import { getMoviesFromUpstream } from "@/lib/server/movies";
import MovieSection from "@/components/MovieSection";

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{ query?: string }>;
}) {

  const params = await searchParams;
  const query = params.query?.trim();

  if (query) {
    try {
      const searchResults = await getMoviesFromUpstream("search", { query });
      return (
        <div>
          <MovieSection title="Search Results" movies={searchResults} />
        </div>
      )
    } catch (err) {
      console.error("Failed to fetch search results", err);
      return <div>Failed to load search results</div>;
    }
  }

  return (<Dashboard />);
}
