"use client";

import ProductSummary, { IProductSummary } from "@/components/ProductSummary";
import { axiosAuth } from "@/lib/axios";
import { getBackendUrl } from "@/lib/utils";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { faCheck, faXmark } from "@fortawesome/free-solid-svg-icons";

function CartFeedback({ responseCode }: { responseCode: number }) {
  return (
    <>
      <FontAwesomeIcon
        icon={responseCode == 201 ? faCheck : faXmark}
        className={
          "product-summary-cart-check bg-slate-200 rounded-xl absolute left-295 bottom-95 p-1 " +
          (responseCode == 201 ? "text-green-700" : "text-red-800")
        }
      />
      <p
        className={
          "absolute left-305 bottom-95 " +
          (responseCode == 201 ? "text-green-700" : "text-red-800")
        }
      >
        {responseCode == 201 ? "Item added to cart" : "An error has occured"}
      </p>
    </>
  );
}

export default function ProductSummaryPage() {
  const params = useParams();
  const [product, setProduct] = useState<IProductSummary>();
  const [cartResponse, setCartResponse] = useState<number>();

  useEffect(() => {
    axiosAuth
      .get(getBackendUrl() + "/products/" + params.id + "/summary")
      .then(function (response) {
        setProduct(response.data);
      })
      .catch(function (error) {
        console.log(error);
      });
  }, [params.id]);

  const addToCart = (quantity: number) => {
    axiosAuth
      .post(getBackendUrl() + "/carts/cart-items/" + params.id, {
        quantity: quantity,
      })
      .then(function (response) {
        setCartResponse(response.status);
      })
      .catch(function (error) {
        setCartResponse(error.response.status);
        console.log(error.response.data.message);
      });
  };

  if (product)
    return (
      <div className="relative w-full">
        <ProductSummary product={product} onAddToCartAction={addToCart} />
        {cartResponse && <CartFeedback responseCode={cartResponse} />}
      </div>
    );
  else return null;
}
