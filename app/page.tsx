"use client";

import Image from "next/image";
import Navbar from "@/app/components/Navbar";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import FadeInSection from "./components/FadeInSection";

export default function Home() {
  return (
    <div className="min-h-screen w-full pb-12 bg-zinc-50 dark:bg-black font-sans">
      <Navbar />
      <main className="pt-28">

        {/* HERO SECTION */}
        <FadeInSection>
          <main
            id="about"
            className="flex min-h-[80vh] w-full max-w-6xl mx-auto flex-col md:flex-row items-center justify-between gap-12 mt-10 px-8"
          >
            {/* TEXT */}
            <div className="flex flex-col items-center md:items-start text-center md:text-left max-w-lg">
              <h1 className="text-4xl md:text-5xl font-bold text-black leading-tight">
                Simple & Tasty Recipes
              </h1>

              <p className="mt-4 text-lg text-gray-600 dark:text-gray-300">
                Temukan berbagai resep lezat & mudah dibuat. AROMA menghadirkan
                pilihan makanan sehat, praktis, dan cocok untuk masak sehari-hari.
              </p>

              <a
                href="#recipes"
                className="mt-6 bg-black hover:bg-gray-700 text-white px-8 py-3 rounded-full transition"
              >
                Get Started
              </a>
            </div>

            {/* HERO IMAGE */}
            <div className="flex justify-center w-full">
              <Image
                src="/hero-food.png"
                alt="Food Hero"
                width={450}
                height={450}
                className="rounded-3xl shadow-xl"
                priority
              />
            </div>
          </main>
        </FadeInSection>


        <FadeInSection>
          <section
            id="recipes"
            className="w-full max-w-6xl mx-auto px-8 pt-32 pb-20"
          >
            <h2 className="text-3xl font-bold text-center text-black mb-10">
              Our Best Recipes
            </h2>

            <Swiper
              modules={[Pagination, Autoplay]}
              spaceBetween={20}
              slidesPerView={1}
              loop={true}
              autoplay={{
                delay: 2000,
                disableOnInteraction: false,
              }}
              pagination={{ clickable: true }}
              breakpoints={{
                640: { slidesPerView: 2 },
                1024: { slidesPerView: 3 },
              }}
            >
              {/* CARD 1 */}
              <SwiperSlide>
                <div className="bg-white dark:bg-zinc-900 pb-10 rounded-xl shadow-md hover:shadow-xl transition p-4">
                  <Image
                    src="/food1.jpg"
                    alt="Food 1"
                    width={350}
                    height={220}
                    className="rounded-xl mb-4"
                  />
                  <h3 className="text-xl font-semibold dark:text-gray-100 text-gray-800">
                    Spicy Chicken Bowl
                  </h3>
                  <p className="text-gray-500 text-sm mt-2">
                    30 mins • Medium • 2 persons
                  </p>
                </div>
              </SwiperSlide>

              {/* CARD 2 */}
              <SwiperSlide>
                <div className="bg-white dark:bg-zinc-900 pb-10 rounded-xl shadow-md hover:shadow-xl transition p-4">
                  <Image
                    src="/food2.jpg"
                    alt="Food 2"
                    width={350}
                    height={220}
                    className="rounded-xl mb-4"
                  />
                  <h3 className="text-xl font-semibold dark:text-gray-100 text-gray-800">
                    Creamy Pasta
                  </h3>
                  <p className="text-gray-500 text-sm mt-2">
                    20 mins • Easy • 1 person
                  </p>
                </div>
              </SwiperSlide>

              {/* CARD 3 */}
              <SwiperSlide>
                <div className="bg-white dark:bg-zinc-900 pb-10 rounded-xl shadow-md hover:shadow-xl transition p-4">
                  <Image
                    src="/food3.jpg"
                    alt="Food 3"
                    width={350}
                    height={220}
                    className="rounded-xl mb-4"
                  />
                  <h3 className="text-xl font-semibold dark:text-gray-100 text-gray-800">
                    Fresh Vegetable Salad
                  </h3>
                  <p className="text-gray-500 text-sm mt-2">
                    15 mins • Easy • 2 persons
                  </p>
                </div>
              </SwiperSlide>

              {/* CARD 4 */}
              <SwiperSlide>
                <div className="bg-white dark:bg-zinc-900 pb-10 rounded-xl shadow-md hover:shadow-xl transition p-4">
                  <Image
                    src="/food4.jpg"
                    alt="Food 4"
                    width={350}
                    height={220}
                    className="rounded-xl mb-4"
                  />
                  <h3 className="text-xl font-semibold dark:text-gray-100 text-gray-800">
                    Beef Teriyaki Bowl
                  </h3>
                  <p className="text-gray-500 text-sm mt-2">
                    40 mins • Medium • 2 persons
                  </p>
                </div>
              </SwiperSlide>
            </Swiper>
          </section>
        </FadeInSection>

 
        <FadeInSection>
          <footer className="w-full bg-white dark:bg-zinc-900 py-20 px-8 mt-20">
            {/* TOP TEXT */}
            <div className="text-center max-w-2xl mx-auto mb-10">
              <h2 className="text-3xl font-bold text-gray-800 dark:text-gray-100">
                Easy recipes will send to your inbox
              </h2>

              <p className="text-gray-500 mt-2">
                Get weekly updates on the newest delicious recipes.
              </p>
            </div>

            {/* SUBSCRIBE BOX */}
            <div className="flex flex-col sm:flex-row justify-center items-center gap-4 max-w-xl mx-auto mb-20">
              <input
                type="email"
                placeholder="your email address"
                className="w-full sm:w-2/3 px-5 py-3 rounded-full border border-gray-300 dark:border-zinc-700 dark:bg-zinc-800 focus:outline-none"
              />

              <button className="px-8 py-3 rounded-full bg-black hover:bg-gray-500 text-white transition">
                Subscribe
              </button>
            </div>

            {/* BOTTOM GRID LINKS */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-10 max-w-5xl mx-auto text-center sm:text-left">
              {/* COLUMN 1 */}
              <div>
                <h3 className="font-semibold mb-3 dark:text-gray-100">Get Cooking</h3>
                <ul className="space-y-2 text-gray-500 dark:text-gray-400">
                  <li>Easy Asian Takeout</li>
                  <li>Recipe Gallery</li>
                  <li>Ingredients Guide</li>
                  <li>Weekly Meal Plans</li>
                  <li>Pantry Tips</li>
                  <li>Conversion Tool</li>
                </ul>
              </div>

              {/* COLUMN 2 */}
              <div>
                <h3 className="font-semibold mb-3 dark:text-gray-100">Information</h3>
                <ul className="space-y-2 text-gray-500 dark:text-gray-400">
                  <li>About</li>
                  <li>Disclosure</li>
                  <li>Privacy Policy</li>
                  <li>Giveaway Rules</li>
                  <li>Contest</li>
                </ul>
              </div>

              {/* COLUMN 3 */}
              <div>
                <h3 className="font-semibold mb-3 dark:text-gray-100">Follow Us</h3>
                <ul className="space-y-2 text-gray-500 dark:text-gray-400">
                  <li>Instagram</li>
                  <li>Facebook</li>
                  <li>Pinterest</li>
                  <li>Youtube</li>
                  <li>Twitter</li>
                </ul>
              </div>
            </div>
          </footer>
        </FadeInSection>
        </main>
        </div>
  );
}
