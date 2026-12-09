"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import {
  categoryName,
  currency,
  productMainImage,
  productName,
} from "@/lib/utils";
import type { Product } from "@/lib/types";
import { BagPlusIcon, HeartIcon } from "./Icons";
import { useStore } from "./StoreProvider";
import { useUI } from "./UIProvider";
import Stars from "./Stars";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { lang, t, favorites, toggleFavorite, addToCart, setBuyNowItem } =
    useStore();
  const { setSelectedProduct } = useUI();
  const router = useRouter();
  const fav = favorites.includes(product.id);

  const handleBuyNow = () => {
    setBuyNowItem({ ...product, qty: 1 });
    router.push("/checkout");
  };

  return (
    <article
      onClick={() => setSelectedProduct(product)}
      className="group flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-roselight/80 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-soft"
    >
      <div className="relative aspect-[3/4] overflow-hidden bg-rosepale">
        <Image
          src={productMainImage(product)}
          alt={productName(product, lang)}
          fill
          sizes="(max-width: 1024px) 50vw, 25vw"
          className="object-cover transition duration-700 group-hover:scale-[1.04]"
        />
        <span className="absolute end-2 top-2 z-10 rounded-full bg-rosedark/85 px-2 py-0.5 text-[10px] font-black text-white backdrop-blur sm:end-3 sm:top-3 sm:px-2.5 sm:py-1 sm:text-xs">
          {product.discount}% {t.discount}
        </span>
        <button
          type="button"
          onClick={(event) => {
            event.stopPropagation();
            toggleFavorite(product.id);
          }}
          aria-label={fav ? t.favRemoved : t.favAdded}
          aria-pressed={fav}
          className={`absolute start-2 top-2 z-10 grid h-8 w-8 place-items-center rounded-full shadow-sm backdrop-blur transition sm:start-3 sm:top-3 sm:h-9 sm:w-9 ${
            fav
              ? "bg-rosebrand text-white"
              : "bg-white/90 text-rosedark hover:bg-white"
          }`}
        >
          <HeartIcon filled={fav} className="h-4 w-4 sm:h-[18px] sm:w-[18px]" />
        </button>
      </div>
      <div className="flex flex-1 flex-col p-3 sm:p-4">
        <div className="text-[10px] font-bold text-rosebrand sm:text-xs">
          {categoryName(product.category, lang)}
        </div>
        <h3 className="mt-1 line-clamp-2 min-h-10 text-sm font-extrabold leading-5 text-rosedark sm:min-h-12 sm:text-base sm:leading-6">
          {productName(product, lang)}
        </h3>
        <div className="mt-1.5">
          <Stars rating={product.rating} />
        </div>
        <div className="mt-auto flex flex-wrap items-baseline gap-x-2 pt-2">
          <span className="text-base font-black text-rosebrand sm:text-lg">
            {currency(product.price, lang)}
          </span>
          <span className="text-xs font-bold text-stone-400 line-through">
            {currency(product.oldPrice, lang)}
          </span>
        </div>
        <div className="mt-3 flex gap-2">
          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              handleBuyNow();
            }}
            className="h-9 flex-1 rounded-full bg-rosebrand px-3 text-xs font-black text-white transition hover:bg-rosedark sm:h-10 sm:text-sm"
          >
            {t.buyNow}
          </button>
          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              addToCart(product);
            }}
            aria-label={t.addToCart}
            title={t.addToCart}
            className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-rosebrand/30 text-rosebrand transition hover:bg-rosebrand hover:text-white sm:h-10 sm:w-10"
          >
            <BagPlusIcon className="h-[18px] w-[18px]" />
          </button>
        </div>
      </div>
    </article>
  );
}
