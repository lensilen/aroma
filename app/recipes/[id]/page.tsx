"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import FadeInSection from "@/app/components/FadeInSection";
import Navbar from "@/app/components/Navbar";
import { useBookmark } from "@/app/context/BookmarkContext";

export default function RecipeDetailPage() {
  const [liked, setLiked] = useState(false);
  const [activeTab, setActiveTab] = useState("ingredients");
  const [activeStep, setActiveStep] = useState<number | null>(null);

  const { addBookmark, removeBookmark, isBookmarked } = useBookmark();
  const bookmarked = isBookmarked(1); // nanti pakai dynamic id

  const toggleBookmark = () => {
    if (bookmarked) removeBookmark(1);
    else addBookmark({ id: 1, title: "Chicken Curry", image: "/food1.jpg" });
  };

  return (
    <div className="min-h-screen w-full bg-zinc-50 dark:bg-black pb-20">
      <Navbar hideSearch={true} />
      <div className="pt-28 px-6">

        {/* BREADCRUMB */}
        <FadeInSection>
          <div className="max-w-5xl mx-auto flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300 mb-4">
            <Link href="/" className="hover:underline">
              Beranda
            </Link>
            <span>&lt;</span>
            <Link href="/recipes" className="hover:underline">
              Resep Masakan
            </Link>
            <span>&lt;</span>
            <span className="font-semibold">Chicken Curry</span>
          </div>
        </FadeInSection>

        {/* IMAGE + BOOKMARK */}
        <FadeInSection>
          <div className="relative w-fit mx-auto">
            <Image
              src="/food1.jpg"
              alt="Recipe"
              width={420}
              height={300}
              className="rounded-2xl shadow-md object-cover"
            />

            <button
              onClick={toggleBookmark}
              className="absolute top-3 right-3 p-2 bg-white dark:bg-zinc-900 rounded-full shadow hover:scale-105 transition"
            >
              {bookmarked ? (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="black"
                  viewBox="0 0 24 24"
                  className="w-6 h-6"
                >
                  <path d="M6 2a2 2 0 0 0-2 2v18l8-5.06L20 22V4a2 2 0 0 0-2-2H6z" />
                </svg>
              ) : (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  stroke="black"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                  className="w-6 h-6"
                >
                  <path d="M6 2h12a2 2 0 0 1 2 2v18l-8-5-8 5V4a2 2 0 0 1 2-2z" />
                </svg>
              )}
            </button>
          </div>
        </FadeInSection>

        {/* TITLE + INFO */}
        <FadeInSection>
          <div className="text-center mt-6">
            <h1 className="text-3xl font-bold">Chicken Curry</h1>

            <div className="flex justify-center gap-6 text-gray-600 dark:text-gray-400 text-sm mt-2">
              <span>2 servings</span>
              <span>45 minutes</span>
              <span>425 calories</span>
            </div>
          </div>
        </FadeInSection>

        {/* TABS */}
        <FadeInSection>
          <div className="flex justify-center gap-3 mt-10 mb-6">
            <button
              onClick={() => setActiveTab("ingredients")}
              className={`px-4 py-2 rounded-full ${
                activeTab === "ingredients"
                  ? "bg-black text-white"
                  : "bg-gray-200 dark:bg-zinc-800 dark:text-gray-300"
              }`}
            >
              Ingredients
            </button>

            <button
              onClick={() => setActiveTab("directions")}
              className={`px-4 py-2 rounded-full ${
                activeTab === "directions"
                  ? "bg-black text-white"
                  : "bg-gray-200 dark:bg-zinc-800 dark:text-gray-300"
              }`}
            >
              Directions
            </button>
          </div>
        </FadeInSection>

        {/* INGREDIENTS */}
        {activeTab === "ingredients" && (
          <FadeInSection>
            <div className="max-w-md mx-auto bg-white dark:bg-zinc-900 rounded-xl shadow-md p-6">
              <div className="flex justify-between mb-3">
                <span>Chicken breasts</span>
                <span>16 oz</span>
              </div>
              <div className="flex justify-between mb-3">
                <span>Basmati rice</span>
                <span>1 cup</span>
              </div>
              <div className="flex justify-between mb-3">
                <span>Olive oil</span>
                <span>2 tbsp</span>
              </div>
              <div className="flex justify-between mb-3">
                <span>Garlic</span>
                <span>2 cloves</span>
              </div>
              <div className="flex justify-between">
                <span>Canned tomatoes</span>
                <span>8 oz</span>
              </div>
            </div>
          </FadeInSection>
        )}

        {/* DIRECTIONS */}
        {activeTab === "directions" && (
          <FadeInSection>
            <div className="max-w-xl mx-auto space-y-6">
              {[
                "Heat olive oil, cook chicken.",
                "Add tomatoes and garlic, simmer 14 minutes.",
                "Serve warm with rice or naan.",
              ].map((text, i) => (
                <div
                  key={i}
                  onClick={() => setActiveStep(activeStep === i ? null : i)}
                  className={`p-4 rounded-xl transition-all cursor-pointer hover:bg-white dark:hover:bg-zinc-900 ${
                    activeStep === i
                      ? "scale-[1.03] shadow-lg bg-white dark:bg-zinc-900"
                      : ""
                  }`}
                >
                  <h2 className="font-semibold text-xl mb-1">Step {i + 1}</h2>
                  <p>{text}</p>
                </div>
              ))}
            </div>
          </FadeInSection>
        )}

        {/* RECOMMENDED */}
        <FadeInSection>
          <div className="max-w-6xl mx-auto mt-16">
            <h2 className="text-2xl font-bold mb-6">Recommended Recipes</h2>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
              {[1, 2, 3, 4].map((id) => (
                <Link key={id} href={`/recipes/${id}`}>
                  <div className="bg-white dark:bg-zinc-900 rounded-xl shadow-md hover:shadow-xl transition p-3 cursor-pointer">
                    <Image
                      src={`/food${(id % 4) + 1}.jpg`}
                      alt="recommended"
                      width={300}
                      height={200}
                      className="rounded-lg object-cover h-32 w-full mb-3"
                    />
                    <h3 className="text-sm font-semibold">
                      Sample Recipe {id}
                    </h3>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                      20 mins • Easy
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </FadeInSection>
      </div>
    </div>
  );
}
