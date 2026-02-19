"use client";

import { IProductThumbnail } from "./ProductThumbnail";
import Image from "next/image";
import Link from "next/link";

export interface ICartItem {
  id: number;
  quantity: number;
  totalGrossPrice: number;
  product: IProductThumbnail;
}

export interface ICart {
  id: number;
  createdAt: string;
  updatedAt: string;
  status: string;
  cartGrossPrice: string;
  cartItems: ICartItem[];
}

export default function Cart({
  cart,
  addOrder,
}: {
  cart: ICart;
  addOrder(): void;
}) {
  const cartItems: ICartItem[] = cart.cartItems;

  const renderCartItems = (cartItems: ICartItem[]) => {
    return cartItems.map((cartItem) => {
      const product = cartItem.product;
      return (
        <article
          key={cartItem.id}
          className="cart-item-container flex items-center border-b border-b-gray-300 shadow-xs shadow-gray-200 p-5"
        >
          <Image
            src={product.image || "/Hermes_Icon.png"}
            alt={product.name}
            height={100}
            width={100}
            className="rounded-md shadow-sm shadow-gray-500"
          ></Image>
          <header className="cart-item-name w-65 ml-2">
            <h2>{product.name}</h2>
          </header>
          <div className="cart-item-details flex ml-auto gap-1 font-light">
            <data className="cart-item-quantity">{cartItem.quantity}</data>
            <span className="cart-item-mul-operator" aria-hidden="true">
              x
            </span>
            <data className="cart-item-unit-price">{product.grossPrice}</data>
            <span className="cart-item-equal-operator" aria-hidden="true">
              =
            </span>
            <data className="cart-item-total-price font-semibold">
              {cartItem.totalGrossPrice + " €"}
            </data>
          </div>
        </article>
      );
    });
  };

  return (
    <main className="cart-main w-fit m-auto mt-20">
      <section className="cart-container grid bg-slate-50 rounded-md outline outline-gray-400 shadow-md shadow-gray-600 pb-4">
        <h1 className="text-3xl text-gray-800 font-semibold text-left border-b border-b-gray-300 shadow-xs shadow-gray-400 p-3">
          Cart
        </h1>
        {renderCartItems(cartItems)}
        <div className="cart-total-price-container flex ml-auto pr-5 gap-1 pt-2">
          <span className="cart-total-price-label">Total Price: </span>
          <data className="cart-total-price font-semibold">
            {cart.cartGrossPrice + " €"}
          </data>
        </div>
        <Link
          href="/orders"
          className="bg-yellow-600 w-40 h-fit mt-2 p-2 pl-3 pr-3 text-lg font-light ml-auto  mr-5 rounded-md text-gray-50 border text-center border-yellow-700 hover:cursor-pointer hover:bg-yellow-500 active:bg-yellow-600 transition-colors"
        >
          <p
            className="drop-shadow-sm drop-shadow-gray-800"
            onClick={() => addOrder()}
          >
            Order
          </p>
        </Link>
      </section>
    </main>
  );
}
