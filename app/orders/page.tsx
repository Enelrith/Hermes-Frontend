"use client";

import Order, { IOrder } from "@/components/Order";
import { axiosAuth } from "@/lib/axios";
import { getBackendUrl } from "@/lib/utils";
import { useEffect, useState } from "react";

export default function OrderPage() {
  const [orders, setOrders] = useState<IOrder[]>();

  useEffect(() => {
    axiosAuth
      .get(getBackendUrl() + "/orders")
      .then(function (response) {
        setOrders(response.data);
      })
      .catch(function (error) {
        console.log(error);
      });
  }, []);

  return orders && <Order orders={orders} />;
}
