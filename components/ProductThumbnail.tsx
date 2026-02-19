"use client";

import { getFrontendUrl } from "@/lib/utils";
import Image from "next/image";
import Link from "next/link";
import "../app/globals.css";

export interface IProductThumbnail {
  id: number;
  image: string;
  name: string;
  grossPrice: number;
}

export default function ProductThumbnail({
  product,
}: {
  product: IProductThumbnail | null;
}) {
  if (!product) return;

  return (
    <article className="product-thumbnail-card bg-slate-50 w-75 h-auto mt-10 rounded-md border border-slate-400 p-1 shadow-md shadow-slate-700">
      <Link href={getFrontendUrl() + "/products/" + product.id + "/summary"}>
        <Image
          title={product.name}
          src={product.image || "/Hermes_Icon.png"}
          width={200}
          height={200}
          alt={product.name}
          className="product-thumbnail-image h-auto w-full rounded-t-md"
        ></Image>
      </Link>
      <ul className="">
        <li>
          <Link
            href={getFrontendUrl() + "/products/" + product.id + "/summary"}
          >
            <h2
              className="product-thumbnail-name font-semibold text-xl line-clamp-1"
              title={product.name}
            >
              {product.name}
            </h2>
          </Link>
        </li>
        <li className="mt-9">
          <data className="product-thumbnail-price text-xl text-gray-900 tabular-nums mt-auto">
            {product.grossPrice + " €"}
          </data>
        </li>
      </ul>
    </article>
  );
}
