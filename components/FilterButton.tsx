"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faFilter } from "@fortawesome/free-solid-svg-icons";
import { useState, useRef, useEffect } from "react";

export default function FilterButton() {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const filterRef = useRef<HTMLDivElement>(null);
  const opacityValue = isOpen ? "100" : "0";
  const [minPrice, setMinPrice] = useState<string>("0");
  const [maxPrice, setMaxPrice] = useState<string>("0");

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (filterRef.current && !filterRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <>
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
          " filter-menu w-auto h-fit bg-slate-100 border border-gray-400 shadow-sm shadow-gray-400 relative top-10 right-40 rounded-sm transition-all p-5"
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
    </>
  );
}
