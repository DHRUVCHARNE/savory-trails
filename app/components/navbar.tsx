"use client"
import Link from 'next/link';
import { useContext } from 'react';
import { GlobalContext } from '../context';
import { useRouter, usePathname } from "next/navigation";

export default function Navbar() {

    const context = useContext(GlobalContext);

    if (!context) {
        throw new Error("Navbar must be used inside GlobalState provider");
    }
     const router = useRouter();
  const pathname = usePathname();
  function onSearchSubmit(e: React.FormEvent<HTMLFormElement>) {
    // If NOT on home, go to home first
    if (pathname !== "/") {
      router.push("/");
    }

    // Always perform search
    handleSubmit(e);
  }
    const { searchParams, setSearchParams, handleSubmit,loading } = context;
    return (
        <div>
            <nav className="flex justify-between items-center py-8 container mx-auto flex-col lg:flex-row gap-5 lg:gap-0 ">
                <h2 className="text-2xl font-semibold tracking-wide text-blue-100">
                    🌍🍽️ Savory Trails
                </h2>

                <form onSubmit={onSearchSubmit}>
                    <input type="text"
                        name="search"
                        placeholder="Enter Recipe..."
                        className="bg-gray-300 p-3 px-8 rounded-full outline-none lg:w-96 shadow-lg shadow-blue-400 focus:shadow-blue-300
                        text-indigo-700 text-shadow-2xs font-semibold transition"
                        value={searchParams}
                        onChange={(event) => setSearchParams(event.target.value)}
                    />
                    <button
                        type="submit"
                        className="px-6 py-3 rounded-full bg-indigo-600 text-white
                     font-semibold shadow-md hover:bg-indigo-700
                     transition active:scale-95"
                     disabled={!searchParams}

                    > {loading ? "Searching..." : "Search"}</button>
                </form>
                <ul
                    className="flex gap-5"
                >
                    <li>
                        <Link href="/"
                            className="text-gray-200 hover:text-indigo-500 duration-400"
                        >Home</Link>
                    </li>
                    <li>
                        <Link href="/favorites"
                            className="text-gray-200 hover:text-indigo-500 duration-400"
                        >Favorites</Link>
                    </li>
                </ul>
            </nav>
        </div>
    )
}