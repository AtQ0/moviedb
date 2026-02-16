import { getGenresFromUpstream, getMoviesFromUpstream } from "@/lib/server/movies";
import MovieSection from "@/components/MovieSection";


const DISCOVER_GENRE_NAMES = [
    "Action",
    "Science Fiction",
    "Adventure",
    "Fantasy",
    "War",
    "Animation",
    "Drama",
    "Horror",
];

export default async function DiscoverPage({
    searchParams,
}: {
    searchParams: Promise<{ with_genres?: string; query?: string }>
}) {

    const params = await searchParams;
    const genreId = params.with_genres ? Number(params.with_genres) : undefined;
    const query = params.query?.trim();

    let movies;
    let allGenres;

    try {
        if (query) {
            movies = await getMoviesFromUpstream("search", { query });
        } else {
            movies = await getMoviesFromUpstream("discover", { genreId });
        }
        allGenres = await getGenresFromUpstream();

        const filterGenres = allGenres.filter((genre) =>
            DISCOVER_GENRE_NAMES.includes(genre.name)
        );

        return (
            <div>

                <MovieSection
                    title="Discover"
                    movies={movies}
                    showGenreFilters
                    genres={filterGenres}
                />
            </div>
        );


    } catch (err) {
        console.error("Failed to fetch discover movies", err);
        return <div>Failed to load movies.</div>;
    }
}