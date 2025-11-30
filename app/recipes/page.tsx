"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import Navbar from "@/app/components/Navbar";
import FadeInSection from "@/app/components/FadeInSection";

const recipesData = Array.from({ length: 32 }).map((_, i) => ({
  id: i + 1,
  title: `Recipe ${i + 1}`,
  time: `${10 + (i % 5) * 5} mins`,
  level: ["Easy", "Medium", "Hard"][i % 3],
  image: `/food${(i % 4) + 1}.jpg`,
}));

export default function RecipesPage() {
  const [search, setSearch] = useState("");

  const filtered = recipesData.filter((r) =>
    r.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen w-full bg-zinc-50 dark:bg-black pb-20">

      {/* NAVBAR */}
      <Navbar search={search} setSearch={setSearch} />

      <div className="pt-28 max-w-6xl mx-auto px-6">

        {/* BREADCRUMB */}
        <FadeInSection>
          <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300 mb-6">
            <Link href="/" className="hover:underline">
              Beranda
            </Link>

            <span className="text-gray-500">&lt;</span>

            <span className="font-semibold text-gray-800 dark:text-gray-100">
              Resep Masakan
            </span>
          </div>
        </FadeInSection>

        {/* TITLE */}
        <FadeInSection>
          <h1 className="text-3xl font-bold text-gray-800 dark:text-gray-100 mb-1">
            Resep Masakan
          </h1>

          <p className="text-gray-600 dark:text-gray-400 mb-10">
            Temukan berbagai resep masakan lezat untuk sehari-hari.
          </p>
        </FadeInSection>

        {/* GRID RECIPE CARDS */}
        <FadeInSection>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
            {filtered.map((recipe) => (
              <Link href={`/recipes/${recipe.id}`} key={recipe.id}>
                <div className="bg-white dark:bg-zinc-900 rounded-xl shadow-md hover:shadow-xl transition p-3 cursor-pointer">
                  
                  <Image
                    src={recipe.image}
                    alt={recipe.title}
                    width={300}
                    height={200}
                    className="rounded-lg mb-3 object-cover h-36 w-full"
                  />

                  <h3 className="text-base font-semibold text-gray-800 dark:text-gray-100">
                    {recipe.title}
                  </h3>

                  <p className="text-gray-500 dark:text-gray-400 text-xs mt-1">
                    {recipe.time} • {recipe.level}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </FadeInSection>

      </div>
    </div>
  );
}
