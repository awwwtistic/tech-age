"use client";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { CiSearch } from "react-icons/ci";
import { IoMdClose } from "react-icons/io";

const SearchInput = () => {
  const [search, setSearch] = useState("");
  const router = useRouter();

  const handleSearch = () => {
    const query = search.trim();
    if (query) router.push(`/search?q=${encodeURIComponent(query)}`);
  };

  return (
    <form
      role="search"
      onSubmit={(event) => {
        event.preventDefault();
        handleSearch();
      }}
      className="relative w-full hidden md:inline-flex flex-1 max-w-xl h-11 text-sm items-center gap-2 justify-between"
    >
      <CiSearch className="text-lg absolute left-3.5 text-inkMuted pointer-events-none" />
      <input
        type="text"
        placeholder="Search products..."
        aria-label="Search products"
        className="flex-1 h-full outline-none bg-canvas placeholder:text-inkSubtle border border-lineSoft rounded-full pl-10 pr-28 focus:border-ink focus:bg-surface hoverEffect"
        onChange={(e) => setSearch(e.target.value)}
        value={search}
      />
      {search && (
        <IoMdClose
          className="text-inkMuted hover:text-brandRed hoverEffect cursor-pointer absolute right-[92px]"
          onClick={() => setSearch("")}
        />
      )}
      <button
        type="submit"
        className="bg-ink text-white px-4 py-1.5 mr-1.5 text-[13px] hover:bg-ink/80 hoverEffect font-medium absolute right-0 rounded-full"
      >
        Search
      </button>
    </form>
  );
};

export default SearchInput;
