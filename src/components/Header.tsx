import Link from "next/link"
import SidebarTrigger from "./SidebarTrigger";
import SearchBar from "./SearchBar";

export default function Header() {
    return (
        <header>
            <nav className="flex flex-col gap-4">
                <div className="flex items-center justify-between font-bold relative h-10 min-sm:hidden">
                    <Link href="/">Movies</Link>
                    <SidebarTrigger />
                </div>
                <SearchBar />
            </nav>
        </header>
    );
}