import ProductThumbnail from "@/components/ProductThumbnail";
import axios from "axios";
import { IProductThumbnail } from "@/components/ProductThumbnail";
import { getBackendUrl } from "@/lib/utils";
import { IPage } from "./types/types";
import Pagination from "@/components/Pagination";

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | undefined }>;
}) {
  let products: IProductThumbnail[] = [];
  let page: IPage | null = null;
  const params = await searchParams;
  const queryString = new URLSearchParams(
    Object.fromEntries(
      Object.entries(params).filter(([, value]) => value != undefined),
    ) as Record<string, string>,
  ).toString();

  try {
    const response = await axios.get(
      getBackendUrl() + "/products/thumbnail?" + queryString,
    );
    products = response.data.content;
    console.log(products);
    page = response.data.page;
  } catch (error) {
    if (axios.isAxiosError(error)) console.log(error.response?.data?.message);
  }

  const renderProducts = (products: IProductThumbnail[]) =>
    products.map((product) => (
      <ProductThumbnail key={product.id} product={product} />
    ));

  return (
    <main className="home-main overflow-auto pb-4 p-5">
      <section className="product-search">
        <div className="product-thumbnail grid grid-cols-[repeat(auto-fill,minmax(200px,1fr))] gap-x-31 gap-y-10 max-w-full ">
          {renderProducts(products)}
        </div>

        <Pagination page={page} />
      </section>
    </main>
  );
}
