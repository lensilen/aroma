"use client";

import Image from "next/image";
import Link from "next/link";
import { useBookmark } from "@/app/context/BookmarkContext";
import Navbar from "@/app/components/Navbar";

export default function BookmarkPage() {
  const { bookmarks, removeBookmark } = useBookmark();

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-black pb-20">
      <Navbar hideSearch={true} />

      <div className="pt-28 max-w-5xl mx-auto px-6">

        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300 mb-6">
          <Link href="/" className="hover:underline">
            Beranda
          </Link>
          <span className="text-gray-400">&lt;</span>
          <span className="font-semibold text-gray-800 dark:text-gray-100">
            Bookmark
          </span>
        </div>

        {/* Title */}
        <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-8">
          Saved Recipes
        </h1>

        {/* Empty state */}
        {bookmarks.length === 0 && (
          <p className="text-gray-500 text-lg">
            You have no saved recipes yet.
          </p>
        )}

        {/* Bookmarked List */}
        <div className="space-y-6">
          {bookmarks.map((item) => (
            <div
              key={item.id}
              className="flex bg-white dark:bg-zinc-900 rounded-xl shadow-md hover:shadow-lg transition p-4 gap-4 items-center"
            >
              {/* IMAGE */}
              <Image
                src={item.image}
                alt={item.title}
                width={140}
                height={100}
                className="rounded-lg object-cover"
              />

              {/* TEXT */}
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                  {item.title}
                </h3>

                <div className="flex gap-3 mt-3">
                  <Link
                    href={`/recipes/${item.id}`}
                    className="text-sm px-4 py-2 bg-black text-white rounded-full hover:bg-gray-700 transition"
                  >
                    View Recipe
                  </Link>

                  <button
                    onClick={() => removeBookmark(item.id)}
                    className="text-sm px-4 py-2 bg-red-600 text-white rounded-full hover:bg-red-700 transition"
                  >
                    Remove
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
