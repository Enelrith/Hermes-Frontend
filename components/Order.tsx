import { getFrontendUrl } from "@/lib/utils";
import { IProductThumbnail } from "./ProductThumbnail";
import Image from "next/image";
import Link from "next/link";
export interface IOrderItem {
  id: number;
  quantity: number;
  taxRate: number;
  product: IProductThumbnail;
  unitProductGrossPrice: number;
  totalProductGrossPrice: number;
}

export interface IOrder {
  id: number;
  number: string;
  status: string;
  paymentMethod: string;
  createdAt: string;
  shippedAt: string | null;
  deliveredAt: string | null;
  userId: number;
  orderItems: IOrderItem[];
  orderProductGrossPrice: number;
  fullDeliveryAddress: string;
}

export default function Order({ orders }: { orders: IOrder[] }) {
  const getOrders = (orders: IOrder[]) => {
    return orders.map((order) => {
      const orderItems: IOrderItem[] = order.orderItems;
      const dateIso = order.createdAt;
      const date = new Date(dateIso);
      return (
        <section
          key={order.id}
          className="order-container grid gap-3 bg-slate-50 w-full p-4 mt-20 rounded-md shadow-sm shadow-gray-600"
        >
          <div className="flex text-left border-b border-b-gray-300 pb-2">
            <ul className="order-data-list grid">
              <li className="order-number font-light text-xs">
                <data>{"Order No.: " + order.number}</data>
              </li>
              <li className="order-status mt-6 font-light text-md">
                <span role="status" className="">
                  {"Order Status: " + order.status}
                </span>
              </li>
            </ul>
            <ul className="order-data-list-2 flex flex-col gap-1 ml-auto font-light text-end">
              <li className="order-full-address text-xs font-light">
                <span>{order.fullDeliveryAddress}</span>
              </li>
              <li className="order-created-date text-xs">
                <time dateTime={date.toISOString()}>
                  {date.toLocaleString()}
                </time>
              </li>
              <li className="order-total-price flex gap-1 justify-end">
                <span>Total Price:</span>
                <data className="font-semibold">
                  {order.orderProductGrossPrice + " €"}
                </data>
              </li>
            </ul>
          </div>
          {orderItems.map((orderItem) => {
            const product = orderItem.product;
            return (
              <ul
                key={product.id}
                className="order-item-list flex gap-3 border-b border-gray-300 pb-5"
              >
                <li className="order-item-image">
                  <Link
                    href={
                      getFrontendUrl() + "/products/" + product.id + "/summary"
                    }
                  >
                    <Image
                      src={product.image || "/Hermes_Icon.png"}
                      alt={product.name}
                      width={100}
                      height={100}
                      className="rounded-md shadow-sm shadow-gray-600"
                    ></Image>
                  </Link>
                </li>
                <li className="order-item-name">
                  <h2>{product.name}</h2>
                </li>
                <li className="order-item-data flex gap-1 ml-auto font-light">
                  <data className="order-item-quantity">
                    {orderItem.quantity}
                  </data>
                  <span className="order-item-mul-operator">x</span>
                  <data className="order-item-unit-price">
                    {orderItem.unitProductGrossPrice}
                  </data>
                  <span className="order-item-equal-operator">=</span>
                  <data className="order-item-total-price font-semibold">
                    {orderItem.totalProductGrossPrice + " €"}
                  </data>
                </li>
              </ul>
            );
          })}
        </section>
      );
    });
  };

  return (
    <main className="all-orders-main">
      <section className="all-orders-container grid w-fit m-auto">
        {getOrders(orders)}
      </section>
    </main>
  );
}
