"use client";

import { faMagnifyingGlass } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faFilter } from "@fortawesome/free-solid-svg-icons";
import { useState, useRef, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";

export default function SearchForm() {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [minPrice, setMinPrice] = useState<string>("0");
  const [maxPrice, setMaxPrice] = useState<string>("0");
  const [name, setName] = useState<string>("");
  const filterRef = useRef<HTMLDivElement>(null);
  const readParams = useSearchParams();
  const router = useRouter();

  const opacityValue = isOpen ? "100" : "0 pointer-events-none";

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (filterRef.current && !filterRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();

    const params = new URLSearchParams(readParams.toString());

    params.set("name", name);

    if (minPrice != "0") params.set("minPrice", minPrice);
    else if (params.get("minPrice")) params.delete("minPrice");

    if (maxPrice != "0") params.set("maxPrice", maxPrice);
    else if (params.get("maxPrice")) params.delete("maxPrice");

    router.push("/?" + params);
  };

  return (
    <form
      className="search-container w-md h-1/2 mt-auto mb-auto m-auto rounded-xl flex"
      onSubmit={(e) => {
        handleSubmit(e);
      }}
    >
      <label htmlFor="search" className="sr-only">
        Search Products
      </label>
      <input
        type="search"
        placeholder="What are you looking for?"
        name="search-bar"
        className="search-bar p-0.5 pl-2 w-full rounded-xl bg-slate-300 shrink-0 focus:outline-2 outline-(--bronze)"
        value={name}
        onChange={(e) => setName(e.target.value)}
      ></input>
      <div className="search-buttons flex ml-2 gap-x-6">
        <button
          className="search-button hover:cursor-pointer"
          aria-label="Search"
        >
          <FontAwesomeIcon icon={faMagnifyingGlass} className="w-auto h-4" />
        </button>
        <button type="button" className="filter-button">
          <FontAwesomeIcon
            icon={faFilter}
            className="w-auto h-4.5 hover:cursor-pointer"
            onClick={() => {
              setIsOpen(!isOpen);
            }}
          />
        </button>
        <div
          ref={filterRef}
          className={
            "opacity-" +
            opacityValue +
            " filter-menu w-auto h-fit bg-slate-100 border border-gray-400 shadow-sm shadow-gray-400 relative top-10 right-40 rounded-sm transition-all p-5 z-10"
          }
        >
          <ul className="filter-menu-list flex flex-col gap-y-5">
            <li className="filter-menu-min-price flex gap-2">
              <label htmlFor="min-price" className="font-light text-md">
                Minimum Price:
              </label>
              <input
                name="min-price"
                type="range"
                className="accent-(--bronze) hover:cursor-pointer"
                onChange={(e) => {
                  setMinPrice(e.target.value);
                }}
                min={0}
                max={2000}
                defaultValue={0}
              ></input>
              <input
                type="text"
                className="bg-slate-50 w-15 h-fit m-auto border border-gray-300 shadow-sm shadow-gray-300 text-center"
                value={minPrice + " €"}
                readOnly
              ></input>
            </li>
            <li className="filter-menu-max-price flex gap-2">
              <label htmlFor="max-price" className="font-light text-md">
                Maximum Price:
              </label>
              <input
                name="max-price"
                type="range"
                className="accent-(--bronze) hover:cursor-pointer"
                onChange={(e) => {
                  setMaxPrice(e.target.value);
                }}
                min={0}
                max={2000}
                defaultValue={0}
              ></input>
              <input
                type="text"
                className="bg-slate-50 w-15 h-fit m-auto border border-gray-300 shadow-sm shadow-gray-300 text-center"
                value={maxPrice + " €"}
                readOnly
              ></input>
            </li>
          </ul>
        </div>
      </div>
    </form>
  );
}
