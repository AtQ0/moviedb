"use client";
import { useRouter, useSearchParams } from "next/navigation";
import { Button } from "./ui/button";

export default function GenreFilterButtons({ genres }: { genres: { id: number; name: string }[] }) {
    const router = useRouter();
    const searchParams = useSearchParams();
    const selectedId = searchParams.get("with_genres");

    return (
        <div className="grid grid-cols-3 gap-2 mt-4 min-[500px]:grid-cols-[repeat(auto-fill,minmax(130px,1fr))]">
            {genres.map((genre) => (
                <Button
                    key={genre.id}
                    type="button"
                    onClick={() => {
                        if (searchParams.get("with_genres") === String(genre.id)) {
                            router.push("/discover");
                        } else {
                            router.push(`/discover?with_genres=${genre.id}`);
                        }
                    }}
                    className={`cursor-pointer w-full h-[42px] max-w-[150px] min-[500px]:flex-1 min-[500px]:min-w-0 text-xs ${selectedId === String(genre.id) ? "!bg-white !text-black" : ""}`}
                >
                    {genre.name}
                </Button>
            ))}
        </div>
    );
}