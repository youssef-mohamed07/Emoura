"use client";

import Image from "next/image";
import { categories } from "@/lib/data";
import { categoryName } from "@/lib/utils";
import type { CategoryKey } from "@/lib/types";
import { useStore } from "./StoreProvider";

interface CategoriesProps {
  setFilter: (key: CategoryKey | "all") => void;
}

export default function Categories({ setFilter }: CategoriesProps) {
  const { lang, t } = useStore();
  const scrollToProducts = () =>
    setTimeout(
      () =>
        document
          .getElementById("products")
          ?.scrollIntoView({ behavior: "smooth" }),
      80
    );

  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-16 lg:px-8">
      <div className="mb-6 flex items-end justify-between sm:mb-8">
        <div>
          <span className="text-xs font-black text-rosebrand sm:text-sm">
            {t.categoriesEyebrow}
          </span>
          <h2 className="mt-2 text-3xl font-bold text-rosedark sm:text-5xl">
            {t.categoriesTitle}
          </h2>
        </div>
      </div>
      {/* Swipeable row on phones/tablets, one even row of five on desktop */}
      <div className="-mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-2 hide-scroll sm:-mx-6 sm:gap-4 sm:px-6 lg:mx-0 lg:grid lg:grid-cols-5 lg:overflow-visible lg:px-0 lg:pb-0">
        {categories.map((cat) => (
          <button
            key={cat.key}
            type="button"
            onClick={() => {
              setFilter(cat.key);
              scrollToProducts();
            }}
            className="group relative aspect-[3/4] w-[42%] shrink-0 snap-start overflow-hidden rounded-2xl bg-roselight text-start shadow-sm transition hover:-translate-y-1 hover:shadow-soft sm:w-[30%] lg:w-auto"
          >
            <Image
              src={cat.img}
              alt={categoryName(cat.key, lang)}
              fill
              sizes="(max-width: 640px) 45vw, (max-width: 1024px) 30vw, 20vw"
              className="object-cover transition duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-rosedark/85 via-rosedark/10 to-transparent" />
            <div className="absolute bottom-3 end-3 start-3 text-white sm:bottom-4 sm:end-4 sm:start-4">
              <div className="text-sm font-black leading-6 sm:text-base">
                {categoryName(cat.key, lang)}
              </div>
            </div>
          </button>
        ))}
      </div>
    </section>
  );
}
