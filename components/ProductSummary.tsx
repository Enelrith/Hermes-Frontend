"use client";

import Image from "next/image";
import Link from "next/link";
import "@/app/globals.css";
import { useState } from "react";

export interface IProductSummary {
  id: number;
  image: string;
  name: string;
  shortDescription: string;
  grossPrice: number;
  isAvailable: boolean;
  createdAt: string;
}

export default function ProductSummary({
  product,
  onAddToCartAction,
}: {
  product: IProductSummary;
  onAddToCartAction: (quantity: number) => void;
}) {
  const [quantity, setQuantity] = useState<number>(0);
  const handleQuantity = (e: React.MouseEvent<HTMLButtonElement>) => {
    const elementValue = e.currentTarget.value;

    if (elementValue == "+" && quantity < 99) setQuantity(quantity + 1);
    else if (elementValue == "-" && quantity > 0) setQuantity(quantity - 1);
  };

  return (
    <article
      key={product.id}
      className="product-summary-container flex m-auto pl-50 mt-20 gap-10"
    >
      <Image
        src={product.image || "/Hermes_Icon.png"}
        alt={product.name}
        width={700}
        height={700}
        className="product-summary-image rounded-md shadow-sm shadow-gray-800"
      ></Image>
      <div className="product-grid-container flex-col">
        <header className="product-summary-name font-semibold text-4xl">
          <h2>{product.name}</h2>
        </header>
        <main className="product-summary-details">
          <p className="product-summary-short-description overflow-scroll mt-20">
            {product.shortDescription}
          </p>
          <Link
            href={"products/" + product.id + "/description"}
            className="link-hover underline transition-all"
          >
            See Full Description
          </Link>
        </main>
        <footer className="product-summary-footer mt-20">
          <data className="product-summary-price text-2xl font-semibold">
            {product.grossPrice + " €"}
          </data>
          <div className="product-summary-cart-container">
            <button
              className="bg-slate-100 w-4 rounded-xl hover:bg-slate-200 hover:cursor-pointer transition-all"
              value={"-"}
              onClick={(e) => handleQuantity(e)}
            >
              -
            </button>
            <label
              className="product-summary-cart-quantity sr-only"
              htmlFor="quantity"
            >
              Quantity:
            </label>
            <input
              type="text"
              className="bg-slate-100 w-10 rounded-lg ml-1 text-center"
              name="quantity"
              value={quantity}
              min={0}
              max={99}
            ></input>
            <button
              className="bg-slate-100 w-4 rounded-xl hover:bg-slate-200 hover:cursor-pointer ml-1 transition-all"
              value={"+"}
              onClick={(e) => handleQuantity(e)}
            >
              +
            </button>
            <button
              className="bg-yellow-600 ml-10 border border-yellow-800 shadow-sm shadow-gray-800 h-10 p-2 rounded-md text-slate-200 font-semibold hover:cursor-pointer hover:bg-yellow-500 transition-all"
              onClick={() => {
                onAddToCartAction(quantity);
              }}
            >
              Add To Cart
            </button>
          </div>
        </footer>
      </div>
    </article>
  );
}
