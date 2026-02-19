"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCaretDown,
  faCircleUser,
  faTruckFast,
  faArrowRightFromBracket,
} from "@fortawesome/free-solid-svg-icons";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { logoutUser } from "@/app/actions/logout";
import { useRouter } from "next/navigation";

export default function UserThumbnail() {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const userRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  const email = localStorage.getItem("email") || "Log In";
  const opacityValue = isOpen ? "100" : "0 pointer-events-none";

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (userRef.current && !userRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <section className="user-menu flex-col mt-auto mb-auto mr-0 w-fit h-1/2">
      <button
        className="user-menu-button flex pr-3 hover:cursor-pointer"
        onClick={() => {
          setIsOpen(!isOpen);
        }}
      >
        <h2 className="font-light">{email}</h2>
        <div className="user-menu-icon">
          <FontAwesomeIcon icon={faCaretDown} />
        </div>
      </button>
      <div
        ref={userRef}
        className="user-menu-list-wrapper relative top-2 right-20 w-auto h-fit"
      >
        <ul
          className={
            "opacity-" +
            opacityValue +
            " user-menu-list bg-slate-100 border border-gray-400 shadow-sm shadow-gray-400 rounded-sm p-5 z-10 transition-opacity flex flex-col gap-y-1"
          }
        >
          <li className="profile-link border-b border-b-gray-300 pb-1">
            <Link
              href="/profile"
              className="flex gap-x-2 h-10 items-end rounded-xl  hover:bg-slate-300 pb-2 transition-all"
            >
              <FontAwesomeIcon icon={faCircleUser} size="xl" />
              <h2>My Profile</h2>
            </Link>
          </li>
          <li className="orders-link border-b border-b-gray-300 pb-1">
            <Link
              href="/orders"
              className="flex gap-x-2 pt-1 h-10 items-end rounded-xl  hover:bg-slate-300 pb-2 transition-all"
            >
              <FontAwesomeIcon icon={faTruckFast} size="xl" />
              <h2>Orders</h2>
            </Link>
          </li>
          <li className="logout-link">
            <button
              className="flex gap-x-2 pt-1  h-10 items-end rounded-xl  hover:bg-slate-300 pb-2 w-full hover:cursor-pointer transition-all"
              onClick={() => {
                logoutUser();
                router.push("/login");
              }}
            >
              <FontAwesomeIcon icon={faArrowRightFromBracket} size="xl" />
              <h2>Logout</h2>
            </button>
          </li>
        </ul>
      </div>
    </section>
  );
}
