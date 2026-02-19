"use client";

import Link from "next/link";
import { IPage } from "@/app/types/types";
import { useRouter, useParams } from "next/navigation";
import { getFrontendUrl } from "@/lib/utils";

export default function Pagination({ page }: { page: IPage | null }) {
  const router = useRouter();
  const readParams = useParams();
  const params = new URLSearchParams(readParams.toString());

  function renderPages(counter: number) {
    if (!page) return;
    const linkValue: string = counter.toString();
    return (
      <Link
        href="#"
        key={counter}
        onClick={(e) => {
          e.preventDefault();
          params.set("page", (Number(linkValue) - 1).toString());
          router.push(getFrontendUrl() + "?" + params);
        }}
        className="pl-1 pr-2 hover:text-blue-600"
      >
        {linkValue}
      </Link>
    );
  }

  const pageForLoop = () => {
    if (!page) return;
    const pages = [];
    let counter: number = 1;
    for (counter; counter <= page.totalPages; counter++) {
      pages.push(renderPages(counter));
    }
    return pages;
  };

  return (
    <div className="product-pages-container w-fit text-lg underline col-span-full m-auto pt-6">
      {pageForLoop()}
    </div>
  );
}
