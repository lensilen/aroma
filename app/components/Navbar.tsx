"use client";

import Image from "next/image";
import Link from "next/link";
import { useBookmark } from "@/app/context/BookmarkContext";

type NavbarProps = {
  search?: string;
  setSearch?: (value: string) => void;
  hideSearch?: boolean; 
};

export default function Navbar({ search = "", setSearch, hideSearch = false }: NavbarProps) {
  const { bookmarks } = useBookmark();

  return (
    <nav className="w-full bg-white dark:bg-black border-b border-zinc-200 dark:border-zinc-800 p-4 fixed top-0 left-0 z-50">
      <div className="w-full max-w-6xl mx-auto flex items-center justify-between px-4">

        {/* LOGO */}
        <Link href="/" className="flex items-center">
          <Image
            src="/logo-aroma.png"
            alt="Aroma Logo"
            width={130}
            height={40}
            className="object-contain"
          />
        </Link>

        {/* RIGHT SIDE */}
        <div className="flex items-center gap-6 text-black dark:text-white">

          {/* SEARCH BAR (optional) */}
          {!hideSearch && (
            <input
              type="text"
              placeholder="Search recipes..."
              className="px-4 py-2 rounded-full border border-gray-300 dark:border-zinc-700 
                         dark:bg-zinc-800 text-sm focus:outline-none w-40 sm:w-52"
              value={search}
              onChange={(e) => setSearch && setSearch(e.target.value)}
            />
          )}

          {/* BOOKMARK */}
          <Link href="/bookmark" className="hover:opacity-70 flex items-center gap-1">
            Bookmark
            <span className="text-xs bg-black dark:bg-white dark:text-black text-white px-2 py-0.5 rounded-full">
              {bookmarks.length}
            </span>
          </Link>

          {/* RECIPES */}
          <Link href="/recipes" className="hover:opacity-70">
            Recipes
          </Link>

          {/* LOGIN */}
          <Link href="/login" className="hover:opacity-70">
            Log In
          </Link>

        </div>
      </div>
    </nav>
  );
}
