import Image from "next/image";
import Link from "next/link";
import SearchForm from "./SearchForm";
import UserThumbnail from "./UserThumbnail";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCartShopping } from "@fortawesome/free-solid-svg-icons";
export default function Navbar() {
  return (
    <header className="site-header">
      <nav className="site-navbar h-15 bg-slate-50 shadow-sm shadow-gray-500 sticky flex flex-row gap-x-2">
        <Link className="home-link" href="/" title="Hermes - Home Page">
          <Image
            src="/Hermes_Logo.png"
            alt="Hermes Logo"
            width={100}
            height={100}
            className="logo-icon w-auto h-full"
            aria-label="Hermes Home Page"
          ></Image>
        </Link>
        <SearchForm />
        <Link href="/cart" className="cart-link mt-auto mb-auto">
          <FontAwesomeIcon icon={faCartShopping} size="lg" />
        </Link>
        <UserThumbnail />
      </nav>
    </header>
  );
}
