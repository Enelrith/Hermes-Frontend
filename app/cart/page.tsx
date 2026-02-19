"use client";

import Cart from "@/components/Cart";
import { ICart } from "@/components/Cart";
import { axiosAuth } from "@/lib/axios";
import { getBackendUrl } from "@/lib/utils";
import { useState, useEffect } from "react";

export interface IOrderAddress {
  deliveryStreet: string;
  deliveryCity: string;
  deliveryStateProvince: string;
  deliveryCountry: string;
  deliveryPostalCode: string;
  paymentMethod: string;
}

function createAddress(): IOrderAddress {
  const address: IOrderAddress = {
    deliveryStreet: "Kolok 16",
    deliveryCity: "Athens",
    deliveryStateProvince: "Kypseli",
    deliveryCountry: "Greece",
    deliveryPostalCode: "12345",
    paymentMethod: "CREDIT",
  };

  return address;
}

export default function CartPage() {
  const [cart, setCart] = useState<ICart>();
  const address: IOrderAddress = createAddress();

  useEffect(() => {
    axiosAuth
      .get(getBackendUrl() + "/carts")
      .then(function (response) {
        console.log(response.data);
        setCart(response.data);
      })
      .catch(function (error) {
        const errorMessage = error.response
          ? error.response.data.message
          : error.message;
        console.log(errorMessage);
      });
  }, []);

  async function addOrder() {
    axiosAuth
      .post(getBackendUrl() + "/orders", {
        deliveryStreet: address.deliveryStreet,
        deliveryCity: address.deliveryCity,
        deliveryStateProvince: address.deliveryStateProvince,
        deliveryCountry: address.deliveryCountry,
        deliveryPostalCode: address.deliveryPostalCode,
        paymentMethod: address.paymentMethod,
      })
      .then(function (response) {
        console.log(response.data);
        window.location.href = response.data.successUrl;
      })
      .catch(function (error) {
        console.log(error.response.data.message);
      });
  }

  return cart && <Cart cart={cart} addOrder={addOrder} />;
}
