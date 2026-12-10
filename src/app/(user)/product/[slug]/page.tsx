import Container from "@/components/Container";
import { groq } from "next-sanity";
import { ProductData } from "../../../../../types";
import { client } from "@/sanity/lib/client";
import Image from "next/image";
import { urlFor } from "@/sanity/lib/image";
import ProductInfo from "@/components/ProductInfo";
import { getBestSellersData } from "@/lib/getData";
import ProductCard from "@/components/ProductCard";
import { notFound } from "next/navigation";

interface Props {
  params: {
    slug: string;
  };
}

const SingleProductPage = async ({ params: { slug } }: Props) => {
  const query = groq`*[_type == 'product' && slug.current == $slug][0]{
        ...,
        "categories": category[]->title
      }`;

  const product: ProductData = await client.fetch(query, { slug });
  if (!product) {
    notFound();
  }
  const bestSellersData: ProductData[] = await getBestSellersData();

  return (
    <Container className="py-10 lg:py-16">
      <div className="grid grid-cols-1 overflow-hidden rounded-card border border-lineSoft bg-surface md:grid-cols-2">
        <div className="flex items-center justify-center border-b border-lineSoft p-8 md:border-b-0 md:border-r lg:p-12">
          {product?.image && (
            <Image
              src={urlFor(product.image).url()}
              alt={product.title}
              className="h-[320px] w-full object-contain lg:h-[440px]"
              width={800}
              height={800}
              priority
            />
          )}
        </div>
        <div className="flex flex-col justify-center p-8 lg:p-12">
          <ProductInfo product={product} />
        </div>
      </div>
      {bestSellersData?.length > 0 && (
        <section className="mt-16 lg:mt-20">
          <h2 className="text-[28px] font-medium leading-tight text-ink">
            You may also like
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {bestSellersData?.map((item) => (
              <ProductCard item={item} key={item?._id} />
            ))}
          </div>
        </section>
      )}
    </Container>
  );
};

export default SingleProductPage;
