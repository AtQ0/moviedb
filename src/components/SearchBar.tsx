"use client";

import { SearchIcon } from "lucide-react";
import { Input } from "./ui/input";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useRef } from "react";

export default function SearchBar() {
    const router = useRouter();
    const pathname = usePathname();
    const searchParams = useSearchParams();
    const inputRef = useRef<HTMLInputElement>(null);


    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const value = inputRef.current?.value.trim() ?? "";
        if (value === "") {
            router.push(pathname);
        } else {
            router.push(`${pathname}?query=${encodeURIComponent(value)}`);
        }
        inputRef.current!.value = "";

    }

    return (
        <form onSubmit={handleSubmit} className="flex items-center bg-gray-50 rounded-full pl-0.5 relative min-sm:max-w-[385px]">
            <SearchIcon className="absolute left-2 pointer-events-none text-gray-600" />
            <Input
                ref={inputRef}
                name="q"
                defaultValue={searchParams.get("query") ?? ""}
                className="rounded-full shadow-none border-0 bg-gray-50 pl-8 text-gray-600" placeholder="Search movie titles" />
        </form>
    );
}