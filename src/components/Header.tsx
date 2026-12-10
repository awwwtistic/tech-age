import Link from "next/link";
import MobileNav from "./MobileNav";
import SearchInput from "./SearchInput";
import Logo from "./Logo";
import CategoryNav from "./CategoryNav";
import { getSession } from "@/lib/manageSession";
import { navBarList } from "@/constants";

const Header = async () => {
  const session = await getSession();

  return (
    <>
      <header className="w-full bg-surface/95 backdrop-blur sticky top-0 z-50 border-b border-lineSoft">
        <div className="h-[72px] max-w-shell mx-auto px-4 sm:px-6 lg:px-10 flex items-center justify-between gap-5 lg:gap-8">
          <Logo />
          <SearchInput />
          <div className="hidden md:inline-flex items-center gap-6 lg:gap-7 shrink-0">
            {navBarList.map((item) => (
              <Link href={item?.link} key={item?.link} className="nav-link">
                {item?.title}
              </Link>
            ))}
            {session ? (
              <Link href={"/dashboard"} className="nav-link">
                Dashboard
              </Link>
            ) : (
              <Link href={"/signin"} className="nav-link">
                Sign in
              </Link>
            )}
            {/* Studio link intentionally hidden: local /studio compile can
                run out of memory in dev. Use hosted Sanity Studio instead. */}
            {session?.user && (
              <Link href={"/orders"} className="nav-link">
                Orders
              </Link>
            )}
          </div>
          <MobileNav signedIn={!!session?.user} />
        </div>
      </header>
      <CategoryNav />
    </>
  );
};

export default Header;
