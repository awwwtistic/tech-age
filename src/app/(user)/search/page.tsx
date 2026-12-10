import Container from "@/components/Container";
import ProductCard from "@/components/ProductCard";
import { getSearchData } from "@/lib/getData";
import { ProductData } from "@/types";
import Link from "next/link";

interface Props {
  searchParams: {
    q?: string;
  };
}

const SearchPage = async ({ searchParams }: Props) => {
  const query = (searchParams?.q || "").trim();
  const products: ProductData[] = query ? await getSearchData(query) : [];

  return (
    <Container className="py-10 lg:py-14">
      <div className="flex flex-wrap items-end justify-between gap-3 mb-8">
        <h1 className="text-[32px] font-bold leading-tight text-ink lg:text-[40px]">
          {query ? (
            <>
              Search results for <span className="text-brandRed">“{query}”</span>
            </>
          ) : (
            "Search products"
          )}
        </h1>
        <Link href="/shop" className="text-sm font-medium text-ink underline-offset-4 hover:text-brandRed hover:underline hoverEffect">
          View all products
        </Link>
      </div>

      {!query && (
        <p className="text-inkMuted">
          Type a product, brand or category into the search box above.
        </p>
      )}

      {query && products.length === 0 && (
        <div className="rounded-card border border-lineSoft bg-surface py-16 text-center">
          <p className="text-lg font-medium text-ink">No products found for “{query}”.</p>
          <p className="mt-2 text-sm text-inkMuted">
            Try “MacBook”, “Apple”, “tablet” or “audio”.
          </p>
        </div>
      )}

      {products.length > 0 && (
        <>
          <p className="mb-6 text-sm text-inkMuted">
            {products.length} product{products.length === 1 ? "" : "s"} found
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {products.map((item) => (
              <ProductCard item={item} key={item?._id} />
            ))}
          </div>
        </>
      )}
    </Container>
  );
};

export default SearchPage;
